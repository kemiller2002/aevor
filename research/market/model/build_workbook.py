#!/usr/bin/env python3
"""Generate aevor-economics.xlsx from assumptions.json with live spreadsheet formulas.

The workbook is the founder-editable view of the model: change a blue input cell on the
Assumptions sheet and every result recalculates. aevor_model.py is the reference
implementation; check_workbook.py recalculates this workbook with LibreOffice and compares
its results with the Python model.
"""
from __future__ import annotations

import json
from functools import reduce
from pathlib import Path
from typing import Iterable, Mapping

from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment
from openpyxl.utils import get_column_letter

CASES = ("downside", "base", "upside")
COLS = ("B", "C", "D")  # downside, base, upside on every sheet
INPUT_FILL = PatternFill("solid", fgColor="DDEBF7")
BOLD = Font(bold=True)
HERE = Path(__file__).resolve().parent


# ---------------------------------------------------------------------------
# Flatten assumptions into rows: (key, (downside, base, upside), label)
# ---------------------------------------------------------------------------

def is_case_map(v) -> bool:
    return isinstance(v, dict) and set(CASES) <= set(v)


def flatten(node, prefix: str = "") -> tuple:
    if is_case_map(node):
        return ((prefix, tuple(float(node[c]) for c in CASES), node.get("_label", "")),)
    if isinstance(node, (int, float)) and not isinstance(node, bool):
        return ((prefix, (float(node),) * 3, ""),)
    if isinstance(node, dict):
        label = node.get("_label", "")
        children = tuple(row for k, v in node.items() if not k.startswith("_") and k != "unit_cost_breaks"
                         for row in flatten(v, f"{prefix}.{k}" if prefix else k))
        if label and children:
            first_key, first_vals, first_label = children[0]
            children = ((first_key, first_vals, first_label or label),) + children[1:]
        return children
    return ()  # lists handled separately


def break_rows(a: Mapping) -> tuple:
    b = a["manufacturing"]["unit_cost_breaks"]
    qtys = tuple(r["quantity"] for r in b["base"])
    q_rows = tuple((f"manufacturing.breaks.quantity.{i}", (float(q),) * 3, "Quantity break (units)") for i, q in enumerate(qtys))
    c_rows = tuple((f"manufacturing.breaks.cost.{i}", tuple(float(b[c][i]["book_plus_deck"]) for c in CASES),
                    b["_label"] if i == 0 else "") for i in range(len(qtys)))
    return q_rows + c_rows


def list_rows(a: Mapping) -> tuple:
    conv = tuple((f"conversion_rates_to_test.{i}", (float(r),) * 3, "Assumed prospect-to-sale conversion rate to test (not a forecast)")
                 for i, r in enumerate(a["conversion_rates_to_test"]))
    backers = tuple((f"paths.crowdfunding_physical.backer_scenarios.{i}", (float(n),) * 3, "Backer-count scenario")
                    for i, n in enumerate(a["paths"]["crowdfunding_physical"]["backer_scenarios"]))
    return conv + backers


def assumption_rows(a: Mapping) -> tuple:
    return flatten(a) + break_rows(a) + list_rows(a)


# ---------------------------------------------------------------------------
# Sheet writing helpers (pure description -> one side-effecting writer)
# ---------------------------------------------------------------------------

def write_rows(ws, rows: Iterable[tuple], start: int = 1) -> None:
    for offset, row in enumerate(rows):
        for col, value in enumerate(row, start=1):
            ws.cell(row=start + offset, column=col, value=value)


def ref_map(rows: tuple, first_row: int) -> Mapping[str, int]:
    return {key: first_row + i for i, (key, _, _) in enumerate(rows)}


def A(refs: Mapping[str, int], key: str, col: str) -> str:
    return f"Assumptions!${col}${refs[key]}"


def sum_of(refs: Mapping[str, int], prefix: str, suffix: str, col: str) -> str:
    keys = [k for k in refs if k.startswith(prefix) and k.endswith(suffix)]
    return "(" + "+".join(A(refs, k, col) for k in keys) + ")" if keys else "0"


# ---------------------------------------------------------------------------
# Formula builders mirroring aevor_model.py
# ---------------------------------------------------------------------------

def landed_formula(r, col: str, qty: str) -> str:
    q = f"Assumptions!${col}${r['manufacturing.breaks.quantity.0']}:${col}${r['manufacturing.breaks.quantity.4']}"
    c = f"Assumptions!${col}${r['manufacturing.breaks.cost.0']}:${col}${r['manufacturing.breaks.cost.4']}"
    return (f"(LOOKUP({qty},{q},{c})+{A(r,'manufacturing.packaging_per_unit',col)}"
            f"+{A(r,'manufacturing.freight_per_unit',col)}+{A(r,'manufacturing.duties_and_warehousing_per_unit',col)})")


def channel_formulas(r, col: str, price_pdf: str, price_pod: str, pod_cost: str) -> Mapping[str, str]:
    run_qty = A(r, "manufacturing.run_quantity", col)
    landed = landed_formula(r, col, run_qty)
    return {
        "drivethrurpg_pdf": f"={price_pdf}*(1-{A(r,'channels.drivethrurpg.platform_share',col)})",
        "itch_pdf": f"={price_pdf}*(1-{A(r,'channels.itch.platform_share',col)})-{price_pdf}*{A(r,'channels.itch.processing_pct',col)}-{A(r,'channels.itch.processing_fixed',col)}",
        "direct_pdf": f"={price_pdf}*(1-{A(r,'channels.direct.platform_share',col)})-{price_pdf}*{A(r,'channels.direct.processing_pct',col)}-{A(r,'channels.direct.processing_fixed',col)}",
        "pod_book": f"=({price_pod}-{pod_cost})*{A(r,'channels.drivethrurpg.pod_share_of_margin',col)}",
        "pod_cards": f"=({A(r,'prices.pod_cards',col)}-{A(r,'pod.cards_print_cost',col)})*{A(r,'channels.drivethrucards.pod_share_of_margin',col)}",
        "retail_bundle": f"={A(r,'prices.physical_bundle_msrp',col)}*(1-{A(r,'channels.retail.discount_to_distributor',col)})-{landed}-{A(r,'channels.retail.outbound_per_unit',col)}",
        "direct_physical_bundle": (
            f"=({A(r,'prices.physical_bundle_msrp',col)}+{A(r,'shipping.charged_domestic',col)})"
            f"-({A(r,'prices.physical_bundle_msrp',col)}+{A(r,'shipping.charged_domestic',col)})*{A(r,'channels.direct.processing_pct',col)}"
            f"-{A(r,'channels.direct.processing_fixed',col)}-{landed}-{A(r,'shipping.pick_pack',col)}-{A(r,'shipping.postage_domestic',col)}"
            f"-{A(r,'shipping.replacement_rate',col)}*({landed}+{A(r,'shipping.pick_pack',col)}+{A(r,'shipping.postage_domestic',col)})"),
    }


def crowdfunding_lines(r, col: str, n: str) -> tuple:
    """(label, formula) lines for a campaign with backers in cell n; later lines reference earlier rows by name."""
    p = "paths.crowdfunding_physical."
    a_ = lambda k: A(r, p + k, col)
    return (
        ("backers", f"={n}"),
        ("physical_backers", f"={{backers}}*{a_('share_physical_backers')}"),
        ("pledges", f"={{physical_backers}}*{a_('tiers.physical_bundle')}+({{backers}}-{{physical_backers}})*{a_('tiers.digital_only')}"),
        ("shipping_collected", f"={{physical_backers}}*{a_('shipping_collected_per_physical_backer')}"),
        ("gross_pledged_incl_shipping", "={pledges}+{shipping_collected}"),
        ("platform_and_processing_fees", f"={{pledges}}*({a_('platform_fee_pct')}+{a_('processing_pct')})+{{backers}}*{a_('processing_fixed_per_pledge')}"),
        ("failed_payments", f"={{pledges}}*{a_('dropped_pledge_rate')}"),
        ("pledge_manager", f"={{shipping_collected}}*{a_('pledge_manager_pct_on_collected')}"),
        ("net_funds_received", "={gross_pledged_incl_shipping}-{platform_and_processing_fees}-{failed_payments}-{pledge_manager}"),
        ("print_run", f"=MAX({A(r,'manufacturing.run_quantity',col)},{{physical_backers}}*(1+{a_('overage_rate')}))"),
        ("landed_unit_cost", "=" + landed_formula(r, col, "{print_run}")),
        ("manufacturing", f"={{print_run}}*{{landed_unit_cost}}+{A(r,'manufacturing.proofs_and_samples',col)}+{A(r,'manufacturing.setup_and_plates',col)}"),
        ("fulfilment_and_postage", f"={{physical_backers}}*({A(r,'shipping.pick_pack',col)}+{a_('postage_blended_per_physical_backer')})"),
        ("replacements", f"={{physical_backers}}*{A(r,'shipping.replacement_rate',col)}*({{landed_unit_cost}}+{A(r,'shipping.pick_pack',col)}+{a_('postage_blended_per_physical_backer')})"),
        ("creative_fixed", "=" + sum_of(r, "creative_costs.", ".cost", col) + "+" + sum_of(r, p + "extra_fixed_costs.", ".cost", col)),
        ("campaign_costs", "=" + sum_of(r, p + "campaign_costs.", ".cost", col)),
        ("support", f"={{backers}}*{a_('support_cost_per_backer')}"),
        ("total_costs", "={manufacturing}+{fulfilment_and_postage}+{replacements}+{creative_fixed}+{campaign_costs}+{support}"),
        ("cash_result", "={net_funds_received}-{total_costs}"),
        ("unsold_units_in_stock", "=MAX({print_run}-{physical_backers},0)"),
        ("stock_value_at_landed_cost", "={unsold_units_in_stock}*{landed_unit_cost}"),
    )


def resolve_block(lines: tuple, first_row: int, col: str) -> tuple:
    """Replace {name} placeholders with the cell of that line in a vertical block."""
    names = {name: f"{col}{first_row + i}" for i, (name, _) in enumerate(lines)}
    return tuple((name, reduce(lambda f, kv: f.replace("{" + kv[0] + "}", kv[1]), names.items(), formula))
                 for name, formula in lines)


# ---------------------------------------------------------------------------
# Workbook assembly
# ---------------------------------------------------------------------------

def build(a: Mapping) -> Workbook:
    wb = Workbook()
    rows = assumption_rows(a)
    first = 3
    r = ref_map(rows, first)

    # Assumptions sheet
    ws = wb.active
    ws.title = "Assumptions"
    write_rows(ws, (("Key", "downside", "base", "upside", "Source / label (see assumptions.json and 06-economics.md)"),), 1)
    ws["A1"].font = BOLD
    write_rows(ws, ((k, *v, lab) for k, v, lab in rows), first)
    for i in range(len(rows)):
        for col in COLS:
            ws[f"{col}{first + i}"].fill = INPUT_FILL
    ws.column_dimensions["A"].width = 62
    ws.column_dimensions["E"].width = 110

    # Channels sheet
    ch = wb.create_sheet("Channels")
    names = ("drivethrurpg_pdf", "itch_pdf", "direct_pdf", "pod_book", "pod_cards", "retail_bundle", "direct_physical_bundle")
    write_rows(ch, (("Contribution per sale (USD)", *CASES),), 1)
    per_case = [channel_formulas(r, col, A(r, "prices.core_pdf", col), A(r, "prices.pod_book", col), A(r, "pod.book_print_cost", col)) for col in COLS]
    write_rows(ch, ((n, *(pc[n] for pc in per_case)) for n in names), 2)
    zp = "paths.staged_zine."
    zine = [channel_formulas(r, col, A(r, zp + "prices.zine_pdf", col), A(r, zp + "prices.pod_zine", col), A(r, zp + "pod_zine_print_cost", col)) for col in COLS]
    write_rows(ch, (("Staged zine product", "", "", ""),), 11)
    write_rows(ch, ((f"zine.{n}", *(pc[n] for pc in zine)) for n in names[:4]), 12)
    ch.column_dimensions["A"].width = 30
    chan_row = {n: 2 + i for i, n in enumerate(names)}
    zine_row = {n: 12 + i for i, n in enumerate(names[:4])}

    # Paths sheet
    ps = wb.create_sheet("Paths")
    conv_keys = [f"conversion_rates_to_test.{i}" for i in range(len(a["conversion_rates_to_test"]))]

    def path_block(name: str, mix_prefix: str, chan_rows: Mapping[str, int], creative_prefix: str, top: int) -> tuple:
        mix = a["paths"][name]["channel_mix"]
        lines = []
        for col in COLS:
            weights = "+".join(A(r, f"{mix_prefix}.{k}", col) for k in mix)
            weighted = "+".join(f"Channels!{col}{chan_rows[k]}*{A(r, f'{mix_prefix}.{k}', col)}" for k in mix)
            fixed = sum_of(r, creative_prefix, ".cost", col) + "+" + sum_of(r, f"paths.{name}.extra_fixed_costs.", ".cost", col)
            hours = sum_of(r, creative_prefix, ".founder_hours", col) + "+" + sum_of(r, f"paths.{name}.extra_fixed_costs.", ".founder_hours", col)
            lines.append((f"=({weighted})/({weights})", f"={fixed}", f"={hours}"))
        rows_out = [
            (f"{name}: contribution per sale", *(l[0] for l in lines)),
            (f"{name}: fixed cash before revenue", *(l[1] for l in lines)),
            (f"{name}: founder hours", *(l[2] for l in lines)),
            (f"{name}: break-even sales", *(f"=IF({c}{top}>0,{c}{top+1}/{c}{top},\"n/a\")" for c in COLS)),
            (f"{name}: break-even incl. founder labor", *(f"=IF({c}{top}>0,({c}{top+1}+{c}{top+2}*{A(r,'founder_hour_value',c)})/{c}{top},\"n/a\")" for c in COLS)),
        ] + [(f"{name}: prospects needed at conversion {k}", *(f"=IF({c}{top}>0,{c}{top+3}/{A(r,k,c)},\"n/a\")" for c in COLS)) for k in conv_keys]
        return tuple(rows_out)

    write_rows(ps, (("Result", *CASES),), 1)
    tops = {"digital_first": 3, "pod_hybrid": 3 + 10, "staged_zine": 3 + 20}
    write_rows(ps, path_block("digital_first", "paths.digital_first.channel_mix", chan_row, "creative_costs.", tops["digital_first"]), tops["digital_first"])
    write_rows(ps, path_block("pod_hybrid", "paths.pod_hybrid.channel_mix", chan_row, "creative_costs.", tops["pod_hybrid"]), tops["pod_hybrid"])
    write_rows(ps, path_block("staged_zine", "paths.staged_zine.channel_mix", zine_row, "paths.staged_zine.creative_costs.", tops["staged_zine"]), tops["staged_zine"])
    ps.column_dimensions["A"].width = 58

    # Crowdfunding sheet: at goal, plus scenarios
    cf = wb.create_sheet("Crowdfunding")
    write_rows(cf, (("Campaign exactly at funding goal", *CASES),), 1)
    goal_row = 2
    avg_row = 3
    write_rows(cf, (("funding goal", *(f"={A(r,'paths.crowdfunding_physical.funding_goal',c)}" for c in COLS)),), goal_row)
    p = "paths.crowdfunding_physical."
    avg = lambda c: (f"({A(r,p+'share_physical_backers',c)}*({A(r,p+'tiers.physical_bundle',c)}+{A(r,p+'shipping_collected_per_physical_backer',c)})"
                     f"+(1-{A(r,p+'share_physical_backers',c)})*{A(r,p+'tiers.digital_only',c)})")
    write_rows(cf, (("average gross per backer", *(f"={avg(c)}" for c in COLS)),), avg_row)
    write_rows(cf, (("backers to hit goal", *(f"={c}{goal_row}/{c}{avg_row}" for c in COLS)),), 4)
    block_top = 6
    blocks = [resolve_block(crowdfunding_lines(r, c, f"{c}4"), block_top, c) for c in COLS]
    write_rows(cf, ((name, *(b[i][1] for b in blocks)) for i, (name, _) in enumerate(blocks[0])), block_top)

    scen_top = block_top + len(blocks[0]) + 2
    write_rows(cf, (("Cash result by backer count", *CASES),), scen_top)
    n_scen = len(a["paths"]["crowdfunding_physical"]["backer_scenarios"])
    lines_len = len(blocks[0])
    # Each scenario gets its own vertical block on a helper sheet; summary rows here reference it.
    helper = wb.create_sheet("CF scenarios")
    for s_i in range(n_scen):
        top = 1 + s_i * (lines_len + 2)
        key = f"paths.crowdfunding_physical.backer_scenarios.{s_i}"
        hb = [resolve_block(crowdfunding_lines(r, c, A(r, key, c)), top, c) for c in COLS]
        write_rows(helper, ((name, *(b[i][1] for b in hb)) for i, (name, _) in enumerate(hb[0])), top)
        cash_idx = [n for n, _ in hb[0]].index("cash_result")
        write_rows(cf, ((f"=Assumptions!B{r[key]}", *(f"='CF scenarios'!{c}{top + cash_idx}" for c in COLS)),), scen_top + 1 + s_i)

    # Break-even backers: grid of backer counts in steps of 10 on a helper sheet
    grid = wb.create_sheet("CF break-even grid")
    write_rows(grid, (("backers", *(f"cash {c}" for c in CASES)),), 1)
    steps = list(range(10, 5010, 10))
    cash_cols = []
    for ci, c in enumerate(COLS):
        cash_cols.append(c)
    # compact single-cell cash formula per row and case, built from the line formulas by substitution
    def inline_cash(c: str, n_cell: str) -> str:
        lines = crowdfunding_lines(r, c, n_cell)
        expr = {}
        for name, formula in lines:
            body = formula[1:]
            body = reduce(lambda f, kv: f.replace("{" + kv[0] + "}", "(" + kv[1] + ")"), expr.items(), body)
            expr[name] = body
        return "=" + expr["cash_result"]
    write_rows(grid, ((n, *(inline_cash(c, f"$A{2 + i}") for c in COLS)) for i, n in enumerate(steps)), 2)
    be_row = scen_top + n_scen + 2
    last = 1 + len(steps)
    write_rows(cf, (("break-even backers (nearest 10 at or above)",
                     *(f"=IFERROR(INDEX('CF break-even grid'!$A$2:$A${last},MATCH(TRUE,INDEX('CF break-even grid'!{c}2:{c}{last}>=0,0),0)),\"> 5000\")" for c in COLS)),), be_row)
    cf.column_dimensions["A"].width = 46

    # Read-me sheet
    rm = wb.create_sheet("Read me", 0)
    write_rows(rm, tuple((line,) for line in (
        "Aevor launch economics model (generated from assumptions.json; version " + a["meta"]["version"] + ")",
        "Blue cells on the Assumptions sheet are inputs. Columns B/C/D are downside/base/upside throughout.",
        "Channels: contribution per sale by channel. Paths: digital-first, POD hybrid and staged zine break-even.",
        "Crowdfunding: a campaign exactly at its funding goal (funded but short), backer scenarios and break-even backers.",
        "Founder hours are not cash; 'incl. founder labor' values them at founder_hour_value.",
        "Labels: POSTED vendor price, 3P third-party, EST assumption, ARITH arithmetic. No vendor quotes were obtained.",
        "Regenerate after editing assumptions.json: python3 build_workbook.py; verify with python3 check_workbook.py.",
        "Editing cells directly is fine for exploration; the JSON file remains the recorded source of truth.",
    )), 1)
    rm["A1"].font = BOLD
    rm.column_dimensions["A"].width = 120
    return wb


def main() -> int:
    a = json.loads((HERE / "assumptions.json").read_text(encoding="utf-8"))
    out = HERE / "aevor-economics.xlsx"
    build(a).save(out)
    print(f"wrote {out}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
