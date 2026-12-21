# Combat optimization 02 • Six specialists

December 21, 2026. Synthetic research on the previous optimizer branch. No changes to W1.2d or character creation. In this folder run node trial.mjs, node battle.mjs, node duel.mjs and python3 verify.py. Compare the generated JSON and summary.txt. Source assumptions are in each script. The three tests have different victory conditions and do not estimate the same quantity.

## Builds

Equal hypothetical 14 points over six skills. Seat order Gunslinger (ranged control), Brawler (physical contest), Protector (interception), Occultist (practiced geometry), Manipulator (persuasion), Strategist (planning). Balanced means +4 primary and five +2. Extreme means +9 primary and five +1. The moderate diagnostic means +5 primary, four +2 and +1 on the preceding skill cyclically. Not purchasable W1 characters. Everyone has the same initial Resolve in each comparison. Archetypes model specialties only. No unique class powers, ammunition, stamina pool, direct mind control, magic without practice or deck construction. No comparison assumes literal human expertise.

## Matched single opponent

duel.mjs, 50,000 paired tapes per condition. Against +3, both roll d20 with raw 15+ chains. Margin at least three earns a change of position. First side with two such changes secures the case. Six exchanges maximum. Remaining probability is unresolved. No spending, cards or injuries. Matched uses primary throughout, forced uses secondary throughout, switch alternates starting on primary. Compare 78.66% vs 55.61% securing it in specialty and 38.62% vs 44.27% outside. This tests adaptation costs only.

## Linked sections and spotlight

trial.mjs, seed 12212026, 40 configurations × 2,000 paired campaigns × ten repeated sections × 12 checks. Separate files preserve every configuration and first example traces. Repeated scripts with fresh dice are a resource endurance test, not authored adventures. Each section has three checks in each scene in this order.

1. Investigation. Locate witness, interpret seal, gain testimony. A lost case raises the next section's witness target by 3. No failed check stops play.
2. Single adversary. Hold back, secure case, shield witness. Testimony reveals a weakness.
3. Three simultaneous fronts. Free a cart, hold walkway, move crowd. No actor may lead or help twice in this exchange. This is an action-allocation probe, not the separate opposed mass battle.
4. Supernatural encounter. Identify cycle, cross, seal. Reading and sealing require the Occultist. A successful execution still needs information from reading or observation. This deliberately creates a bottleneck. Test alternative ways to win before using it for an adventure.

Base target 18 except sealing at 25. Ordinary feasible approaches can use secondary ratings. Best takes the highest viable modifier with fewest leads and rotating tiebreak. Rotate instead prioritizes fewest leads. Captain assigns the optimized seat every eligible lead regardless of aptitude. Handoff uses best except when the chosen actor already led twice and an eligible player has not led yet, then chooses the strongest such unused lead. Helpers supply -3 when available, even if their own specialty differs. Outside the three-front scene helpers are usually available. Before the roll use Better Together in place of that reduction when held by an eligible helper. Stand Together and The Opening apply to corresponding opportunities. Make It Count requires known weakness. Against the Odds follows spending and cannot stack with the same actor's other play. Partial card model only. Sample fresh two-card hands per section, distinct World reveals per exchange. No reward draws, trading or deck persistence. This differs deliberately from campaign deck continuity.

Free extensions while short, paid minimum 10, spend whenever short up to two or the tested cap. No counters. Every lead is assumed to encounter meaningful learning once per section and receives one point where awards are on. This is generous and couples spotlight to economy. No automatic reset, purchases or accumulating injuries. Zero-start still permits awards. Zero-award is a resource stress bound. Fixed policies make all comparisons illustrative. Equal event indices reuse rolls. Later actions continue even after a failed objective.

report.json success counts individual goals. Perfect is the fraction of sections with 12 successes. Lead and wins are seat shares of attempts and successes. Zero is the mean number of seats without a lead per section, not people excluded from conversation. Empty measures players at zero before awards. Spent is team expenditure per section. Mixed cases place one optimized sheet in five ordinary seats. The novice proxy yields lead selection to the policy. It does not measure teaching, attention, preference or fun. The captain outcome is a deliberately forced stress case, not a prediction about optimizers.

## Opposed group rescue

battle.mjs adapts the mass-combat-01 split model. 64 configurations × 5,000 matched trials. Six adventurers in three independent pairs against twelve ordinary opponents. Each group of four rolls once, splitting pressure across both defenders. First hit exposes, second removes. Heroes spend to prevent removal or to advance if interrupted. Uncontested movement succeeds. Three advances within five exchanges rescue each group. Full means all three groups rescued. No cards. Assigned pairings are Manipulator/Gunslinger, Strategist/Brawler and Occultist/Protector, with the first guiding each exit by their specialty and second pressing opposition or helping. Swapped reverses their jobs. Only Protector specializes in personal defense. Separately test each optimized seat, fresh and depleted. Treat small point differences cautiously. These are matched exit models, not general combat balance or measured table time.

## Decision for next playtest

Keep an exceptional payoff when the specialty fits. Compare +5 and +9 using variable access, missing roles, consequential injury and opponents who change plans from observable evidence. Do not adopt an arbitrary skill cap from this sandbox. The combination of task delegation, high bonuses and generous awards dominates the repeated script. Limiting spending alone did little. A simple facilitator invitation to a player without a lead is worth testing without adding turn counters or compelled rotation. Check actual independent player decisions and GM effort with consent. No human results claimed.
