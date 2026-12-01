# Experiment 13
Executed NumPy simulation, seed 1927, 20,000 histories per configuration, 12 sections of 8 actions, 24 configurations across awards 5 and 8, total 480,000 histories and 46,080,000 actions. Starting Resolve 5, skill +3, hand and capacity 3, cap 7. Difficulty uniform 15–30. Natural 15+ additive while short; paid min10, raw15+ extends; at most two paid extensions per action (experimental cap). Card useful probability 1-.65^hand, only plays +5 if sufficient to rescue failure before spending. Successful actions independently reward with .4 probability. Capacity costs 3/5/8; competence 6+2 per prior upgrade. Buy at most one advancement per boundary, retain 3 Resolve at purchase; no purchase at final boundary. Mixed prioritizes capacity when capacity upgrades <= skill upgrades, otherwise competence. Reserve never purchases. All spend automatically when short, so reserve at purchase is not a spending floor. Award after each section including last. 
Results: award,cost,policy,success%,spent,played,overflow,final cap,final skill,final Resolve (means).
```
5 3 capacity 75.69 56.35 8.8 19.39 4.16 3.0 5.18
5 3 competence 77.57 59.38 8.32 21.67 3.0 3.07 5.23
5 3 mixed 76.51 57.44 8.76 20.15 3.72 3.03 5.22
5 3 reserve 77.72 59.75 8.31 21.74 3.0 3.0 5.25
5 5 capacity 77.13 58.84 8.4 21.25 3.19 3.0 5.2
5 5 mixed 77.16 58.88 8.4 21.28 3.18 3.01 5.21
5 8 capacity 77.69 59.7 8.31 21.72 3.01 3.0 5.24
5 8 mixed 77.56 59.38 8.32 21.67 3.0 3.06 5.23
8 3 capacity 88.87 72.68 10.56 19.82 7.0 3.0 16.32
8 3 competence 90.04 67.42 9.35 25.35 3.0 5.8 11.28
8 3 mixed 87.24 63.85 10.98 19.72 6.12 5.34 10.32
8 3 reserve 94.68 82.88 8.37 28.1 3.0 3.0 18.12
8 5 capacity 83.28 64.86 10.45 17.74 7.0 3.0 16.14
8 5 mixed 83.71 59.5 10.84 18.71 6.0 5.22 10.18
8 8 capacity 87.56 72.1 9.34 22.22 5.43 3.0 9.48
8 8 mixed 87.35 67.21 9.74 22.22 4.87 4.39 9.7
```
Competence and reserve controls identical across costs within each award. Findings: award sensitivity dominates; capacity not obviously dominant, but model undervalues situational and narrative options. More generous award also increases immediate success. No finite deck, no actual card identities, no horizontal capabilities, no stakes-based spending, no adversaries, no human timing. RNG seed reset but conditional random consumption differs across policies. Natural chain loop capped at 20 iterations, not instrumented. No final costs approved. Next test variable stakes and selective spending, fixed versus meaningful section awards, longer campaign and finite deck. Starting three and potential maximum seven remain proposed direction. 
