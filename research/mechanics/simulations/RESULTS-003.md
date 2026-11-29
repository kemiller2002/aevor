# Occupational attribute experiment
60 occupations, 600 synthetic occupation/task/context combinations, 6 million Monte Carlo trials, seed 1927. Executed equivalent loop locally; committed script 04-occupational.py. Five task families per occupation, two difficulty contexts (9,11), 1000 trials per row per profile/weight. Formula 2D6 + weighted attribute deviation + skill. Exact and simulated percentages:
| Profile | Weight | Exact | Simulated |
|---|---:|---:|---:|
| Untrained |1|18.056|18.086|
| Untrained |2|18.056|18.052|
| Trained |1|43.056|43.043|
| Trained |2|43.056|43.129|
| Expert |1|70.833|70.842|
| Expert |2|70.833|70.904|
| Gifted untrained |1|43.056|43.114|
| Gifted untrained |2|70.833|70.823|
| Limited expert |1|56.944|56.906|
| Limited expert |2|43.056|43.054|

Coverage: Awareness 120, Reasoning 98, Will 98, Coordination 88, Empathy 74, Presence 54, Constitution 44, Strength 24.
Retain eight provisionally; double weighting allows gifted novices to equal experts on eligible tasks. Prefer moderate weighting, actual knowledge prerequisites, automatic routine actions. Do not infer occupation balance from synthetic counts. Task families reused across occupations, uniform difficulty and skill profiles, no historical validation, no class or trait effects, no everyday task corpus yet. Next: independently authored occupation-specific and everyday tasks, prerequisite eligibility, attribute-specific profiles, alternative mappings, Composure, fatigue/injury, historical validation and playtesting. No final mechanics selected. Earlier reported simulation execution cannot be independently verified here; this experiment has actual local execution evidence.
