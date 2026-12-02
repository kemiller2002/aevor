"""Validate assets/art/manifest.json against the original artwork policy.

Checks (ART-ORIG-004/006/009, WEB-PRES-005/010):
  * unique IDs, known statuses, required fields;
  * every stored file exists and matches its recorded SHA-256 and size;
  * inputs reference manifest assets that are approved, never REF-001..051;
  * 'approved' requires a complete owner approval and passed reviews;
  * unknown lineage can never be approved or publishable;
  * only approved assets may be publishable;
  * no binary under assets/art is missing from the manifest.

Pure checks return tuples of error strings; main() prints them and sets the exit code.
Usage: python3 scripts/art/validate_manifest.py [repo_root]
"""
from __future__ import annotations

import hashlib
import json
import os
import re
import sys
from typing import Callable, Iterable, Tuple

Errors = Tuple[str, ...]
REQUIRED = ("id", "title", "status", "record", "inputs", "lineage", "binary_in_repository", "files", "reviews",
            "approval", "publishable")
PROHIBITED_INPUT = re.compile(r"(^|[^A-Z])(AEVOR-)?REF-0(0[1-9]|[1-4][0-9]|5[01])$")
MEDIA = (".png", ".jpg", ".jpeg", ".webp", ".svg", ".gif", ".tif", ".tiff")


def sha256(path: str) -> str:
    with open(path, "rb") as fh:
        return hashlib.sha256(fh.read()).hexdigest()


def flat(xs: Iterable[Errors]) -> Errors:
    return tuple(e for x in xs for e in x)


def check_fields(a: dict) -> Errors:
    return tuple("%s: missing field '%s'" % (a.get("id", "?"), f) for f in REQUIRED if f not in a)


def check_status(a: dict, statuses: dict) -> Errors:
    return () if a.get("status") in statuses else ("%s: unknown status '%s'" % (a.get("id"), a.get("status")),)


def check_files(root: str, a: dict) -> Errors:
    def one(f: dict) -> Errors:
        p = f.get("path")
        if not f.get("sha256"):
            return ("%s: file entry without sha256" % a["id"],)
        if p is None:
            return () if not a.get("binary_in_repository") else ("%s: stored file without path" % a["id"],)
        full = os.path.join(root, p)
        if not os.path.isfile(full):
            return ("%s: missing file %s" % (a["id"], p),)
        errs = (() if sha256(full) == f["sha256"] else ("%s: sha256 mismatch for %s" % (a["id"], p),))
        size = f.get("bytes")
        return errs + (() if size is None or os.path.getsize(full) == size else ("%s: size mismatch for %s" % (a["id"], p),))
    return flat(one(f) for f in a.get("files", ()))


def check_inputs(a: dict, by_id: dict) -> Errors:
    def one(i: str) -> Errors:
        if PROHIBITED_INPUT.search(i):
            return ("%s: prohibited reference input %s (ART-ORIG-003)" % (a["id"], i),)
        if i not in by_id:
            return ("%s: input %s not in manifest (unknown lineage)" % (a["id"], i),)
        if by_id[i].get("status") != "approved":
            return ("%s: input %s is not approved (ART-ORIG-004)" % (a["id"], i),)
        return ()
    return flat(one(i) for i in a.get("inputs", ()))


def check_approval(a: dict) -> Errors:
    ap = a.get("approval", {})
    approved = a.get("status") == "approved"
    claims = bool(ap.get("owner_approved"))
    errs = ()
    if approved and not (claims and ap.get("approved_by") and ap.get("date")):
        errs += ("%s: status approved without complete owner approval" % a["id"],)
    if claims and not approved:
        errs += ("%s: owner_approved set but status is '%s'" % (a["id"], a.get("status")),)
    if approved and any(v not in ("passed", "n/a") for v in a.get("reviews", {}).values()):
        errs += ("%s: approved with unfinished reviews" % a["id"],)
    if approved and a.get("lineage") == "unknown":
        errs += ("%s: unknown lineage cannot be approved (ART-ORIG-004)" % a["id"],)
    if a.get("publishable") and not approved:
        errs += ("%s: publishable but not approved" % a["id"],)
    return errs


def check_unlisted(root: str, assets: Iterable[dict]) -> Errors:
    listed = frozenset(f["path"] for a in assets for f in a.get("files", ()) if f.get("path"))
    base = os.path.join(root, "assets", "art")
    found = tuple(os.path.relpath(os.path.join(d, n), root)
                  for d, _, ns in os.walk(base) for n in ns if n.lower().endswith(MEDIA))
    return tuple("unlisted media file %s" % p for p in found if p not in listed)


def check_unique(assets: Iterable[dict]) -> Errors:
    ids = tuple(a.get("id") for a in assets)
    return tuple("duplicate id %s" % i for i in sorted(frozenset(i for i in ids if ids.count(i) > 1)))


def validate(root: str, manifest: dict) -> Errors:
    assets = tuple(manifest.get("assets", ()))
    statuses = manifest.get("statuses", {})
    by_id = {a.get("id"): a for a in assets}
    per_asset: Tuple[Callable[[dict], Errors], ...] = (
        check_fields, lambda a: check_status(a, statuses), lambda a: check_files(root, a),
        lambda a: check_inputs(a, by_id), check_approval)
    return check_unique(assets) + flat(c(a) for a in assets for c in per_asset) + check_unlisted(root, assets)


def main(argv: Tuple[str, ...]) -> int:
    root = argv[1] if len(argv) > 1 else os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
    with open(os.path.join(root, "assets", "art", "manifest.json"), encoding="utf-8") as fh:
        manifest = json.load(fh)
    errors = validate(root, manifest)
    assets = manifest.get("assets", ())
    print("%d assets; %d approved; %d publishable" % (
        len(assets), sum(1 for a in assets if a.get("status") == "approved"),
        sum(1 for a in assets if a.get("publishable"))))
    print("\n".join("ERROR " + e for e in errors) if errors else "manifest OK")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main(tuple(sys.argv)))
