# Lane F: owner decisions (batched) and ranked evidence gaps

Lane F review, 2026-12-19. Recommendations only. None of these is a legal conclusion, a price, a commitment or a publication claim. Supporting evidence is in `pr-1-review.md`, `pr-3-economics-verification.md` and `publishing-readiness-audit.md` (same directory).

## A. Decisions for the owner

Ordered by how much other work waits on each.

| # | Decision | Recommendation | What depends on it | Evidence |
|---|---|---|---|---|
| F-1 | **Disposition of PR #1** (open since 2026-11-29; 9 additive files; 701 commits behind main; merges cleanly) | **Close as superseded after salvage.** Re-record the three 2026-11-30 endorsements (digital-first boutique publishing; product-led, convention-independent distribution; evidence-gated spend) as one short decision record on current main, with the owner confirming the wording. Do not merge the 26-row register or the old economics | Gives Lane F and PR #3 a cited owner direction; removes a competing register | `pr-1-review.md` §2–4 |
| F-2 | **Is the Design Constitution adopted?** | Owner's call. If yes: adopt as a dated v0.2 with a "decided since" appendix (OD-EQ-19, d20, two decks, ART-ORIG, AI transparency) and settle the "Black Accord remains a working setting title" sentence. If no: say so when closing PR #1 | Whether there is one place that states tone and gameplay direction | `pr-1-review.md` §3 |
| F-3 | **Art path for a commercial product**: AI-assisted with disclosure (current direction on the preview site), commissioned human art (PR #3's costed base case), or typographic and public-domain only | No recommendation on the choice. Recommend deciding it **explicitly and separately from website approvals**, because it sets the largest cost line ($0–$1,700 vs $4,300 base vs $11,000 in PR #3's model) and which channels and awards remain open. PR #3's D1 ("use no AI imagery publicly") should be marked superseded or re-affirmed; it currently contradicts the owner's later approvals | Illustration budget; DriveThruRPG tagging; award eligibility; credits wording; print masters (no current image is print-size) | `pr-3-economics-verification.md` §5–6; `publishing-readiness-audit.md` art section |
| F-4 | **Card format**: keep 2.5 × 4.25 in (current W1) or move to poker size (63 × 88 mm) | Decide before any card costing or printer comparison. Poker size is what every posted price in PR #3 assumes and what sleeves and POD printers support; the larger card carries 11.5 pt text. A paper test of both sizes costs nothing and involves no participants | All card prices in the model; print spec; PR #55 Test 1 print-light arm | `pr-3-economics-verification.md` §6 |
| F-5 | **Arc shape**: three-session arc (PR #3) vs four-part arc (queue row 8) vs one evening with a second offered (PR #55) | Follow PR #55: postpone the length choice, write one second session, observe returns. Record that PR #3's "three-session" language is a proposal, not the plan | Product scope; "Chapter 2" economics; what the website invites people to | `pr-3-economics-verification.md` §7 |
| F-6 | **Disposition of PR #3** (open draft, based on 2026-12-03) | Keep open as a draft until F-3 to F-5 are settled; then merge the model and `06b` sources with the corrections listed in §3 and §4 of the verification, and re-date the memo. The model itself is sound and reproducible | A sourced economics baseline on main | `pr-3-economics-verification.md` |
| F-7 | **Publishing entity and the Echelon licence** (OD-WEB-001, open since 2026-12-10) | Owner supplies the party details; a lawyer reviews the draft before signature. Blocks any public release | Public launch; starter package; credits | `docs/legal/echelon-commercial-licence-grant-DRAFT.md` |
| F-8 | **Repository licence and visibility** (public, no licence file) | Put questions L3–L5 to a lawyer before more original text and art accumulate in public. No recommendation on the answer | Text and art rights; any open or creator licence | `publishing-readiness-audit.md` L3–L5 |
| F-9 | **Trademark search for "Aevor" and the logo** | Authorise a preliminary search by a qualified service or counsel (the repository already says an agent cannot do it). Cost is an estimate only in PR #3 ($750 base "allowance — no quote obtained") | Logo approval (OD-WEB-006 shortlist); any spend on brand | `docs/art/publication-review-shortlist.md` |
| F-10 | **Which channels and recognitions matter** (DriveThruRPG, itch.io, direct; awards; conventions) | Name the two or three that matter, so their current published AI-content and eligibility rules can be read against Aevor's actual production method, as the AI transparency principle requires | Channel requirements matrix; F-3 | `docs/ai-transparency-and-public-positioning.md` |
| F-11 | **Whether to obtain professional quotes** for editing, layout and rights review | Not yet. No manuscript scope exists to quote against. Revisit after a chapter map exists | Replaces the model's widest estimates | `pr-3-economics-verification.md` §5 |

No decision above requires spending, contacting anyone or publishing to be *made*; F-7, F-8 and F-9 require the owner to engage a professional to be *answered*.

## B. Gaps in the commercial-readiness evidence, ranked (maximum 10)

Ranked by how much each gap undermines a later decision, then by how cheap it is to close. None repeats the channel survey.

| Rank | Gap | Why it matters | Smallest next action | Depends on |
|---|---|---|---|---|
| 1 | **No manuscript scope.** "160 pages / 60,000 words" is an estimate with no outline | Editing, layout and print cost all scale with it; it is the hidden master input of the model | Draft a one-page chapter map with sources, status and word budgets (draft option, not a commitment) | Nothing; F-5 refines it |
| 2 | **No asset is cleared for commercial release, and the ART-ORIG-006 fields for tool, tool terms, human contribution and rights review are empty** for the 32 approved works | The website approvals are explicitly not commercial approvals; a product cannot ship art on them | Build the art release ledger listing the empty fields per approved work | F-3; owner knowledge of tools used |
| 3 | **Card size mismatch** between the W1 packet (2.5 × 4.25 in) and every card price in the model (poker) | The $10.70 POD deck, $4.85 manufactured deck and $17.73 landed cost may not describe the actual product | Lay out one World and one long Agency card at poker size and check legibility on paper; record the result | F-4 |
| 4 | **Model has no AI-art scenario** although that is the owner's current direction | The base case prices a path not chosen and omits the channel effects of the path that is | Add two labelled art scenarios to `assumptions.json` (human-commissioned; AI-assisted with disclosure) and report both; no new research needed | F-3; PR #3 staying a draft |
| 5 | **Primary-source fee pages still unreachable** (Kickstarter exact processing; DriveThruRPG royalty and POD royalty; DriveThruCards per-card price) | Three of the model's "POSTED" inputs rest on search excerpts or one calculator session | Owner (or anyone with a browser) opens the four URLs in `pr-3-economics-verification.md` §4 rows 3, 7, 8, 9 and records the figures with the date | None |
| 6 | **W1 PDF fails basic accessibility and print-readiness checks** (untagged, no language, no bookmarks, fonts not embedded, Letter only) | It is the only printable artefact and the template for every later one | Record a pass/fail checklist against the current PDF; pick the toolchain fix afterwards | Lane A |
| 7 | **No term sheet or style sheet** while names are provisional and three documents use different terms | Every later edit, example and translation of rules into the website inherits the inconsistency | Extract a term sheet from `guide.txt` and `cards.json` with status per term | None |
| 8 | **Stale register fields**: 26 approved entries still say "not eligible"; OD-WEB-006 says "0 of 198"; the readiness report says none eligible | A release gate or a reader gets the wrong count | List the stale fields for the art lane to correct (Lane F must not edit them) | Lane D |
| 9 | **Model internals to correct before merge**: goal counted with shipping (172 vs about 211 backers); EFA proofreading rate from the fiction column; sensitivity label range; peak-season postage with no expiry | Small, but these are the figures most likely to be quoted | A short patch list for PR #3's author; the corrected values are in the verification §3–4 | F-6 |
| 10 | **No release checklist for a document** (free packet to outside GMs, or paid product) | PR #55 Test 1 needs the first; nothing defines "cleared to send" for a PDF | Draft a two-column checklist reusing existing gates (`inputs.sha256`, art gate, spoiler separation, disclosure present) | Rank 6; PR #55 approvals |

## C. Could not verify

- Whether the 2026-11-30 endorsements in PR #1 are the owner's words (no quotation recorded).
- Four vendor pages (HTTP 403 or calculator-only), listed in gap 5.
- PR #3's AI-art risk findings (ENNIE policy, DriveThruRPG filter, the Kickstarter disclosure study): reported as PR #3's, not re-fetched.
- Any third-party cost input in the model (distributor discount, freight, pick-and-pack, illustration and layout rates).
- Aevor Virtual's state (Lane E).
