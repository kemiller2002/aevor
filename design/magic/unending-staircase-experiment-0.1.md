# The Unending Staircase experiment 0.1

Date: 2026-12-05. Status: executed synthetic exploration; no numerical canon, actual playtest, finalized progression or cosmological validation.

## Owner direction and continuity
See unending-staircase-of-ancient-transformation.md: development is a long staircase requiring time and stamina; no single ascension ritual, no final summit, and genuine risk of falling off. See disconnected-ancient-origins-and-knowledge-economics-experiment-0.1.md and finite-surplus-and-planar-capacity.md. Ancient beings may have unrelated origins and repeatedly transform; natural laws remain immutable, conditions change. No universal clock, guaranteed immortality, omniscience, unlimited resources, or common path. Historical data may be repurposed; model retention of knowledge is a limited simplifying assumption, not universal permanent information.

## Method
5000 matched synthetic origins, 160 local action rounds, six policies, four environments: 120000 trajectories. Seed 20261205. Four abstract research domains, randomly assigned initial domain at level 1, affinity .8–1.2, finite native lifespan 24–44 rounds. Domains 0 and 1 represent alternative sustaining mechanisms at active level >=2; these suspend depletion of remaining native reserve in the fixture. Other domains represent different capabilities, not canonical branches. Knowledge and active capability tracked separately. Cross-domain prerequisites at even levels >=4 require another known domain at floor(next/3). Research progress requires 1.5+.35*current level; ceiling 12 per domain is a computational truncation, not an ontological summit. Each round recovers one stamina up to ten, rest adds two if below three. Research costs 2 stamina (ambitious 3); backup 3, recovery 2. Pace .75, 1 or 1.5; failed research probability base .12, .22 or .35 plus .012*current knowledge, respectively; conditional catastrophic failure .012, .03 or .065; nonfatal loss probability .15 conditional on failed attempt. These are deliberately assumed risk tradeoffs, not empirical evidence that caution is safer. Backups succeed .8 per attempt; recovery .85. Policies use heuristic priorities in executable code. Specialist emphasizes depth, balanced emphasizes breadth, redundant prioritizes alternative sustenance and backups, cautious/ambitious vary pace and risk on redundant policy, resting stops research at knowledge sum 8 if sustained. Each takes one action per local round. No actual plane traversal or consciousness mechanics.

At round 80 (stipulated test, not a predicted shift date), single disables one randomly selected primary support; correlated disables both sampled primary supports and any with shock value <.35. Active levels above 1 collapse if no primary or backup; retained knowledge does not itself supply active capability. In first three environments backups are assumed independent and survive by construction. Sensitivity backupShock disables the same primaries and disables backups when adjacent shock value <.40, including future construction. Shared dependency proxy, not actual topology simulation. No further reindexing. Primary loss can prevent restoration; loss of both sustaining mechanisms resumes native reserve depletion. All strategies use same initial conditions and exogenous variates per round; action choices change exposures. Compare conditional survivor depth/breadth and unconditional survival separately; avoid survivorship bias. PostSurvival is end survivors divided by alive at start of round 80 (including losses that round). Continued is fraction of initial cohort alive and with a discovery after shift point. meanStalled counts rounds without any feasible candidate, including finite cap. No guarantee of indefinite progression. Finite horizon, not millions of literal years.

## Results
```json
{
  "stable": {
    "balanced": {
      "n": 5000,
      "survival": 0.7324,
      "preSurvival": 0.8398,
      "postSurvival": 0.8721124077161229,
      "deathExperiment": 0.2676,
      "deathSustenance": 0,
      "meanSteps": 25.7842,
      "meanFailures": 10.0728,
      "meanLosses": 1.2126,
      "shockLossPerExposed": 0,
      "preCapability": 19.839485591807573,
      "continued": 0.7324,
      "meanRest": 33.3788,
      "meanStalled": 0,
      "survivors": {
        "depth": 8.026488257782633,
        "breadth": 4,
        "knowledge": 30.599399235390496,
        "active": 30.587657018022938,
        "backup": 3.999180775532496,
        "peak": 30.599399235390496,
        "recoveries": 1.4158929546695795
      }
    },
    "specialist": {
      "n": 5000,
      "survival": 0.7476,
      "preSurvival": 0.8572,
      "postSurvival": 0.8721418572095193,
      "deathExperiment": 0.2524,
      "deathSustenance": 0,
      "meanSteps": 21.4716,
      "meanFailures": 8.7452,
      "meanLosses": 1.195,
      "shockLossPerExposed": 0,
      "preCapability": 14.763882407839477,
      "continued": 0.7476,
      "meanRest": 32.6088,
      "meanStalled": 0,
      "survivors": {
        "depth": 11.998662386302836,
        "breadth": 2.423756019261637,
        "knowledge": 25.61904761904762,
        "active": 25.601926163723917,
        "backup": 0,
        "peak": 25.61904761904762,
        "recoveries": 1.3616907437132155
      }
    },
    "redundant": {
      "n": 5000,
      "survival": 0.7316,
      "preSurvival": 0.845,
      "postSurvival": 0.8657988165680474,
      "deathExperiment": 0.2684,
      "deathSustenance": 0,
      "meanSteps": 25.6422,
      "meanFailures": 10.19,
      "meanLosses": 1.2044,
      "shockLossPerExposed": 0,
      "preCapability": 18.648757396449703,
      "continued": 0.7316,
      "meanRest": 33.6736,
      "meanStalled": 0,
      "survivors": {
        "depth": 8.01858939311099,
        "breadth": 4,
        "knowledge": 30.592673592126847,
        "active": 30.58146528157463,
        "backup": 4,
        "peak": 30.592673592126847,
        "recoveries": 1.4147074904319301
      }
    },
    "cautious": {
      "n": 5000,
      "survival": 0.9402,
      "preSurvival": 0.9708,
      "postSurvival": 0.9684796044499382,
      "deathExperiment": 0.0598,
      "deathSustenance": 0,
      "meanSteps": 25.925,
      "meanFailures": 5.9592,
      "meanLosses": 0.6684,
      "shockLossPerExposed": 0,
      "preCapability": 16.65883807169345,
      "continued": 0.9402,
      "meanRest": 38.422,
      "meanStalled": 0,
      "survivors": {
        "depth": 7.276324186343331,
        "breadth": 4,
        "knowledge": 27.636460327589873,
        "active": 27.62922782386726,
        "backup": 4,
        "peak": 27.636460327589873,
        "recoveries": 0.6828334396936822
      }
    },
    "ambitious": {
      "n": 5000,
      "survival": 0.2914,
      "preSurvival": 0.5084,
      "postSurvival": 0.573170731707317,
      "deathExperiment": 0.7086,
      "deathSustenance": 0,
      "meanSteps": 17.402,
      "meanFailures": 11.9858,
      "meanLosses": 1.3374,
      "shockLossPerExposed": 0,
      "preCapability": 18.53579858379229,
      "continued": 0.2914,
      "meanRest": 33.8714,
      "meanStalled": 0,
      "survivors": {
        "depth": 7.981468771448181,
        "breadth": 4,
        "knowledge": 30.41455044612217,
        "active": 30.390528483184625,
        "backup": 4,
        "peak": 30.41455044612217,
        "recoveries": 2.420041180507893
      }
    },
    "resting": {
      "n": 5000,
      "survival": 0.9422,
      "preSurvival": 0.9422,
      "postSurvival": 1,
      "deathExperiment": 0.0578,
      "deathSustenance": 0,
      "meanSteps": 6.7794,
      "meanFailures": 2.7354,
      "meanLosses": 0.1772,
      "shockLossPerExposed": 0,
      "preCapability": 8,
      "continued": 0,
      "meanRest": 130.7684,
      "meanStalled": 0,
      "survivors": {
        "depth": 2,
        "breadth": 0,
        "knowledge": 8,
        "active": 8,
        "backup": 3,
        "peak": 8,
        "recoveries": 0.1812778603268945
      }
    }
  },
  "single": {
    "balanced": {
      "n": 5000,
      "survival": 0.7328,
      "preSurvival": 0.8398,
      "postSurvival": 0.8725887115979996,
      "deathExperiment": 0.2672,
      "deathSustenance": 0,
      "meanSteps": 25.6228,
      "meanFailures": 9.9592,
      "meanLosses": 3.6022,
      "shockLossPerExposed": 2.850440581090736,
      "preCapability": 19.839485591807573,
      "continued": 0.7328,
      "meanRest": 33.1202,
      "meanStalled": 0,
      "survivors": {
        "depth": 8.60971615720524,
        "breadth": 3.243995633187773,
        "knowledge": 30.393558951965066,
        "active": 27.519923580786028,
        "backup": 3.243995633187773,
        "peak": 27.532205240174672,
        "recoveries": 1.4137554585152838
      }
    },
    "specialist": {
      "n": 5000,
      "survival": 0.7458,
      "preSurvival": 0.8572,
      "postSurvival": 0.8700419972001866,
      "deathExperiment": 0.2542,
      "deathSustenance": 0,
      "meanSteps": 21.9132,
      "meanFailures": 8.7786,
      "meanLosses": 3.8456,
      "shockLossPerExposed": 3.0933271115258982,
      "preCapability": 14.763882407839477,
      "continued": 0.7458,
      "meanRest": 32.5636,
      "meanStalled": 0,
      "survivors": {
        "depth": 11.932153392330383,
        "breadth": 2.1662644140520246,
        "knowledge": 26.15580584607133,
        "active": 23.0201126307321,
        "backup": 0,
        "peak": 23.182622687047466,
        "recoveries": 1.3689997318315903
      }
    },
    "redundant": {
      "n": 5000,
      "survival": 0.7316,
      "preSurvival": 0.845,
      "postSurvival": 0.8657988165680474,
      "deathExperiment": 0.2684,
      "deathSustenance": 0,
      "meanSteps": 25.6422,
      "meanFailures": 10.19,
      "meanLosses": 1.2044,
      "shockLossPerExposed": 0,
      "preCapability": 18.648757396449703,
      "continued": 0.7316,
      "meanRest": 33.6736,
      "meanStalled": 0,
      "survivors": {
        "depth": 8.01858939311099,
        "breadth": 4,
        "knowledge": 30.592673592126847,
        "active": 30.58146528157463,
        "backup": 4,
        "peak": 30.592673592126847,
        "recoveries": 1.4147074904319301
      }
    },
    "cautious": {
      "n": 5000,
      "survival": 0.9402,
      "preSurvival": 0.9708,
      "postSurvival": 0.9684796044499382,
      "deathExperiment": 0.0598,
      "deathSustenance": 0,
      "meanSteps": 25.925,
      "meanFailures": 5.9592,
      "meanLosses": 0.6684,
      "shockLossPerExposed": 0,
      "preCapability": 16.65883807169345,
      "continued": 0.9402,
      "meanRest": 38.422,
      "meanStalled": 0,
      "survivors": {
        "depth": 7.276324186343331,
        "breadth": 4,
        "knowledge": 27.636460327589873,
        "active": 27.62922782386726,
        "backup": 4,
        "peak": 27.636460327589873,
        "recoveries": 0.6828334396936822
      }
    },
    "ambitious": {
      "n": 5000,
      "survival": 0.2914,
      "preSurvival": 0.5084,
      "postSurvival": 0.573170731707317,
      "deathExperiment": 0.7086,
      "deathSustenance": 0,
      "meanSteps": 17.402,
      "meanFailures": 11.9858,
      "meanLosses": 1.3374,
      "shockLossPerExposed": 0,
      "preCapability": 18.53579858379229,
      "continued": 0.2914,
      "meanRest": 33.8714,
      "meanStalled": 0,
      "survivors": {
        "depth": 7.981468771448181,
        "breadth": 4,
        "knowledge": 30.41455044612217,
        "active": 30.390528483184625,
        "backup": 4,
        "peak": 30.41455044612217,
        "recoveries": 2.420041180507893
      }
    },
    "resting": {
      "n": 5000,
      "survival": 0.9422,
      "preSurvival": 0.9422,
      "postSurvival": 1,
      "deathExperiment": 0.0578,
      "deathSustenance": 0,
      "meanSteps": 6.7794,
      "meanFailures": 2.7354,
      "meanLosses": 0.43,
      "shockLossPerExposed": 0.26830821481638717,
      "preCapability": 8,
      "continued": 0,
      "meanRest": 130.7684,
      "meanStalled": 0,
      "survivors": {
        "depth": 2,
        "breadth": 0,
        "knowledge": 8,
        "active": 7.731691785183613,
        "backup": 3,
        "peak": 8,
        "recoveries": 0.1812778603268945
      }
    }
  },
  "correlated": {
    "balanced": {
      "n": 5000,
      "survival": 0.6278,
      "preSurvival": 0.8398,
      "postSurvival": 0.7475589426053822,
      "deathExperiment": 0.2552,
      "deathSustenance": 0.117,
      "meanSteps": 24.0932,
      "meanFailures": 9.1996,
      "meanLosses": 7.1566,
      "shockLossPerExposed": 7.162657775660872,
      "preCapability": 19.839485591807573,
      "continued": 0.6278,
      "meanRest": 30.6684,
      "meanStalled": 2.903,
      "survivors": {
        "depth": 9.968461293405543,
        "breadth": 2.3029627269831154,
        "knowledge": 29.708505893596687,
        "active": 23.214718063077413,
        "backup": 2.3029627269831154,
        "peak": 23.975151322077096,
        "recoveries": 1.342784326218541
      }
    },
    "specialist": {
      "n": 5000,
      "survival": 0.4808,
      "preSurvival": 0.8572,
      "postSurvival": 0.5608959402706486,
      "deathExperiment": 0.2164,
      "deathSustenance": 0.3028,
      "meanSteps": 18.905,
      "meanFailures": 7.5032,
      "meanLosses": 7.88,
      "shockLossPerExposed": 8.015865608959404,
      "preCapability": 14.763882407839477,
      "continued": 0.4636,
      "meanRest": 27.2602,
      "meanStalled": 8.0886,
      "survivors": {
        "depth": 11.76414309484193,
        "breadth": 1.5752911813643926,
        "knowledge": 24.396006655574045,
        "active": 17.853993344425955,
        "backup": 0.47254575707154745,
        "peak": 18.739600665557404,
        "recoveries": 1.2928452579034941
      }
    },
    "redundant": {
      "n": 5000,
      "survival": 0.7316,
      "preSurvival": 0.845,
      "postSurvival": 0.8657988165680474,
      "deathExperiment": 0.2684,
      "deathSustenance": 0,
      "meanSteps": 25.6422,
      "meanFailures": 10.19,
      "meanLosses": 1.2044,
      "shockLossPerExposed": 0,
      "preCapability": 18.648757396449703,
      "continued": 0.7316,
      "meanRest": 33.6736,
      "meanStalled": 0,
      "survivors": {
        "depth": 8.01858939311099,
        "breadth": 4,
        "knowledge": 30.592673592126847,
        "active": 30.58146528157463,
        "backup": 4,
        "peak": 30.592673592126847,
        "recoveries": 1.4147074904319301
      }
    },
    "cautious": {
      "n": 5000,
      "survival": 0.9402,
      "preSurvival": 0.9708,
      "postSurvival": 0.9684796044499382,
      "deathExperiment": 0.0598,
      "deathSustenance": 0,
      "meanSteps": 25.925,
      "meanFailures": 5.9592,
      "meanLosses": 0.6684,
      "shockLossPerExposed": 0,
      "preCapability": 16.65883807169345,
      "continued": 0.9402,
      "meanRest": 38.422,
      "meanStalled": 0,
      "survivors": {
        "depth": 7.276324186343331,
        "breadth": 4,
        "knowledge": 27.636460327589873,
        "active": 27.62922782386726,
        "backup": 4,
        "peak": 27.636460327589873,
        "recoveries": 0.6828334396936822
      }
    },
    "ambitious": {
      "n": 5000,
      "survival": 0.2914,
      "preSurvival": 0.5084,
      "postSurvival": 0.573170731707317,
      "deathExperiment": 0.7086,
      "deathSustenance": 0,
      "meanSteps": 17.402,
      "meanFailures": 11.9858,
      "meanLosses": 1.3374,
      "shockLossPerExposed": 0,
      "preCapability": 18.53579858379229,
      "continued": 0.2914,
      "meanRest": 33.8714,
      "meanStalled": 0,
      "survivors": {
        "depth": 7.981468771448181,
        "breadth": 4,
        "knowledge": 30.41455044612217,
        "active": 30.390528483184625,
        "backup": 4,
        "peak": 30.41455044612217,
        "recoveries": 2.420041180507893
      }
    },
    "resting": {
      "n": 5000,
      "survival": 0.9422,
      "preSurvival": 0.9422,
      "postSurvival": 1,
      "deathExperiment": 0.0578,
      "deathSustenance": 0,
      "meanSteps": 6.7794,
      "meanFailures": 2.7354,
      "meanLosses": 0.7778,
      "shockLossPerExposed": 0.637444279346211,
      "preCapability": 8,
      "continued": 0,
      "meanRest": 130.7684,
      "meanStalled": 0,
      "survivors": {
        "depth": 2,
        "breadth": 0,
        "knowledge": 8,
        "active": 7.362555720653789,
        "backup": 3,
        "peak": 8,
        "recoveries": 0.1812778603268945
      }
    }
  },
  "backupShock": {
    "balanced": {
      "n": 5000,
      "survival": 0.5558,
      "preSurvival": 0.8398,
      "postSurvival": 0.6618242438675875,
      "deathExperiment": 0.2408,
      "deathSustenance": 0.2034,
      "meanSteps": 23.482,
      "meanFailures": 8.8162,
      "meanLosses": 8.081,
      "shockLossPerExposed": 8.309121219337937,
      "preCapability": 19.839485591807573,
      "continued": 0.5558,
      "meanRest": 29.3284,
      "meanStalled": 4.0134,
      "survivors": {
        "depth": 10.143576826196474,
        "breadth": 2.16084922634041,
        "knowledge": 29.513853904282115,
        "active": 22.391507736595898,
        "backup": 1.5224901043540842,
        "peak": 23.396545519971212,
        "recoveries": 1.348326736236056
      }
    },
    "specialist": {
      "n": 5000,
      "survival": 0.4808,
      "preSurvival": 0.8572,
      "postSurvival": 0.5608959402706486,
      "deathExperiment": 0.2164,
      "deathSustenance": 0.3028,
      "meanSteps": 18.905,
      "meanFailures": 7.4734,
      "meanLosses": 7.88,
      "shockLossPerExposed": 8.015865608959404,
      "preCapability": 14.763882407839477,
      "continued": 0.4636,
      "meanRest": 27.168,
      "meanStalled": 8.343,
      "survivors": {
        "depth": 11.76414309484193,
        "breadth": 1.5752911813643926,
        "knowledge": 24.396006655574045,
        "active": 17.853993344425955,
        "backup": 0.2529118136439268,
        "peak": 18.739600665557404,
        "recoveries": 1.2928452579034941
      }
    },
    "redundant": {
      "n": 5000,
      "survival": 0.6684,
      "preSurvival": 0.845,
      "postSurvival": 0.7910059171597633,
      "deathExperiment": 0.2584,
      "deathSustenance": 0.0732,
      "meanSteps": 24.5332,
      "meanFailures": 9.8206,
      "meanLosses": 4.2828,
      "shockLossPerExposed": 3.7005917159763313,
      "preCapability": 18.648757396449703,
      "continued": 0.6684,
      "meanRest": 32.5336,
      "meanStalled": 0.955,
      "survivors": {
        "depth": 8.801017354877319,
        "breadth": 3.1478156792339917,
        "knowledge": 29.86684619988031,
        "active": 26.764811490125673,
        "backup": 2.5418910831837223,
        "peak": 26.920107719928186,
        "recoveries": 1.3940754039497307
      }
    },
    "cautious": {
      "n": 5000,
      "survival": 0.856,
      "preSurvival": 0.9708,
      "postSurvival": 0.8817470127729707,
      "deathExperiment": 0.055,
      "deathSustenance": 0.089,
      "meanSteps": 24.6918,
      "meanFailures": 5.7556,
      "meanLosses": 3.7118,
      "shockLossPerExposed": 3.176967449526164,
      "preCapability": 16.65883807169345,
      "continued": 0.856,
      "meanRest": 37.0868,
      "meanStalled": 0.7218,
      "survivors": {
        "depth": 8.007009345794392,
        "breadth": 3.169626168224299,
        "knowledge": 27.018457943925235,
        "active": 24.414018691588787,
        "backup": 2.560280373831776,
        "peak": 24.487616822429906,
        "recoveries": 0.6647196261682243
      }
    },
    "ambitious": {
      "n": 5000,
      "survival": 0.2678,
      "preSurvival": 0.5084,
      "postSurvival": 0.526750590086546,
      "deathExperiment": 0.6922,
      "deathSustenance": 0.04,
      "meanSteps": 16.8768,
      "meanFailures": 11.6386,
      "meanLosses": 3.145,
      "shockLossPerExposed": 3.659716758457907,
      "preCapability": 18.53579858379229,
      "continued": 0.2678,
      "meanRest": 33.002,
      "meanStalled": 0.4902,
      "survivors": {
        "depth": 8.820761762509335,
        "breadth": 3.111277072442121,
        "knowledge": 29.701269604182226,
        "active": 26.480209111277073,
        "backup": 2.5227781926811055,
        "peak": 26.675877520537714,
        "recoveries": 2.349514563106796
      }
    },
    "resting": {
      "n": 5000,
      "survival": 0.856,
      "preSurvival": 0.9422,
      "postSurvival": 0.908511993207387,
      "deathExperiment": 0.0614,
      "deathSustenance": 0.0826,
      "meanSteps": 7.0912,
      "meanFailures": 2.856,
      "meanLosses": 1.5038,
      "shockLossPerExposed": 1.3888770961579282,
      "preCapability": 8,
      "continued": 0,
      "meanRest": 124.168,
      "meanStalled": 0.7464,
      "survivors": {
        "depth": 2,
        "breadth": 0,
        "knowledge": 8,
        "active": 6.764018691588785,
        "backup": 1.9336448598130842,
        "peak": 8,
        "recoveries": 0.18271028037383177
      }
    }
  }
}
```

## Interpretation
In stable conditions specialist survivors reach deeper in one field than balanced or redundant survivors, while the latter retain more total active capability. Cautious policies have lower stipulated fatal risk; their higher survival is not independent validation of risk assumptions. Ambitious survivors approach normal redundant survivor capability but the cohort experiences more terminal losses. Resting reduces exposure at the cost of no continued research. Under correlated primary loss specialist and balanced policies lose capabilities, while perfect independent redundancy protects its users by construction; backupShock tests sensitivity to imperfect backups. A loss of sustaining capabilities can be terminal even if knowledge survives. Diversification and redundancy are distinct: multiple capabilities may depend on common support. These simulations show possible tradeoffs, not optimal policy or universal probabilities. There is no price or resource supply model beyond stamina, no shared resistance, no adaptation to failed backup by invention of new techniques, no historical identity or consciousness loss model, no external actors. The capped search cannot prove infinite progress. An entity may stop, specialize, rebuild, or lose access; the next feasible transformation need not exist under current conditions.

## Reproduction
```js
function experiment(){
 const N=5000,T=160,D=4,L=12;let seed=20261205;const rnd=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296};
 const worlds=Array.from({length:N},()=>{const origin=Math.floor(rnd()*D),nativeLife=24+Math.floor(rnd()*21),affinity=Array.from({length:D},()=>.8+.4*rnd()),loss=[Math.floor(rnd()*4),Math.floor(rnd()*4)],shock=Array.from({length:D},rnd),events=Array.from({length:T},()=>[rnd(),rnd(),rnd(),rnd()]);return{origin,nativeLife,affinity,loss,shock,events}});
 const policies={balanced:{mode:"balanced",pace:1},specialist:{mode:"specialist",pace:1},redundant:{mode:"redundant",pace:1},cautious:{mode:"redundant",pace:.75},ambitious:{mode:"redundant",pace:1.5},resting:{mode:"redundant",pace:1,stop:8}};
 function run(w,p,scenario){
 let k=[0,0,0,0],active=[0,0,0,0],support=[false,false,false,false],progress=[0,0,0,0];k[w.origin]=active[w.origin]=1;
 let life=w.nativeLife,stamina=10,peak=1,alive=true,death="",steps=0,failures=0,losses=0,rest=0,stalled=0,pre=false,atShift=0,shockLoss=0,recoveries=0,discoverAfter=0;
 const sust=()=>active[0]>=2||active[1]>=2;
 const available=(d,t)=>scenario==="stable"||t<80||!(["correlated","backupShock"].includes(scenario)?(d===w.loss[0]||d===w.loss[1]||w.shock[d]<.35):d===w.loss[0]);
 const backupPossible=(d,t)=>scenario!=="backupShock"||t<80||w.shock[(d+1)%4]>=.40;
 for(let t=0;t<T;t++){
  if(t===80){pre=true;atShift=active.reduce((a,b)=>a+b,0);}
  let u=w.events[t];stamina=Math.min(10,stamina+1);
  for(let d=0;d<D;d++){if(!backupPossible(d,t))support[d]=false;if(!available(d,t)&&!support[d]&&active[d]>1){let old=active[d];active[d]=1;losses+=old-1;if(t===80)shockLoss+=old-1;}}
  if(!sust())life--;
  if(life<=0){alive=false;death="sustenance";break;}
  if(stamina<3){rest++;stamina=Math.min(10,stamina+2);continue;}
  if(p.stop&&k.reduce((a,b)=>a+b,0)>=p.stop&&sust()){rest++;continue;}
  let candidates=[];
  for(let d=0;d<D;d++){
   if(!available(d,t)&&!support[d])continue;
   if(active[d]<k[d]){candidates.push({d,type:"recover",priority:8+(d<2&&!sust()?12:0)});continue;}
   if(k[d]>=2&&!support[d]&&backupPossible(d,t))candidates.push({d,type:"backup",priority:p.mode==="redundant"?(d<2?7:4):p.mode==="balanced"?2:-2});
   let next=k[d]+1;
   if(next>L)continue;
   if(next>=4&&next%2===0&&Math.max(...k.filter((_,i)=>i!==d))<Math.floor(next/3))continue;
   let priority=p.mode==="specialist"?k[d]*1.1+(d===w.origin?2:0):p.mode==="balanced"?5-k[d]*.6:4-k[d]*.45;
   if(d<2&&k[d]<2&&!sust())priority+=20;
   if(p.mode==="redundant"&&d<2&&k[d]<2)priority+=7;
   candidates.push({d,type:"research",priority});
  }
  if(!candidates.length){stalled++;continue;}
  candidates.sort((a,b)=>b.priority-a.priority||a.d-b.d||a.type.localeCompare(b.type));let a=candidates[0],d=a.d;
  if(a.type==="backup"){stamina-=3;if(u[0]<.8){support[d]=true;}else failures++;continue;}
  if(a.type==="recover"){stamina-=2;if(u[0]<.85){active[d]++;recoveries++;}else failures++;continue;}
  stamina-=p.pace===1.5?3:2;
  progress[d]+=p.pace*w.affinity[d];
  let need=1.5+.35*k[d];
  if(progress[d]<need)continue;
  progress[d]-=need;
  let fail=(p.pace===.75?.12:p.pace===1.5?.35:.22)+.012*k[d];
  if(u[0]<fail){failures++;if(u[1]<(p.pace===.75?.012:p.pace===1.5?.065:.03)){alive=false;death="experiment";break;}if(u[2]<.15&&active[d]>0){active[d]--;losses++;}continue;}
  k[d]++;active[d]++;steps++;if(t>=80)discoverAfter++;
  peak=Math.max(peak,active.reduce((a,b)=>a+b,0));
 }
 return {alive:+alive,pre:+pre,death,steps,failures,losses,rest,stalled,peak,depth:Math.max(...active),breadth:active.filter(x=>x>=3).length,knowledge:k.reduce((a,b)=>a+b,0),active:active.reduce((a,b)=>a+b,0),backup:support.filter(Boolean).length,shockLoss,atShift,recoveries,continued:+(alive&&discoverAfter>0)};
 }
 function agg(p,scenario){let a={alive:0,pre:0,experiment:0,sustenance:0,steps:0,failures:0,losses:0,shockLoss:0,preCapability:0,rest:0,stalled:0,continued:0},v={depth:0,breadth:0,knowledge:0,active:0,backup:0,peak:0,recoveries:0};for(let w of worlds){let z=run(w,p,scenario);for(let key of ["alive","pre","steps","failures","losses","shockLoss","rest","stalled","continued"])a[key]+=z[key];a.preCapability+=z.atShift;if(z.death)a[z.death]++;if(z.alive)for(let key in v)v[key]+=z[key];}return {n:N,survival:a.alive/N,preSurvival:a.pre/N,postSurvival:a.pre?a.alive/a.pre:0,deathExperiment:a.experiment/N,deathSustenance:a.sustenance/N,meanSteps:a.steps/N,meanFailures:a.failures/N,meanLosses:a.losses/N,shockLossPerExposed:a.shockLoss/Math.max(1,a.pre),preCapability:a.preCapability/Math.max(1,a.pre),continued:a.continued/N,meanRest:a.rest/N,meanStalled:a.stalled/N,survivors:Object.fromEntries(Object.entries(v).map(([k,x])=>[k,x/Math.max(1,a.alive)]))};}
 const out={};for(let scenario of ["stable","single","correlated","backupShock"])out[scenario]=Object.fromEntries(Object.entries(policies).map(([k,p])=>[k,agg(p,scenario)]));return out;
}
console.log(JSON.stringify(experiment(),null,2));
```

## Proposed campaign implications
Great Old Ones are survivors of their own histories, not inherently invulnerable. Some may have abandoned previous abilities, and local manifestation can be weaker than retained understanding. The planar shift can remove the conditions enabling accomplishments that took ages. An ancient being might prioritize replacing a sustaining dependency over its next discovery, temporarily trading capability for robustness. Do not force every being to progress or mistake success in one domain for universal superiority. A human discovery could provide a genuinely missing prerequisite without making the human universally more capable. These are proposals, not mandatory campaign outcomes. Next test: replace fixed domain caps with generative discovery graphs, track transfer across planes, changing dependencies and coevolution, test preparation horizon and independent vs correlated catastrophic losses, integrate finite surplus, resistance and actual knowledge loss, and distinguish identity continuity from reconstruction. No automatic mastery or ascending ritual.
