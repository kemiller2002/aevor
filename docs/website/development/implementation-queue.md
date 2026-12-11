# Website implementation queue

Ordered work for the visual redesign brief. Status terms: Proposed, Implemented, Verified, Deployed, Visually reviewed, Owner approved. Owner decisions are in `owner-decision-queue.md`; deploy evidence is in `checkpoints.md`.

Last updated 2026-12-10, after the owner decided OD-WEB-008 and OD-WEB-003.

## Owner decisions applied

- **OD-WEB-008, approved with refinement.** A is primary; B serves discovery, navigation, history and reference; C serves magic, cosmology, the supernatural and mysteries (WEB-LAY-THM-007..010). Every queued stage below applies the matching expression and is reviewed for an excessively academic or generic Echelon look.
- **OD-WEB-003, resolve upstream.** No Aevor-specific selector. Forma#223 is implemented upstream (Limen where needed), released and integrated as stage V07. Independent stages continue in parallel.

## Queue

| Stage | Scope | Expression | Status |
|---|---|---|---|
| V01 | Baseline, comparison, compositions | — | Deployed; direction owner approved (OD-WEB-008) |
| — | Owner visual review of V02–V06 as deployed | — | Owner approved 2026-12-10 |
| V02/V03 | Editorial masthead, colophon, identity layer | A | Deployed (4e1d13c) |
| V04/V05 | World atlas contents, article openings | B (atlas), A (articles) | Deployed (b9e3222) |
| Forma masthead | Forma #224/#227 editorial masthead release; Aevor consumes it and drops interim rules | A | Forma v1.4.0 released; Aevor deployed on it (a4fe54e) |
| V05b | Expression model: subject-family hooks so B and C treatments apply by subject; C treatment for Hidden knowledge | B, C | Deployed (cd49f74) |
| V06 | Game learning layout refinement | A | Deployed (a4fe54e) |
| V07 | Themes: forma#223 contract (light/dark/system, persistence, first paint, accessible control), Limen coordination, release, Aevor integration with Midnight/Archive/System labels | — | Forma 1.5.0 released; Aevor integrated, verified locally |
| V08 | Character and adventure page families | A, B | Queued |
| V09 | Library / reference collections | B | Queued |
| V10 | Interactive experience shell (no dummy playable content) | A, C | Queued |
| V11 | Homepage hero refinement; hero preserved; imagery only when publication approved (OD-WEB-006) | A | Queued |

## Not approved by these decisions

- The final logo, wordmark and emblem (OD-WEB-006).
- Individual design decisions within each stage; these are presented for visual review at each checkpoint.
- Final typography (OD-WEB-004) and the metadata face (OD-WEB-007).
