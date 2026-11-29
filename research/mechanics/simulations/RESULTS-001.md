# Results 001 — dice distributions and integer resolution
2026-11-29. NumPy, seed 1927. Run the two adjacent Python scripts. No human playtest.

## Normalized baseline
One million outcomes per system, five million total. Uniform jitter breaks ties; sample 40th percentile sets threshold, competence steps are half a sample standard deviation. This forces 60% baseline success and is not a tabletop rule. Tail means exceeding threshold by two standard deviations, not a finalized critical rule.

System | Untrained | Novice | Competent | Expert | Master | Tail
---|---:|---:|---:|---:|---:|---:
2d6 |24.36|40.37|60|75.99|87.95|4.21
3d6 |24.22|41.41|60|76.90|89.17|4.26
d20 |31.10|45.58|60|74.43|88.86|2.25
d100 |31.06|45.54|60|74.38|88.81|2.21
Exploding d6 |16.68|32.72|60|87.38|100|8.48

## Integer experiment
Four million primary rolls plus four million independent comparison rolls. Exact enumeration validates finite distributions. Threshold and step are experimental choices, not equivalent advancement costs. All entries percentages, MC/exact.

System | Target | Step | Untrained | Novice | Competent | Expert | Master
---|---:|---:|---:|---:|---:|---:|---:
2d6|7|1|27.798/27.778|41.658/41.667|58.309/58.333|72.176/72.222|83.325/83.333
3d6|10|1|37.512/37.500|50.049/50.000|62.558/62.500|74.114/74.074|83.810/83.796
d20|9|3|30.047/30.000|45.035/45.000|60.015/60.000|75.017/75.000|90.017/90.000
d100|41|15|29.989/30.000|44.939/45.000|59.971/60.000|74.985/75.000|90.002/90.000

Advantage here means better of two complete independent rolls, disadvantage worse; not the earlier 3d6 keep-two proposal.

System | Advantage MC/exact | Normal MC/exact | Disadvantage MC/exact
---|---:|---:|---:
2d6|82.637/82.639|58.309/58.333|33.972/34.028
3d6|85.958/85.938|62.558/62.500|39.130/39.062
d20|83.973/84.000|60.015/60.000|36.007/36.000
d100|83.987/84.000|59.971/60.000|35.992/36.000

## Findings
D20 and D100 have equivalent probabilities with proportional increments in this experiment. Integer skill increments and target selection materially change apparent differences between systems. Advantage is a strong effect: p becomes 1-(1-p)^2; disadvantage p^2. At 60% baseline these are 84% and 36%. This may overwhelm modest specialization bonuses; compare weaker advantage mechanics. No winner established. The exploding model is not a complete variable-dice prototype. Independent risk/effect dice, combat, injury, cards, Resolve, preparation, campaign survival and human usability remain untested. Next: specify those prototypes and compare calibrated encounter policies and sensitivity, then human playtest. Do not infer enjoyment from simulated probabilities.
