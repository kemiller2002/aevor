#!/usr/bin/env python3
"""Recalculate aevor-economics.xlsx with LibreOffice and compare it with aevor_model.py.

Exit status 0 when every compared value agrees within tolerance.
Requires LibreOffice (soffice) on PATH and openpyxl.
"""
from __future__ import annotations

import math
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

from openpyxl import load_workbook

import aevor_model as m

HERE = Path(__file__).resolve().parent
CASES = m.CASES
COLS = ("B", "C", "D")


def recalculated(path: Path) -> Path:
    out = Path(tempfile.mkdtemp())
    subprocess.run(["soffice", "--headless", "--calc", "--convert-to", "xlsx", "--outdir", str(out), str(path)],
                   check=True, capture_output=True, timeout=300)
    return out / path.name


def close(a: float, b: float, rel: float = 1e-6, abs_: float = 0.01) -> bool:
    return math.isclose(a, b, rel_tol=rel, abs_tol=abs_)


def find_row(ws, label: str) -> int:
    return next(r for r in range(1, ws.max_row + 1) if ws.cell(r, 1).value == label)


def comparisons(wb, results, a) -> list[tuple[str, float, float, bool]]:
    ch, ps, cf = wb["Channels"], wb["Paths"], wb["Crowdfunding"]
    out = []
    for name, value_by_case in ((n, {c: results["channels"][c][n] for c in CASES}) for n in results["channels"]["base"]):
        row = find_row(ch, name)
        out += [(f"channel {name} {c}", ws_v, value_by_case[c], close(ws_v, value_by_case[c]))
                for c, col in zip(CASES, COLS) for ws_v in [ch[f"{col}{row}"].value]]
    for path in ("digital_first", "pod_hybrid", "staged_zine"):
        for label, key in (("contribution per sale", "contribution_per_sale"), ("fixed cash before revenue", "fixed_cash"),
                           ("founder hours", "founder_hours"), ("break-even sales", "break_even_sales"),
                           ("break-even incl. founder labor", "break_even_sales_incl_founder_labor")):
            row = find_row(ps, f"{path}: {label}")
            out += [(f"{path} {key} {c}", ps[f"{col}{row}"].value, results["paths"][path][c][key],
                     close(ps[f"{col}{row}"].value, results["paths"][path][c][key]))
                    for c, col in zip(CASES, COLS)]
    for key in ("gross_pledged_incl_shipping", "net_funds_received", "manufacturing", "total_costs", "cash_result"):
        row = find_row(cf, key)
        out += [(f"crowdfunding at goal {key} {c}", cf[f"{col}{row}"].value, results["paths"]["crowdfunding_physical"][c]["at_goal"][key],
                 close(cf[f"{col}{row}"].value, results["paths"]["crowdfunding_physical"][c]["at_goal"][key]))
                for c, col in zip(CASES, COLS)]
    scen_top = find_row(cf, "Cash result by backer count")
    for i, _ in enumerate(a["paths"]["crowdfunding_physical"]["backer_scenarios"]):
        out += [(f"crowdfunding scenario {i} {c}", cf[f"{col}{scen_top + 1 + i}"].value,
                 results["crowdfunding_scenarios"][c][i]["cash_result"],
                 close(cf[f"{col}{scen_top + 1 + i}"].value, results["crowdfunding_scenarios"][c][i]["cash_result"]))
                for c, col in zip(CASES, COLS)]
    be_row = find_row(cf, "break-even backers (nearest 10 at or above)")
    for c, col in zip(CASES, COLS):
        exact = results["paths"]["crowdfunding_physical"][c]["break_even_backers"]
        ws_v = cf[f"{col}{be_row}"].value
        expected = None if exact is None else int(math.ceil(exact / 10.0) * 10)
        ok = (ws_v == "> 5000" and (exact is None or exact > 5000)) or (expected is not None and ws_v == expected)
        out.append((f"break-even backers {c} (grid of 10)", ws_v, expected, ok))
    return out


def main() -> int:
    if not shutil.which("soffice"):
        print("LibreOffice (soffice) not found; cannot recalculate the workbook.")
        return 2
    a = m.load(HERE / "assumptions.json")
    results = m.run(a)
    wb = load_workbook(recalculated(HERE / "aevor-economics.xlsx"), data_only=True)
    rows = comparisons(wb, results, a)
    failures = [r for r in rows if not r[3]]
    for name, ws_v, py_v, ok in rows:
        if not ok:
            print(f"MISMATCH {name}: workbook={ws_v} python={py_v}")
    print(f"{len(rows) - len(failures)} of {len(rows)} workbook values match the Python model.")
    return 0 if not failures else 1


if __name__ == "__main__":
    sys.exit(main())
