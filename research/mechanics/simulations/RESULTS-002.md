# Results 002: combat baseline
Executed NumPy simulation, seed 1927, 100000 encounters per cell, 1.2 million total. Simultaneous attacks, random living targets, 2d6 >=7, strong success >=10, prepared side +2. HP threshold 10 with damage 3/6; wound proxy threshold 3 with damage 1/3; hybrid proxy threshold 6 with damage 2/6. No separate damage roll. Stop at elimination or 30 exchanges. Incapacitation is not death.

Model | A | B | Bonus | A win % | Mutual elimination % | Unresolved % | Mean exchanges | Mean A incapacitated
---|---:|---:|---:|---:|---:|---:|---:|---:
hp|1|1|0|43.001|13.821|0|4.400|0.570
hp|4|4|0|48.402|2.963|0|6.622|2.851
hp|4|6|0|0.278|0.059|0|4.828|3.995
hp|4|6|2|14.272|2.083|0|5.249|3.732
wounds|1|1|0|43.044|14.221|0|2.606|0.570
wounds|4|4|0|48.535|3.214|0|4.735|2.867
wounds|4|6|0|3.833|0.619|0|3.870|3.927
wounds|4|6|2|35.800|3.991|0|3.970|3.276
hybrid|1|1|0|42.827|14.357|0|2.600|0.572
hybrid|4|4|0|48.500|3.258|0|4.734|2.873
hybrid|4|6|0|3.714|0.611|0|3.864|3.930
hybrid|4|6|2|35.613|3.900|0|3.962|3.279

## Interpretation and limitations
Wound and hybrid proxies are mathematically identical after scaling by two; their small differences are sampling noise. They are not independent mechanical models. HP durability was not matched, so faster combat cannot be attributed to wounds alone. No actual named injuries, penalties, separate hybrid state, morale, retreat, cards, Resolve, armor, weapons, tactics or first-mover advantage modeled. Random targeting and fighting to incapacitation are restrictive assumptions. Preparation bonus improves both hit probability and strong success. Loss of actions creates a numerical superiority feedback loop. Do not infer real-time play speed or enjoyment.

Next: calibrate equal baseline durability; implement genuine injury states and distinct hybrid shock/wound mechanics; test retreat, surrender, focus fire, sequential versus simultaneous exchanges, cards and Resolve. Report sensitivity and actual human playtest separately. No mechanic selected.
