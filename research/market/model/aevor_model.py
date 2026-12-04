#!/usr/bin/env python3
"""Aevor launch unit-economics model.

Pure functions over an immutable assumptions document (assumptions.json).
Run:  python3 aevor_model.py [assumptions.json] [--markdown out.md] [--csv out_dir]

Every number comes from assumptions.json. Edit that file, not this one.
The spreadsheet (aevor-economics.xlsx) is generated from the same file by
build_workbook.py and must reproduce these results; check_workbook.py verifies it.
"""
from __future__ import annotations

import json
import sys
from functools import reduce
from pathlib import Path
from types import MappingProxyType
from typing import Callable, Iterable, Mapping, Sequence

CASES: tuple[str, ...] = ("downside", "base", "upside")


# ---------------------------------------------------------------------------
# Loading and selection
# ---------------------------------------------------------------------------

def freeze(value):
    """Recursively convert JSON data to immutable mappings and tuples."""
    if isinstance(value, dict):
        return MappingProxyType({k: freeze(v) for k, v in value.items()})
    if isinstance(value, list):
        return tuple(freeze(v) for v in value)
    return value


def load(path: Path) -> Mapping:
    return freeze(json.loads(path.read_text(encoding="utf-8")))


def pick(entry, case: str) -> float:
    """An assumption is either a number or {downside, base, upside, ...}."""
    if isinstance(entry, Mapping):
        return float(entry[case])
    return float(entry)


def total(values: Iterable[float]) -> float:
    return reduce(lambda acc, v: acc + v, values, 0.0)


def line_items(items: Mapping) -> tuple:
    """Cost line items; keys starting with '_' are documentation."""
    return tuple(v for k, v in items.items() if not k.startswith("_"))


def fixed_cost(items: Mapping, case: str) -> float:
    return total(pick(item["cost"], case) for item in line_items(items))


def founder_hours(items: Mapping, case: str) -> float:
    return total(pick(item.get("founder_hours", 0), case) for item in line_items(items))


def path_fixed(a: Mapping, extra: Mapping, case: str) -> float:
    """Shared creative scope (identical across paths, for comparability) plus path-specific fixed items."""
    return fixed_cost(a["creative_costs"], case) + fixed_cost(extra, case)


def path_hours(a: Mapping, extra: Mapping, case: str) -> float:
    return founder_hours(a["creative_costs"], case) + founder_hours(extra, case)


# ---------------------------------------------------------------------------
# Per-sale contribution by channel
# ---------------------------------------------------------------------------

def digital_contribution(price: float, platform_share: float, pct_fee: float, fixed_fee: float) -> float:
    """Net to publisher for one digital sale: price less platform share and payment fees."""
    return price * (1 - platform_share) - price * pct_fee - fixed_fee


def pod_contribution(price: float, print_cost: float, publisher_share_of_margin: float) -> float:
    """Print-on-demand: the platform prints and ships; publisher earns a share of (price - print cost)."""
    return (price - print_cost) * publisher_share_of_margin


def wholesale_contribution(msrp: float, discount: float, landed_unit_cost: float, per_unit_outbound: float) -> float:
    """Retail/distribution: publisher sells at (1-discount) of MSRP and pays landed cost and outbound freight."""
    return msrp * (1 - discount) - landed_unit_cost - per_unit_outbound


def direct_physical_contribution(price: float, shipping_charged: float, landed_unit_cost: float,
                                 pick_pack: float, postage: float, pct_fee: float, fixed_fee: float,
                                 replacement_rate: float) -> float:
    gross = price + shipping_charged
    fees = gross * pct_fee + fixed_fee
    replacements = replacement_rate * (landed_unit_cost + pick_pack + postage)
    return gross - fees - landed_unit_cost - pick_pack - postage - replacements


def channel_contributions(a: Mapping, case: str) -> Mapping[str, float]:
    ch = a["channels"]
    pdf_price = pick(a["prices"]["core_pdf"], case)
    landed = landed_unit_cost(a, case, pick(a["manufacturing"]["run_quantity"], case))
    return MappingProxyType({
        "drivethrurpg_pdf": digital_contribution(pdf_price, ch["drivethrurpg"]["platform_share"], 0.0, 0.0),
        "itch_pdf": digital_contribution(pdf_price, ch["itch"]["platform_share"],
                                         ch["itch"]["processing_pct"], ch["itch"]["processing_fixed"]),
        "direct_pdf": digital_contribution(pdf_price, ch["direct"]["platform_share"], ch["direct"]["processing_pct"],
                                           ch["direct"]["processing_fixed"]),
        "pod_book": pod_contribution(pick(a["prices"]["pod_book"], case), pick(a["pod"]["book_print_cost"], case),
                                     ch["drivethrurpg"]["pod_share_of_margin"]),
        "pod_cards": pod_contribution(pick(a["prices"]["pod_cards"], case), pick(a["pod"]["cards_print_cost"], case),
                                      ch["drivethrucards"]["pod_share_of_margin"]),
        "retail_bundle": wholesale_contribution(pick(a["prices"]["physical_bundle_msrp"], case),
                                                ch["retail"]["discount_to_distributor"], landed,
                                                pick(ch["retail"]["outbound_per_unit"], case)),
        "direct_physical_bundle": direct_physical_contribution(
            pick(a["prices"]["physical_bundle_msrp"], case), pick(a["shipping"]["charged_domestic"], case),
            landed, pick(a["shipping"]["pick_pack"], case), pick(a["shipping"]["postage_domestic"], case),
            ch["direct"]["processing_pct"], ch["direct"]["processing_fixed"],
            pick(a["shipping"]["replacement_rate"], case)),
    })


# ---------------------------------------------------------------------------
# Manufacturing (offset) for the crowdfunding path
# ---------------------------------------------------------------------------

def unit_print_cost(a: Mapping, case: str, quantity: float) -> float:
    """Interpolate book+deck unit cost from the quantity break table (step function: highest break <= qty)."""
    breaks = sorted(a["manufacturing"]["unit_cost_breaks"][case], key=lambda b: b["quantity"])
    eligible = [b for b in breaks if b["quantity"] <= quantity] or breaks[:1]
    return float(eligible[-1]["book_plus_deck"])


def landed_unit_cost(a: Mapping, case: str, quantity: float) -> float:
    m = a["manufacturing"]
    return (unit_print_cost(a, case, quantity) + pick(m["packaging_per_unit"], case)
            + pick(m["freight_per_unit"], case) + pick(m["duties_and_warehousing_per_unit"], case))


def manufacturing_fixed(a: Mapping, case: str) -> float:
    m = a["manufacturing"]
    return pick(m["proofs_and_samples"], case) + pick(m["setup_and_plates"], case)


# ---------------------------------------------------------------------------
# Paths
# ---------------------------------------------------------------------------

def blended(contribs: Mapping[str, float], mix: Mapping[str, float]) -> float:
    weight = total(mix.values())
    return total(contribs[k] * v for k, v in mix.items()) / weight if weight else 0.0


def break_even_units(fixed: float, contribution: float) -> float | None:
    return None if contribution <= 0 else fixed / contribution


def prospects_required(sales: float | None, conversion_rates: Sequence[float]) -> Mapping[str, float | None]:
    return MappingProxyType({f"{r:.1%}": (None if sales is None else sales / r) for r in conversion_rates})


def tables_to_start(paid_sales: float | None, retention: float) -> float | None:
    """Tables that must start the free starter arc so that `paid_sales` of them buy the first paid chapter."""
    return None if paid_sales is None or retention <= 0 else paid_sales / retention


def expected_paid_chapters(retention: float, chapters: int) -> float:
    """Expected paid chapters bought per started table when each chapter keeps `retention` of the tables before it."""
    return sum(retention ** k for k in range(1, chapters + 1))


def campaign_view(a: Mapping, staged: Mapping) -> Mapping:
    """Retention-based view of the staged path: tables to start, and contribution per started table."""
    c = a["campaign"]
    return MappingProxyType({
        f"{r:.0%}": MappingProxyType({
            "tables_to_start_for_chapter_2_break_even": tables_to_start(staged["break_even_sales"], r),
            "expected_paid_chapters_per_started_table": expected_paid_chapters(r, c["paid_chapters_in_horizon"]),
            "contribution_per_started_table": expected_paid_chapters(r, c["paid_chapters_in_horizon"]) * staged["contribution_per_sale"],
        })
        for r in c["retention_to_next_paid_chapter_to_test"]})


def digital_path(a: Mapping, case: str) -> Mapping:
    p = a["paths"]["digital_first"]
    contribs = channel_contributions(a, case)
    unit = blended(contribs, p["channel_mix"])
    fixed = path_fixed(a, p["extra_fixed_costs"], case)
    be = break_even_units(fixed, unit)
    return MappingProxyType({
        "path": "digital_first", "case": case,
        "contribution_per_sale": unit, "fixed_cash": fixed,
        "cash_before_revenue": fixed,
        "founder_hours": path_hours(a, p["extra_fixed_costs"], case),
        "break_even_sales": be,
        "break_even_sales_incl_founder_labor": break_even_units(
            fixed + path_hours(a, p["extra_fixed_costs"], case) * pick(a["founder_hour_value"], case), unit),
        "prospects_required": prospects_required(be, a["conversion_rates_to_test"]),
    })


def pod_hybrid_path(a: Mapping, case: str) -> Mapping:
    p = a["paths"]["pod_hybrid"]
    contribs = channel_contributions(a, case)
    unit = blended(contribs, p["channel_mix"])
    fixed = path_fixed(a, p["extra_fixed_costs"], case)
    be = break_even_units(fixed, unit)
    return MappingProxyType({
        "path": "pod_hybrid", "case": case,
        "contribution_per_sale": unit, "fixed_cash": fixed,
        "cash_before_revenue": fixed,
        "founder_hours": path_hours(a, p["extra_fixed_costs"], case),
        "break_even_sales": be,
        "break_even_sales_incl_founder_labor": break_even_units(
            fixed + path_hours(a, p["extra_fixed_costs"], case) * pick(a["founder_hour_value"], case), unit),
        "prospects_required": prospects_required(be, a["conversion_rates_to_test"]),
    })


def crowdfunding_campaign(a: Mapping, case: str, backers: float) -> Mapping:
    """Cash outcome of a crowdfunded physical campaign with a given number of backers."""
    c = a["paths"]["crowdfunding_physical"]
    tiers = c["tiers"]
    share_physical = pick(c["share_physical_backers"], case)
    physical_backers = backers * share_physical
    digital_backers = backers - physical_backers
    pledge_physical = pick(tiers["physical_bundle"], case)
    pledge_digital = pick(tiers["digital_only"], case)
    pledges = physical_backers * pledge_physical + digital_backers * pledge_digital
    shipping_collected = physical_backers * pick(c["shipping_collected_per_physical_backer"], case)
    gross = pledges + shipping_collected
    fees = pledges * (pick(c["platform_fee_pct"], case) + pick(c["processing_pct"], case)) \
        + backers * pick(c["processing_fixed_per_pledge"], case)
    failed_payments = pledges * pick(c["dropped_pledge_rate"], case)
    # Shipping is collected after the campaign in a pledge manager, which charges its own fee and processing.
    pledge_manager = shipping_collected * pick(c["pledge_manager_pct_on_collected"], case)
    net_funds = gross - fees - failed_payments - pledge_manager

    run_qty = max(pick(a["manufacturing"]["run_quantity"], case), physical_backers * (1 + pick(c["overage_rate"], case)))
    landed = landed_unit_cost(a, case, run_qty)
    manufacturing = run_qty * landed + manufacturing_fixed(a, case)
    fulfilment = physical_backers * (pick(a["shipping"]["pick_pack"], case) + pick(c["postage_blended_per_physical_backer"], case))
    replacements = physical_backers * pick(a["shipping"]["replacement_rate"], case) * (landed + pick(a["shipping"]["pick_pack"], case) + pick(c["postage_blended_per_physical_backer"], case))
    creative_fixed = path_fixed(a, c["extra_fixed_costs"], case)
    campaign_costs = fixed_cost(c["campaign_costs"], case)
    support = backers * pick(c["support_cost_per_backer"], case)
    total_costs = manufacturing + fulfilment + replacements + creative_fixed + campaign_costs + support
    unsold_units = max(run_qty - physical_backers, 0)
    return MappingProxyType({
        "backers": backers, "physical_backers": physical_backers, "gross_pledged_incl_shipping": gross,
        "platform_and_processing_fees": fees, "failed_payments": failed_payments, "pledge_manager": pledge_manager,
        "net_funds_received": net_funds, "print_run": run_qty, "landed_unit_cost": landed,
        "manufacturing": manufacturing, "fulfilment_and_postage": fulfilment, "replacements": replacements,
        "creative_fixed": creative_fixed, "campaign_costs": campaign_costs, "support": support,
        "total_costs": total_costs, "cash_result": net_funds - total_costs,
        "unsold_units_in_stock": unsold_units,
        "stock_value_at_landed_cost": unsold_units * landed,
        "cash_needed_before_campaign_funds": creative_fixed + campaign_costs + manufacturing_fixed(a, case),
    })


def crowdfunding_break_even_backers(a: Mapping, case: str, ceiling: int = 20000) -> int | None:
    found = next((b for b in range(1, ceiling + 1) if crowdfunding_campaign(a, case, b)["cash_result"] >= 0), None)
    return found


def crowdfunding_path(a: Mapping, case: str) -> Mapping:
    c = a["paths"]["crowdfunding_physical"]
    be = crowdfunding_break_even_backers(a, case)
    goal = pick(c["funding_goal"], case)
    avg_pledge = crowdfunding_campaign(a, case, 100)["gross_pledged_incl_shipping"] / 100
    backers_at_goal = goal / avg_pledge
    at_goal = crowdfunding_campaign(a, case, backers_at_goal)
    return MappingProxyType({
        "path": "crowdfunding_physical", "case": case,
        "break_even_backers": be,
        "funding_goal": goal, "backers_to_hit_goal": backers_at_goal,
        "cash_result_if_exactly_funded": at_goal["cash_result"],
        "at_goal": at_goal,
        "cash_before_revenue": at_goal["cash_needed_before_campaign_funds"],
        "founder_hours": path_hours(a, c["extra_fixed_costs"], case) + founder_hours(c["campaign_costs"], case),
        "cash_result_at_break_even_less_founder_labor": None if be is None else
            crowdfunding_campaign(a, case, be)["cash_result"]
            - (path_hours(a, c["extra_fixed_costs"], case) + founder_hours(c["campaign_costs"], case)) * pick(a["founder_hour_value"], case),
        "prospects_required": prospects_required(be, a["conversion_rates_to_test"]),
    })


def staged_assumptions(a: Mapping) -> Mapping:
    """Assumptions as seen by the staged zine path: its own smaller product, prices and print cost."""
    z = a["paths"]["staged_zine"]
    overrides = (
        (("prices", "core_pdf"), z["prices"]["zine_pdf"]),
        (("prices", "pod_book"), z["prices"]["pod_zine"]),
        (("pod", "book_print_cost"), z["pod_zine_print_cost"]),
        (("creative_costs",), z["creative_costs"]),
    )
    return reduce(lambda acc, kv: with_override(acc, kv[0], kv[1]), overrides, a)


def staged_zine_path(a: Mapping, case: str) -> Mapping:
    """Small paid adventure (zine scale) after a free quickstart; same channel maths as the POD hybrid."""
    z = staged_assumptions(a)
    p = z["paths"]["staged_zine"]
    contribs = channel_contributions(z, case)
    unit = blended(contribs, p["channel_mix"])
    fixed = path_fixed(z, p["extra_fixed_costs"], case)
    be = break_even_units(fixed, unit)
    return MappingProxyType({
        "path": "staged_zine", "case": case,
        "contribution_per_sale": unit, "fixed_cash": fixed,
        "cash_before_revenue": fixed,
        "founder_hours": path_hours(z, p["extra_fixed_costs"], case),
        "break_even_sales": be,
        "break_even_sales_incl_founder_labor": break_even_units(
            fixed + path_hours(z, p["extra_fixed_costs"], case) * pick(a["founder_hour_value"], case), unit),
        "prospects_required": prospects_required(be, a["conversion_rates_to_test"]),
    })


PATHS: Mapping[str, Callable[[Mapping, str], Mapping]] = MappingProxyType({
    "digital_first": digital_path,
    "pod_hybrid": pod_hybrid_path,
    "staged_zine": staged_zine_path,
    "crowdfunding_physical": crowdfunding_path,
})


# ---------------------------------------------------------------------------
# Sensitivity
# ---------------------------------------------------------------------------

def with_override(a: Mapping, keys: Sequence[str], value) -> Mapping:
    """Return a new assumptions mapping with one nested value replaced (no mutation)."""
    head, *rest = keys
    replaced = value if not rest else with_override(a[head], rest, value)
    return MappingProxyType({**a, head: replaced})


def sensitivity(a: Mapping, case: str, keys: Sequence[str], values: Sequence, measure: Callable[[Mapping], float]) -> tuple:
    return tuple((v, measure(with_override(a, keys, v))) for v in values)


def as_case_value(case: str, value: float) -> Mapping:
    return MappingProxyType({c: value for c in CASES})


def sensitivities(a: Mapping) -> Mapping[str, tuple]:
    case = "base"
    digital_be = lambda x: digital_path(x, case)["break_even_sales"]
    cf_be = lambda x: crowdfunding_break_even_backers(x, case)
    cf_cash = lambda x: crowdfunding_campaign(x, case, 300)["cash_result"]
    s = a["sensitivity"]
    return MappingProxyType({
        "digital: core PDF price -> break-even sales": sensitivity(
            a, case, ("prices", "core_pdf"), [as_case_value(case, p) for p in s["pdf_prices"]], digital_be),
        "crowdfunding: bundle pledge -> break-even backers": sensitivity(
            a, case, ("paths", "crowdfunding_physical", "tiers", "physical_bundle"),
            [as_case_value(case, p) for p in s["bundle_pledges"]], cf_be),
        "crowdfunding: minimum print run -> cash result at 300 backers": sensitivity(
            a, case, ("manufacturing", "run_quantity"), [as_case_value(case, q) for q in s["run_quantities"]], cf_cash),
        "crowdfunding: postage per physical backer -> cash result at 300 backers": sensitivity(
            a, case, ("paths", "crowdfunding_physical", "postage_blended_per_physical_backer"),
            [as_case_value(case, p) for p in s["postage_values"]], cf_cash),
    })


# ---------------------------------------------------------------------------
# Reporting
# ---------------------------------------------------------------------------

def fmt(v) -> str:
    if v is None:
        return "n/a (no positive contribution)"
    if isinstance(v, (int, float)):
        return f"{v:,.0f}" if abs(v) >= 100 else f"{v:,.2f}"
    return str(v)


def run(a: Mapping) -> Mapping:
    return MappingProxyType({
        "channels": MappingProxyType({c: channel_contributions(a, c) for c in CASES}),
        "paths": MappingProxyType({name: MappingProxyType({c: fn(a, c) for c in CASES}) for name, fn in PATHS.items()}),
        "crowdfunding_scenarios": MappingProxyType({
            c: tuple(crowdfunding_campaign(a, c, b) for b in a["paths"]["crowdfunding_physical"]["backer_scenarios"])
            for c in CASES}),
        "sensitivity": sensitivities(a),
        "campaign": MappingProxyType({c: campaign_view(a, staged_zine_path(a, c)) for c in CASES}),
    })


def markdown(a: Mapping, r: Mapping) -> str:
    lines: list[str] = []
    add = lines.append
    add(f"# Model output (generated from assumptions version {a['meta']['version']}, {a['meta']['as_of']})\n")
    add("Generated by `aevor_model.py`. Do not edit by hand; edit `assumptions.json` and regenerate.\n")
    add("## Contribution per sale by channel (USD)\n")
    add("| Channel | " + " | ".join(CASES) + " |\n|---|" + "---|" * len(CASES))
    for ch in r["channels"]["base"]:
        add(f"| {ch} | " + " | ".join(fmt(r["channels"][c][ch]) for c in CASES) + " |")
    add("\n## Digital-first, POD hybrid and staged zine paths\n")
    add("| Path | Case | Contribution/sale | Fixed cash | Founder hours | Break-even sales | Break-even incl. founder labor | Prospects needed at " +
        " / ".join(f"{x:.1%}" for x in a["conversion_rates_to_test"]) + " |\n|---|---|---|---|---|---|---|---|")
    for name in ("digital_first", "pod_hybrid", "staged_zine"):
        for c in CASES:
            p = r["paths"][name][c]
            add(f"| {name} | {c} | {fmt(p['contribution_per_sale'])} | {fmt(p['fixed_cash'])} | {fmt(p['founder_hours'])} | "
                f"{fmt(p['break_even_sales'])} | {fmt(p['break_even_sales_incl_founder_labor'])} | " + " / ".join(fmt(v) for v in p["prospects_required"].values()) + " |")
    add("\n## Campaign retention view of the staged path (rates assumed for testing)\n")
    add(f"Chapter 1 is the free starter arc; chapter 2 is the first paid chapter. Horizon: {a['campaign']['paid_chapters_in_horizon']} paid chapters, each assumed to have the staged path's contribution per sale.\n")
    add("| Case | Retention to next paid chapter | Tables that must start chapter 1 for chapter 2 to break even | Expected paid chapters per started table | Contribution per started table |\n|---|---|---|---|---|")
    for c in CASES:
        for rate, v in r["campaign"][c].items():
            add(f"| {c} | {rate} | {fmt(v['tables_to_start_for_chapter_2_break_even'])} | {v['expected_paid_chapters_per_started_table']:.2f} | {fmt(v['contribution_per_started_table'])} |")
    add("\n## Crowdfunding with physical book and cards\n")
    add("| Case | Funding goal | Backers to hit goal | Cash result if exactly funded | Break-even backers | Cash needed before funds | Prospects needed at " +
        " / ".join(f"{x:.1%}" for x in a["conversion_rates_to_test"]) + " |\n|---|---|---|---|---|---|---|")
    for c in CASES:
        p = r["paths"]["crowdfunding_physical"][c]
        add(f"| {c} | {fmt(p['funding_goal'])} | {fmt(p['backers_to_hit_goal'])} | {fmt(p['cash_result_if_exactly_funded'])} | "
            f"{fmt(p['break_even_backers'])} | {fmt(p['cash_before_revenue'])} | " +
            " / ".join(fmt(v) for v in p["prospects_required"].values()) + " |")
    add("\n### Funded but short: base case at the funding goal\n")
    g = r["paths"]["crowdfunding_physical"]["base"]["at_goal"]
    for k in ("backers", "gross_pledged_incl_shipping", "platform_and_processing_fees", "failed_payments", "pledge_manager",
              "net_funds_received", "print_run", "landed_unit_cost", "manufacturing", "fulfilment_and_postage", "replacements",
              "creative_fixed", "campaign_costs", "support", "total_costs", "cash_result", "unsold_units_in_stock",
              "stock_value_at_landed_cost"):
        add(f"- {k.replace('_', ' ')}: {fmt(g[k])}")
    add("\n### Cash result by backer count\n")
    add("| Backers | " + " | ".join(CASES) + " |\n|---|" + "---|" * len(CASES))
    for i, b in enumerate(a["paths"]["crowdfunding_physical"]["backer_scenarios"]):
        add(f"| {b} | " + " | ".join(fmt(r["crowdfunding_scenarios"][c][i]["cash_result"]) for c in CASES) + " |")
    add("\n## Sensitivity (base case, one variable at a time)\n")
    for name, rows in r["sensitivity"].items():
        add(f"**{name}**\n")
        add("| Input | Output |\n|---|---|")
        for v, out in rows:
            add(f"| {fmt(v['base'] if isinstance(v, Mapping) else v)} | {fmt(out)} |")
        add("")
    return "\n".join(lines) + "\n"


def flat_rows(r: Mapping) -> list[tuple[str, str, str, float | None]]:
    """(section, item, case, value) rows for CSV and workbook cross-checks."""
    chan = [("channel", ch, c, v) for c in CASES for ch, v in r["channels"][c].items()]
    paths = [("path", f"{name}.{k}", c, (v if isinstance(v, (int, float)) or v is None else None))
             for name in r["paths"] for c in CASES for k, v in r["paths"][name][c].items()
             if not isinstance(v, Mapping) and k not in ("path", "case")]
    return chan + paths


def main(argv: Sequence[str]) -> int:
    here = Path(__file__).resolve().parent
    args = list(argv[1:])
    path = Path(args[0]) if args and not args[0].startswith("--") else here / "assumptions.json"
    a = load(path)
    r = run(a)
    out_md = here / "model-output.md"
    out_md.write_text(markdown(a, r), encoding="utf-8")
    csv_lines = ["section,item,case,value"] + [f"{s},{i},{c},{'' if v is None else round(v, 4)}" for s, i, c, v in flat_rows(r)]
    (here / "model-output.csv").write_text("\n".join(csv_lines) + "\n", encoding="utf-8")
    print(out_md.read_text(encoding="utf-8"))
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
