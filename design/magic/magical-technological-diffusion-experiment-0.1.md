# Competing magical innovation and technological diffusion experiment 0.1
Date 2026-12-15. Executed seeded counterfactual, noncanonical. Extends the earlier four-faction authored walkthrough, historical diffusion and playable procedure composition experiments. All organizations, candidates and economies are fictional. All prices, probabilities, thresholds, access, grants, demand, capacity and resistance parameters are illustrative; no historical or economic forecast, human playtest, production system or canon.

## Question
Does sharing operational instructions change independently discovered designs, practical capabilities, production, service and shared resistance? Can rapid adoption undermine a useful technology? Does alternative mechanism diversity matter more than nominal variety?

## Fixture
Four fictional organizations drawn from the earlier scenario have baseline access to the same ten procedure references but not verified application instructions, trained production capability or installed equipment. Their budgets, preferences, research aptitude and facility capacity differ. Only the six candidate applications below are tested, not all conceivable inventions. A and B share the thermal property but A also depends on resonance; C is a hypothetical independent thermal mechanism whose feasibility is drawn before any actor chooses actions. D is a mediated visual relay, not raw mind reading; E is bounded material geometry repair, not mass creation. F is an ordinary cold cabinet benchmark stipulated competitive in some circumstances; its rates and cost are not real 1927 claims. Other catalogue procedures remain usable outside this narrowly defined economy.
```json
{
  "defs": [
    {
      "id": "A",
      "name": "Resonant cold cabinet",
      "source": "P10→P02 verified local adapter",
      "market": 0,
      "props": [
        0,
        1
      ],
      "research": 3,
      "train": 2,
      "build": 5,
      "op": 1,
      "prob": 0.37,
      "price": 3
    },
    {
      "id": "B",
      "name": "Mechanically driven cold cabinet",
      "source": "P02 with separately demonstrated ordinary drive",
      "market": 0,
      "props": [
        0
      ],
      "research": 2,
      "train": 2,
      "build": 4,
      "op": 2,
      "prob": 0.48,
      "price": 3
    },
    {
      "id": "C",
      "name": "Independent cold cabinet",
      "source": "Hypothetical new thermal interface, not deduced from catalogue",
      "market": 0,
      "props": [
        2
      ],
      "research": 4,
      "train": 3,
      "build": 6,
      "op": 1,
      "prob": 0.24,
      "price": 3
    },
    {
      "id": "D",
      "name": "Remote visual consultation",
      "source": "P07→conscious viewer→P05",
      "market": 1,
      "props": [
        3
      ],
      "research": 3,
      "train": 2,
      "build": 4,
      "op": 1,
      "prob": 0.4,
      "price": 3
    },
    {
      "id": "E",
      "name": "Geometry restoration workshop",
      "source": "P03 with demonstrated workpiece/frame scope",
      "market": 2,
      "props": [
        4
      ],
      "research": 2,
      "train": 2,
      "build": 4,
      "op": 1,
      "prob": 0.5,
      "price": 3
    },
    {
      "id": "F",
      "name": "Ordinary cold cabinet",
      "source": "Hypothetical ordinary technology benchmark; no magical property",
      "market": 0,
      "props": [],
      "research": 2,
      "train": 2,
      "build": 5,
      "op": 2,
      "prob": 0.55,
      "price": 3
    }
  ],
  "roles": [
    {
      "name": "Halden Institute",
      "cash": 12,
      "grant": 3,
      "apt": 1.2,
      "weights": [
        4,
        3,
        5,
        4,
        3,
        1
      ],
      "researchBias": 2,
      "capacity": 5
    },
    {
      "name": "Meridian Works",
      "cash": 20,
      "grant": 2,
      "apt": 1,
      "weights": [
        5,
        5,
        4,
        2,
        4,
        4
      ],
      "researchBias": 0,
      "capacity": 8
    },
    {
      "name": "Ashwell Syndicate",
      "cash": 17,
      "grant": 2,
      "apt": 0.8,
      "weights": [
        4,
        3,
        3,
        5,
        3,
        3
      ],
      "researchBias": 0,
      "capacity": 7
    },
    {
      "name": "Independent Company",
      "cash": 10,
      "grant": 2,
      "apt": 1,
      "weights": [
        2,
        2,
        3,
        5,
        4,
        1
      ],
      "researchBias": 0.3,
      "capacity": 4
    }
  ],
  "configs": [
    {
      "name": "baseline",
      "recovery": 0.2,
      "rate": 0.13,
      "overlap": 0,
      "external": 0,
      "demand": 10,
      "altChance": 0.5,
      "researchEase": 1
    },
    {
      "name": "slow recovery",
      "recovery": 0.05,
      "rate": 0.13,
      "overlap": 0,
      "external": 0,
      "demand": 10,
      "altChance": 0.5,
      "researchEase": 1
    },
    {
      "name": "no resistance deposition",
      "recovery": 0.2,
      "rate": 0,
      "overlap": 0,
      "external": 0,
      "demand": 10,
      "altChance": 0.5,
      "researchEase": 1
    },
    {
      "name": "external industrial use",
      "recovery": 0.2,
      "rate": 0.13,
      "overlap": 0,
      "external": 2,
      "demand": 10,
      "altChance": 0.5,
      "researchEase": 1
    },
    {
      "name": "alternatives share property",
      "recovery": 0.2,
      "rate": 0.13,
      "overlap": 0.7,
      "external": 0,
      "demand": 10,
      "altChance": 0.5,
      "researchEase": 1
    },
    {
      "name": "no independent alternative",
      "recovery": 0.2,
      "rate": 0.13,
      "overlap": 0,
      "external": 0,
      "demand": 10,
      "altChance": 0,
      "researchEase": 1
    },
    {
      "name": "independent alternative exists",
      "recovery": 0.2,
      "rate": 0.13,
      "overlap": 0,
      "external": 0,
      "demand": 10,
      "altChance": 1,
      "researchEase": 1
    },
    {
      "name": "higher discovery friction",
      "recovery": 0.2,
      "rate": 0.13,
      "overlap": 0,
      "external": 0,
      "demand": 10,
      "altChance": 0.5,
      "researchEase": 0.55
    },
    {
      "name": "high demand",
      "recovery": 0.2,
      "rate": 0.13,
      "overlap": 0,
      "external": 0,
      "demand": 18,
      "altChance": 0.5,
      "researchEase": 1
    },
    {
      "name": "combined stress",
      "recovery": 0.05,
      "rate": 0.13,
      "overlap": 0.7,
      "external": 2,
      "demand": 18,
      "altChance": 0.5,
      "researchEase": 0.55
    }
  ]
}
```
## Method
36 abstract intervals, 250 matched seeds for ten configurations and three dissemination regimes. Each actor has one development decision per interval (research, training, build or wait) representing scarce staff time, not a universal quota. Cash receives an external grant; research and training cost cash, and only established practical scope allows manufacture. A fixed feasibility draw applies to C, all other candidates stipulated viable when prerequisites and training met. Per-role/design/time draws preallocated regardless of action. Feasible research succeeds at a stipulated probability reflecting aptitude and ease, can contribute genuine partial activity even before discovery; copying conveys verified instructions but never training or inventory. Training deposits activity and qualifies scope if relevant resistance <=1.15; training ceiling and budget are authored. No learning decay or worker-level model. Closed regime has no sharing; club shares within two pairs (Halden/Meridian, Ashwell/Independent); open shares new instructions with all after simultaneous development decisions. Same decision heuristic across regimes; no strategic secrecy choice, trust, espionage, pricing, wages, institutional negotiation or actual intelligent agents. Independent repeat counts separately verified discovery after the first, including same interval; not all similar design routes. Actors observe exact relevant resistance and previous installed counts, an optimistic diagnostic simplification. Preference scores and options in harness; no hidden feasibility information in selection. No automatic all-powerful researcher. No arbitrary balancing denial: design can become widespread within actual constraints.
 
Installed units service limited demand 10/18 cold, 5 visual, 5 repair per interval. Allocation prioritizes lower observed resistance, then rotating organization; no auction. All successful services earn fixed posted 3 abstract cash; operating costs paid even when attempted output fails. Installed units can idle due to exhausted demand or cash or resistance >1.35; real operation attempted at <=1.35, intended output available at <=1. Every actual operation contributes activity to listed property nodes, including residual failures; no magical signal for ordinary F. External use of thermal property added after allocation; resistance recovered at start, deposition rate * activity/(1+pre), alternate property coupling symmetric if overlap set. No universal resource pool or magical costs; cash is ordinary organizational budget. Physical source/support and ordinary hazard controls assumed adequate for each installed unit; this omits prior apparatus load/sink constraints intentionally. Facility capacity is a fixed local space/staff bound, not universal magic quota. No decommissioning, depreciation, market entry, infrastructure, external public adoption, observation/hostility mechanics or consumer welfare. Idle due to high final property resistance is a snapshot of installed exposure, not permanent obsolescence. Actual interaction activity is not automatic observer detection.

## Executed results
7500 trajectories, 270000 per-interval invariant evaluations, 6 duplicate representative runs (216 additional checks); 5 cross-check assertions passed. Matched seeds not independent across regimes/configurations; results depend on model and actor heuristic. Service counts per 36 intervals and per-market units are not real dollars or measured historical demand. "knowledge" and "trained" count actor-design pairs (max24), including ordinary benchmark. "distinct" counts independently discovered candidate designs; "copied" counts newly received instruction sets. "blocked" counts skipped candidate-unit opportunities after demand and cash checks, not unique machines or actors. "failed" counts funded attempts without intended output; "peakR" is max over all properties/intervals, not universal risk. Feasible C counts verified match across regimes; no claims of emergence beyond candidate catalogue.
```json
{
  "totals": {
    "environments": 10,
    "regimes": 3,
    "seeds": 250,
    "trajectories": 7500,
    "intervalChecks": 270000,
    "additionalTraceRuns": 6,
    "additionalTraceChecks": 216,
    "crossChecks": 5
  },
  "reports": [
    {
      "config": "baseline",
      "policies": {
        "private": {
          "totalService": 222.7,
          "unfilled": 497.3,
          "failed": 125.54,
          "blocked": 0.404,
          "independentRepeats": 13.724,
          "knowledge": 19.232,
          "trained": 18.868,
          "copied": 0,
          "discovery": 19.232,
          "distinct": 5.508,
          "peakInstalled": 14.756,
          "peakR": 1.49,
          "endedUnavailable": 11.948,
          "byDesign": [
            28.14,
            46.772,
            31.912,
            52.032,
            50.244,
            13.6
          ],
          "marketService": [
            120.424,
            52.032,
            50.244
          ],
          "actorCash": [
            85.264,
            59.548,
            13.32,
            70.988
          ],
          "actorService": [
            35.992,
            86.54,
            32.184,
            67.984
          ],
          "allInformed": 250,
          "feasibleC": 127,
          "saturated": 250
        },
        "club": {
          "totalService": 232.04,
          "unfilled": 487.96,
          "failed": 186.292,
          "blocked": 0.112,
          "independentRepeats": 5.316,
          "knowledge": 20.328,
          "trained": 19.968,
          "copied": 9.504,
          "discovery": 10.824,
          "distinct": 5.508,
          "peakInstalled": 15.788,
          "peakR": 1.508,
          "endedUnavailable": 14.26,
          "byDesign": [
            32.208,
            43.628,
            38.224,
            35.488,
            58.668,
            23.824
          ],
          "marketService": [
            137.884,
            35.488,
            58.668
          ],
          "actorCash": [
            74.984,
            88.352,
            22.548,
            31.724
          ],
          "actorService": [
            32.18,
            96.832,
            49.132,
            53.896
          ],
          "allInformed": 250,
          "feasibleC": 127,
          "saturated": 250
        },
        "open": {
          "totalService": 223.108,
          "unfilled": 496.892,
          "failed": 218.492,
          "blocked": 4.828,
          "independentRepeats": 0.676,
          "knowledge": 22.032,
          "trained": 21.732,
          "copied": 15.848,
          "discovery": 6.184,
          "distinct": 5.508,
          "peakInstalled": 16.328,
          "peakR": 1.504,
          "endedUnavailable": 14.336,
          "byDesign": [
            21.012,
            42.62,
            38.076,
            40.792,
            51.728,
            28.88
          ],
          "marketService": [
            130.588,
            40.792,
            51.728
          ],
          "actorCash": [
            80.78,
            48.18,
            30.4,
            15.812
          ],
          "actorService": [
            34.392,
            83.052,
            64.764,
            40.9
          ],
          "allInformed": 250,
          "feasibleC": 127,
          "saturated": 250
        }
      }
    },
    {
      "config": "slow recovery",
      "policies": {
        "private": {
          "totalService": 46.408,
          "unfilled": 673.592,
          "failed": 59.352,
          "blocked": 64.896,
          "independentRepeats": 10.64,
          "knowledge": 16.136,
          "trained": 10.468,
          "copied": 0,
          "discovery": 16.136,
          "distinct": 5.496,
          "peakInstalled": 9.712,
          "peakR": 1.573,
          "endedUnavailable": 7.392,
          "byDesign": [
            1.096,
            9.904,
            6.564,
            11.432,
            13.968,
            3.444
          ],
          "marketService": [
            21.008,
            11.432,
            13.968
          ],
          "actorCash": [
            17.592,
            3.224,
            0.572,
            1.124
          ],
          "actorService": [
            6.48,
            15.948,
            5.632,
            18.348
          ],
          "allInformed": 250,
          "feasibleC": 127,
          "saturated": 250
        },
        "club": {
          "totalService": 62.516,
          "unfilled": 657.484,
          "failed": 65.584,
          "blocked": 89.416,
          "independentRepeats": 5.508,
          "knowledge": 20.824,
          "trained": 12.92,
          "copied": 9.812,
          "discovery": 11.012,
          "distinct": 5.504,
          "peakInstalled": 11.98,
          "peakR": 1.582,
          "endedUnavailable": 8.648,
          "byDesign": [
            1.876,
            9.14,
            6.74,
            11.612,
            12.608,
            20.54
          ],
          "marketService": [
            38.296,
            11.612,
            12.608
          ],
          "actorCash": [
            17.728,
            15.996,
            5.728,
            0.732
          ],
          "actorService": [
            4.968,
            29.784,
            14.936,
            12.828
          ],
          "allInformed": 250,
          "feasibleC": 127,
          "saturated": 250
        },
        "open": {
          "totalService": 78.528,
          "unfilled": 641.472,
          "failed": 93.176,
          "blocked": 122.096,
          "independentRepeats": 0.7,
          "knowledge": 22.032,
          "trained": 16.28,
          "copied": 15.824,
          "discovery": 6.208,
          "distinct": 5.508,
          "peakInstalled": 13.116,
          "peakR": 1.591,
          "endedUnavailable": 11.036,
          "byDesign": [
            1.36,
            9.36,
            7.34,
            11.02,
            11.612,
            37.836
          ],
          "marketService": [
            55.896,
            11.02,
            11.612
          ],
          "actorCash": [
            23.552,
            13.116,
            33.98,
            7.516
          ],
          "actorService": [
            6.488,
            32.272,
            29.244,
            10.524
          ],
          "allInformed": 250,
          "feasibleC": 127,
          "saturated": 250
        }
      }
    },
    {
      "config": "no resistance deposition",
      "policies": {
        "private": {
          "totalService": 426.68,
          "unfilled": 293.32,
          "failed": 0,
          "blocked": 0,
          "independentRepeats": 11.968,
          "knowledge": 17.392,
          "trained": 17.288,
          "copied": 0,
          "discovery": 17.392,
          "distinct": 5.424,
          "peakInstalled": 17.94,
          "peakR": 0,
          "endedUnavailable": 0,
          "byDesign": [
            78.148,
            84.932,
            31.92,
            157.728,
            73.852,
            0.1
          ],
          "marketService": [
            195.1,
            157.728,
            73.852
          ],
          "actorCash": [
            119.088,
            199.276,
            228.512,
            180.58
          ],
          "actorService": [
            47.448,
            152.628,
            126.268,
            100.336
          ],
          "allInformed": 250,
          "feasibleC": 127,
          "saturated": 0
        },
        "club": {
          "totalService": 494.872,
          "unfilled": 225.128,
          "failed": 0,
          "blocked": 0,
          "independentRepeats": 5.224,
          "knowledge": 20.064,
          "trained": 19.568,
          "copied": 9.332,
          "discovery": 10.732,
          "distinct": 5.508,
          "peakInstalled": 19.472,
          "peakR": 0,
          "endedUnavailable": 0,
          "byDesign": [
            82.476,
            80.604,
            42.18,
            162.7,
            121.036,
            5.876
          ],
          "marketService": [
            211.136,
            162.7,
            121.036
          ],
          "actorCash": [
            128.58,
            243.444,
            332.94,
            199.244
          ],
          "actorService": [
            49.984,
            167.216,
            171.784,
            105.888
          ],
          "allInformed": 250,
          "feasibleC": 127,
          "saturated": 0
        },
        "open": {
          "totalService": 494.604,
          "unfilled": 225.396,
          "failed": 0,
          "blocked": 0,
          "independentRepeats": 0.644,
          "knowledge": 22.032,
          "trained": 21.076,
          "copied": 15.88,
          "discovery": 6.152,
          "distinct": 5.508,
          "peakInstalled": 19.392,
          "peakR": 0,
          "endedUnavailable": 0,
          "byDesign": [
            75.82,
            90.104,
            46.572,
            159.52,
            118.736,
            3.852
          ],
          "marketService": [
            216.348,
            159.52,
            118.736
          ],
          "actorCash": [
            139.944,
            253.712,
            329.364,
            198.828
          ],
          "actorService": [
            53.624,
            166.668,
            173.448,
            100.864
          ],
          "allInformed": 250,
          "feasibleC": 127,
          "saturated": 0
        }
      }
    },
    {
      "config": "external industrial use",
      "policies": {
        "private": {
          "totalService": 179.184,
          "unfilled": 540.816,
          "failed": 123.916,
          "blocked": 0.288,
          "independentRepeats": 13.668,
          "knowledge": 19.176,
          "trained": 18.572,
          "copied": 0,
          "discovery": 19.176,
          "distinct": 5.508,
          "peakInstalled": 14.024,
          "peakR": 1.567,
          "endedUnavailable": 11.08,
          "byDesign": [
            4.472,
            15.16,
            32.276,
            57.98,
            55.884,
            13.412
          ],
          "marketService": [
            65.32,
            57.98,
            55.884
          ],
          "actorCash": [
            90.412,
            2.044,
            7.968,
            91.708
          ],
          "actorService": [
            37.952,
            38.816,
            26.728,
            75.688
          ],
          "allInformed": 250,
          "feasibleC": 127,
          "saturated": 250
        },
        "club": {
          "totalService": 170.372,
          "unfilled": 549.628,
          "failed": 217.528,
          "blocked": 0.628,
          "independentRepeats": 5.428,
          "knowledge": 20.736,
          "trained": 19.784,
          "copied": 9.804,
          "discovery": 10.932,
          "distinct": 5.504,
          "peakInstalled": 15.312,
          "peakR": 1.572,
          "endedUnavailable": 12.56,
          "byDesign": [
            3.888,
            10.332,
            31.112,
            38.168,
            58.32,
            28.552
          ],
          "marketService": [
            73.884,
            38.168,
            58.32
          ],
          "actorCash": [
            42.632,
            11.632,
            12.12,
            34.068
          ],
          "actorService": [
            21.364,
            51.356,
            42.648,
            55.004
          ],
          "allInformed": 250,
          "feasibleC": 127,
          "saturated": 250
        },
        "open": {
          "totalService": 173.828,
          "unfilled": 546.172,
          "failed": 247.176,
          "blocked": 4.556,
          "independentRepeats": 0.656,
          "knowledge": 22.032,
          "trained": 20.868,
          "copied": 15.868,
          "discovery": 6.164,
          "distinct": 5.508,
          "peakInstalled": 16.084,
          "peakR": 1.623,
          "endedUnavailable": 14.268,
          "byDesign": [
            2.932,
            9.832,
            33.444,
            43.308,
            51.26,
            33.052
          ],
          "marketService": [
            79.26,
            43.308,
            51.26
          ],
          "actorCash": [
            51.264,
            11.924,
            18.712,
            17.568
          ],
          "actorService": [
            23.464,
            52.676,
            54.62,
            43.068
          ],
          "allInformed": 250,
          "feasibleC": 127,
          "saturated": 250
        }
      }
    },
    {
      "config": "alternatives share property",
      "policies": {
        "private": {
          "totalService": 182.732,
          "unfilled": 537.268,
          "failed": 141.28,
          "blocked": 0.388,
          "independentRepeats": 13.516,
          "knowledge": 19.024,
          "trained": 18.652,
          "copied": 0,
          "discovery": 19.024,
          "distinct": 5.508,
          "peakInstalled": 14.396,
          "peakR": 1.491,
          "endedUnavailable": 11.768,
          "byDesign": [
            19.964,
            30.256,
            13.708,
            54.348,
            53.372,
            11.084
          ],
          "marketService": [
            75.012,
            54.348,
            53.372
          ],
          "actorCash": [
            43.272,
            16.332,
            7.992,
            79.136
          ],
          "actorService": [
            21.232,
            60.436,
            29.6,
            71.464
          ],
          "allInformed": 250,
          "feasibleC": 127,
          "saturated": 250
        },
        "club": {
          "totalService": 182.544,
          "unfilled": 537.456,
          "failed": 210.7,
          "blocked": 0.256,
          "independentRepeats": 5.044,
          "knowledge": 19.984,
          "trained": 19.18,
          "copied": 9.432,
          "discovery": 10.552,
          "distinct": 5.508,
          "peakInstalled": 15.668,
          "peakR": 1.497,
          "endedUnavailable": 13.028,
          "byDesign": [
            18.188,
            28.432,
            9.072,
            37.364,
            61.464,
            28.024
          ],
          "marketService": [
            83.716,
            37.364,
            61.464
          ],
          "actorCash": [
            18.096,
            16.86,
            16.032,
            31.284
          ],
          "actorService": [
            11.32,
            69.528,
            47.492,
            54.204
          ],
          "allInformed": 250,
          "feasibleC": 127,
          "saturated": 250
        },
        "open": {
          "totalService": 181.088,
          "unfilled": 538.912,
          "failed": 246.084,
          "blocked": 4.74,
          "independentRepeats": 0.724,
          "knowledge": 22.032,
          "trained": 21.732,
          "copied": 15.8,
          "discovery": 6.232,
          "distinct": 5.508,
          "peakInstalled": 16.216,
          "peakR": 1.509,
          "endedUnavailable": 14.024,
          "byDesign": [
            12.116,
            31.276,
            9.74,
            40.648,
            52.148,
            35.16
          ],
          "marketService": [
            88.292,
            40.648,
            52.148
          ],
          "actorCash": [
            17.308,
            13.48,
            19.104,
            12.96
          ],
          "actorService": [
            10.532,
            70.748,
            59.796,
            40.012
          ],
          "allInformed": 250,
          "feasibleC": 127,
          "saturated": 250
        }
      }
    },
    {
      "config": "no independent alternative",
      "policies": {
        "private": {
          "totalService": 185.148,
          "unfilled": 534.852,
          "failed": 86.12,
          "blocked": 0,
          "independentRepeats": 9.696,
          "knowledge": 14.688,
          "trained": 14.384,
          "copied": 0,
          "discovery": 14.688,
          "distinct": 4.992,
          "peakInstalled": 10.488,
          "peakR": 1.377,
          "endedUnavailable": 7.656,
          "byDesign": [
            28.556,
            41.94,
            0,
            61.704,
            52.512,
            0.436
          ],
          "marketService": [
            70.932,
            61.704,
            52.512
          ],
          "actorCash": [
            1.072,
            25.776,
            10.784,
            89.288
          ],
          "actorService": [
            0,
            66.936,
            34.276,
            83.936
          ],
          "allInformed": 250,
          "feasibleC": 0,
          "saturated": 250
        },
        "club": {
          "totalService": 196.564,
          "unfilled": 523.436,
          "failed": 124.18,
          "blocked": 0,
          "independentRepeats": 3.552,
          "knowledge": 16.488,
          "trained": 15.748,
          "copied": 7.936,
          "discovery": 8.552,
          "distinct": 5,
          "peakInstalled": 11.42,
          "peakR": 1.36,
          "endedUnavailable": 10.82,
          "byDesign": [
            29.66,
            43.14,
            0,
            39.48,
            82.04,
            2.244
          ],
          "marketService": [
            75.044,
            39.48,
            82.04
          ],
          "actorCash": [
            1.72,
            22.944,
            23.128,
            48.464
          ],
          "actorService": [
            0,
            64.916,
            58.956,
            72.692
          ],
          "allInformed": 250,
          "feasibleC": 0,
          "saturated": 250
        },
        "open": {
          "totalService": 196.616,
          "unfilled": 523.384,
          "failed": 139.912,
          "blocked": 0,
          "independentRepeats": 0.44,
          "knowledge": 20,
          "trained": 19.428,
          "copied": 14.56,
          "discovery": 5.44,
          "distinct": 5,
          "peakInstalled": 11.776,
          "peakR": 1.335,
          "endedUnavailable": 10.428,
          "byDesign": [
            18.82,
            49.696,
            0,
            48.512,
            73.932,
            5.656
          ],
          "marketService": [
            74.172,
            48.512,
            73.932
          ],
          "actorCash": [
            0.724,
            23.152,
            25.732,
            13.336
          ],
          "actorService": [
            0,
            74.636,
            68.712,
            53.268
          ],
          "allInformed": 250,
          "feasibleC": 0,
          "saturated": 250
        }
      }
    },
    {
      "config": "independent alternative exists",
      "policies": {
        "private": {
          "totalService": 260,
          "unfilled": 460,
          "failed": 164.216,
          "blocked": 1.088,
          "independentRepeats": 17.536,
          "knowledge": 23.536,
          "trained": 23.124,
          "copied": 0,
          "discovery": 23.536,
          "distinct": 6,
          "peakInstalled": 18.788,
          "peakR": 1.598,
          "endedUnavailable": 15.94,
          "byDesign": [
            27.844,
            53.784,
            62.76,
            41.316,
            46.664,
            27.632
          ],
          "marketService": [
            172.02,
            41.316,
            46.664
          ],
          "actorCash": [
            165.764,
            99.396,
            15.24,
            48.604
          ],
          "actorService": [
            70.496,
            108.728,
            30.22,
            50.556
          ],
          "allInformed": 250,
          "feasibleC": 250,
          "saturated": 250
        },
        "club": {
          "totalService": 266.508,
          "unfilled": 453.492,
          "failed": 247.32,
          "blocked": 0.112,
          "independentRepeats": 7.092,
          "knowledge": 24,
          "trained": 23.988,
          "copied": 10.908,
          "discovery": 13.092,
          "distinct": 6,
          "peakInstalled": 19.96,
          "peakR": 1.658,
          "endedUnavailable": 17.596,
          "byDesign": [
            33.856,
            45.34,
            75.256,
            30.752,
            36.368,
            44.936
          ],
          "marketService": [
            199.388,
            30.752,
            36.368
          ],
          "actorCash": [
            145.768,
            150.3,
            23.472,
            15.416
          ],
          "actorService": [
            63.508,
            126.68,
            40.76,
            35.56
          ],
          "allInformed": 250,
          "feasibleC": 250,
          "saturated": 250
        },
        "open": {
          "totalService": 246.656,
          "unfilled": 473.344,
          "failed": 296.816,
          "blocked": 8.048,
          "independentRepeats": 1.008,
          "knowledge": 24,
          "trained": 24,
          "copied": 16.992,
          "discovery": 7.008,
          "distinct": 6,
          "peakInstalled": 20.76,
          "peakR": 1.666,
          "endedUnavailable": 18.296,
          "byDesign": [
            23.676,
            34.24,
            74.78,
            34.112,
            29.696,
            50.152
          ],
          "marketService": [
            182.848,
            34.112,
            29.696
          ],
          "actorCash": [
            159.58,
            64.928,
            34.072,
            20.524
          ],
          "actorService": [
            68.1,
            87.3,
            61.384,
            29.872
          ],
          "allInformed": 250,
          "feasibleC": 250,
          "saturated": 250
        }
      }
    },
    {
      "config": "higher discovery friction",
      "policies": {
        "private": {
          "totalService": 206.716,
          "unfilled": 513.284,
          "failed": 67.34,
          "blocked": 0.048,
          "independentRepeats": 10.968,
          "knowledge": 16.308,
          "trained": 15.728,
          "copied": 0,
          "discovery": 16.308,
          "distinct": 5.34,
          "peakInstalled": 12.7,
          "peakR": 1.396,
          "endedUnavailable": 9.26,
          "byDesign": [
            24.16,
            49.588,
            23.396,
            62.872,
            41.04,
            5.66
          ],
          "marketService": [
            102.804,
            62.872,
            41.04
          ],
          "actorCash": [
            64.776,
            61.648,
            32.256,
            77.204
          ],
          "actorService": [
            27.436,
            78.36,
            36.572,
            64.348
          ],
          "allInformed": 250,
          "feasibleC": 127,
          "saturated": 250
        },
        "club": {
          "totalService": 220.428,
          "unfilled": 499.572,
          "failed": 148.076,
          "blocked": 0.228,
          "independentRepeats": 5.008,
          "knowledge": 19.888,
          "trained": 19.088,
          "copied": 9.512,
          "discovery": 10.376,
          "distinct": 5.368,
          "peakInstalled": 15.388,
          "peakR": 1.498,
          "endedUnavailable": 13.716,
          "byDesign": [
            29.776,
            44.652,
            33.076,
            36.78,
            60.044,
            16.1
          ],
          "marketService": [
            123.604,
            36.78,
            60.044
          ],
          "actorCash": [
            59.16,
            86.38,
            29.628,
            35.056
          ],
          "actorService": [
            25.716,
            89.852,
            51.492,
            53.368
          ],
          "allInformed": 250,
          "feasibleC": 127,
          "saturated": 250
        },
        "open": {
          "totalService": 212.016,
          "unfilled": 507.984,
          "failed": 194.568,
          "blocked": 2.344,
          "independentRepeats": 0.456,
          "knowledge": 22.016,
          "trained": 21.5,
          "copied": 16.056,
          "discovery": 5.96,
          "distinct": 5.504,
          "peakInstalled": 16.168,
          "peakR": 1.495,
          "endedUnavailable": 13.876,
          "byDesign": [
            19.208,
            46.772,
            31.06,
            40.008,
            50.444,
            24.524
          ],
          "marketService": [
            121.564,
            40.008,
            50.444
          ],
          "actorCash": [
            56.116,
            55.132,
            40.296,
            14.364
          ],
          "actorService": [
            24.564,
            79.732,
            70.36,
            37.36
          ],
          "allInformed": 250,
          "feasibleC": 127,
          "saturated": 250
        }
      }
    },
    {
      "config": "high demand",
      "policies": {
        "private": {
          "totalService": 222.7,
          "unfilled": 785.3,
          "failed": 125.54,
          "blocked": 0.404,
          "independentRepeats": 13.724,
          "knowledge": 19.232,
          "trained": 18.868,
          "copied": 0,
          "discovery": 19.232,
          "distinct": 5.508,
          "peakInstalled": 14.756,
          "peakR": 1.49,
          "endedUnavailable": 11.948,
          "byDesign": [
            28.14,
            46.772,
            31.912,
            52.032,
            50.244,
            13.6
          ],
          "marketService": [
            120.424,
            52.032,
            50.244
          ],
          "actorCash": [
            85.264,
            59.548,
            13.32,
            70.988
          ],
          "actorService": [
            35.992,
            86.54,
            32.184,
            67.984
          ],
          "allInformed": 250,
          "feasibleC": 127,
          "saturated": 250
        },
        "club": {
          "totalService": 232.04,
          "unfilled": 775.96,
          "failed": 186.292,
          "blocked": 0.112,
          "independentRepeats": 5.316,
          "knowledge": 20.328,
          "trained": 19.968,
          "copied": 9.504,
          "discovery": 10.824,
          "distinct": 5.508,
          "peakInstalled": 15.788,
          "peakR": 1.508,
          "endedUnavailable": 14.26,
          "byDesign": [
            32.208,
            43.628,
            38.224,
            35.488,
            58.668,
            23.824
          ],
          "marketService": [
            137.884,
            35.488,
            58.668
          ],
          "actorCash": [
            74.984,
            88.352,
            22.548,
            31.724
          ],
          "actorService": [
            32.18,
            96.832,
            49.132,
            53.896
          ],
          "allInformed": 250,
          "feasibleC": 127,
          "saturated": 250
        },
        "open": {
          "totalService": 223.108,
          "unfilled": 784.892,
          "failed": 218.492,
          "blocked": 4.828,
          "independentRepeats": 0.676,
          "knowledge": 22.032,
          "trained": 21.732,
          "copied": 15.848,
          "discovery": 6.184,
          "distinct": 5.508,
          "peakInstalled": 16.328,
          "peakR": 1.504,
          "endedUnavailable": 14.336,
          "byDesign": [
            21.012,
            42.62,
            38.076,
            40.792,
            51.728,
            28.88
          ],
          "marketService": [
            130.588,
            40.792,
            51.728
          ],
          "actorCash": [
            80.78,
            48.18,
            30.4,
            15.812
          ],
          "actorService": [
            34.392,
            83.052,
            64.764,
            40.9
          ],
          "allInformed": 250,
          "feasibleC": 127,
          "saturated": 250
        }
      }
    },
    {
      "config": "combined stress",
      "policies": {
        "private": {
          "totalService": 32.34,
          "unfilled": 975.66,
          "failed": 41.312,
          "blocked": 58.612,
          "independentRepeats": 10.844,
          "knowledge": 16.308,
          "trained": 7.544,
          "copied": 0,
          "discovery": 16.308,
          "distinct": 5.464,
          "peakInstalled": 7.508,
          "peakR": 2.018,
          "endedUnavailable": 6.436,
          "byDesign": [
            0,
            1.76,
            0.588,
            10.816,
            11.588,
            7.588
          ],
          "marketService": [
            9.936,
            10.816,
            11.588
          ],
          "actorCash": [
            15.092,
            5.588,
            1.192,
            2.888
          ],
          "actorService": [
            2.244,
            9.58,
            5.808,
            14.708
          ],
          "allInformed": 250,
          "feasibleC": 127,
          "saturated": 250
        },
        "club": {
          "totalService": 55.888,
          "unfilled": 952.112,
          "failed": 57.672,
          "blocked": 102.556,
          "independentRepeats": 5.776,
          "knowledge": 21.568,
          "trained": 10.148,
          "copied": 10.284,
          "discovery": 11.284,
          "distinct": 5.508,
          "peakInstalled": 10.524,
          "peakR": 1.951,
          "endedUnavailable": 8.276,
          "byDesign": [
            0,
            1.676,
            0.792,
            10.484,
            11.132,
            31.804
          ],
          "marketService": [
            34.272,
            10.484,
            11.132
          ],
          "actorCash": [
            19.348,
            20.372,
            13.748,
            5.904
          ],
          "actorService": [
            4.008,
            22.328,
            18.376,
            11.176
          ],
          "allInformed": 250,
          "feasibleC": 127,
          "saturated": 250
        },
        "open": {
          "totalService": 86.436,
          "unfilled": 921.564,
          "failed": 65.224,
          "blocked": 137.968,
          "independentRepeats": 0.652,
          "knowledge": 22.032,
          "trained": 12.38,
          "copied": 15.872,
          "discovery": 6.16,
          "distinct": 5.508,
          "peakInstalled": 12.28,
          "peakR": 1.897,
          "endedUnavailable": 8.968,
          "byDesign": [
            0,
            1.468,
            0.676,
            10.516,
            10.512,
            63.264
          ],
          "marketService": [
            65.408,
            10.516,
            10.512
          ],
          "actorCash": [
            29.16,
            31.532,
            38.28,
            14.244
          ],
          "actorService": [
            7.196,
            35.468,
            33.652,
            10.12
          ],
          "allInformed": 250,
          "feasibleC": 127,
          "saturated": 250
        }
      }
    }
  ],
  "checks": [
    "Private instructions never copied",
    "No-resistance control never saturates",
    "Infeasible alternate never delivers",
    "Matched feasibility counts across regimes",
    "All private taught counts at most known"
  ]
}
```
## Reproduce
Run `node design/magic/magical-technological-diffusion-experiment-0.1.cjs`. The script emits all aggregates and seed-1 traces for baseline and combined stress. Analytical JS only, F# production direction unchanged.

## Interpretation and next
Do not presume open or secret knowledge is always superior. Diffusion may improve practical options and reduce repeated research without instantly granting competence. Greater adoption can increase shared resistance; a common dependency can make nominal product diversity ineffective. An independent alternative is only available if genuinely discovered and operable, while ordinary techniques remain legitimate competitors. Interpret the candidate designs, dissemination regimes and operating results as adventure generators: a stalled factory, a cooperative training agreement, independent rediscovery, an overused property, a rival's ordinary workaround, or a historically obscure procedure becoming economically important. No automatic global magic secrecy; if conditions permit wide diffusion then the setting must account for it rather than invent arbitrary barriers. The experiment cannot prove what knowledge economy would arise in actual Aevor or establish prices. Next test adaptation with explicit alternative mechanisms, diagnosis and budgets under shared-use agreements, then actual human gameplay and starting-access fairness. Do not substitute synthetic model counts for playtest results. 

## Follow-up: sharing knowledge vs coordinating use
The first sweep's high-demand case did not alter fulfilled services relative to baseline (capacity and selection dominated); higher demand is not shown to raise saturation in this fixture. Also, Halden can spend much of its budget repeating research on an infeasible C candidate; absence of hypothesis abandonment is a limitation of the scripted policy, not a claim about actual researchers. The first study's paid failures partly arise from the deliberately permissive policy that operates with known property resistance between 1 and 1.35. To isolate governance from dissemination, compare original policy, localInterlock (decline when known resistance >1), and coordinated (same interlock plus shared forecast of next resistance after each proposed operating action; decline if any actually affected node would exceed 1). A coordinated operator has exact access to current aggregate research/training deposits, external input, transfer coupling and all prior allocated use. This assumes perfect, costless, trustworthy coordination and a known forecast law. No constraint on research/training or external activity itself; saturation can still happen. The quota only affects actual installed operations; independent ordinary F never blocked by magical property forecast. No arbitrary cap on personal spell use or universal saturation threshold established. Rerun six environments with three dissemination regimes, three operating policies and 100 matched seeds (5,400 trajectories, 194,400 per-interval invariant evaluations) and three cross-checks, all passed. An initial execution failed an incorrectly asserted directional expectation that coordination would outperform local interlock in some cells but not others. This was not an invariant and was removed, not replaced with a forced result; actual comparisons are reported. The initial failed run is not included in reported counts. Same underlying seeds are reused; these are not independent empirical trials. Counts of 'prevented' are opportunities declined by an interlock, not guaranteed counterfactual successful output. Local interlock eliminates funded residual failures by construction, not real-world prediction; unobserved resistance or uncertainty could change outcome. Coordinated forecast may conserve shared properties but suppress immediate output or redirect investment and market share. No governance costs, cheating, outside enforcement, customer willingness or public regulatory adoption modeled. Compare full results below rather than assume coordination always wins.
```json
{
  "reports": [
    {
      "config": "baseline",
      "regimes": {
        "private": {
          "original": {
            "totalService": 223.56,
            "failed": 132.9,
            "blocked": 0.36,
            "prevented": 0,
            "knowledge": 19.6,
            "trained": 19.22,
            "peakR": 1.497,
            "endedUnavailable": 12.2,
            "peakInstalled": 15.18,
            "byDesign": [
              28.64,
              45.98,
              35,
              49.4,
              49.84,
              14.7
            ],
            "endingCash": 229.8,
            "saturated": 100
          },
          "localInterlock": {
            "totalService": 328.7,
            "failed": 0,
            "blocked": 0,
            "prevented": 53.43,
            "knowledge": 18.18,
            "trained": 18.02,
            "peakR": 1.313,
            "endedUnavailable": 13.49,
            "peakInstalled": 15.82,
            "byDesign": [
              40.43,
              58.04,
              34.69,
              111.6,
              67.69,
              16.25
            ],
            "endingCash": 555.75,
            "saturated": 100
          },
          "coordinated": {
            "totalService": 268.96,
            "failed": 0,
            "blocked": 0,
            "prevented": 127.71,
            "knowledge": 18.18,
            "trained": 18.02,
            "peakR": 1,
            "endedUnavailable": 0,
            "peakInstalled": 16.28,
            "byDesign": [
              38.61,
              38.8,
              31.45,
              86.28,
              59.09,
              14.73
            ],
            "endingCash": 455.47,
            "saturated": 0
          }
        },
        "club": {
          "original": {
            "totalService": 237.02,
            "failed": 188.99,
            "blocked": 0.28,
            "prevented": 0,
            "knowledge": 20.54,
            "trained": 20.23,
            "peakR": 1.52,
            "endedUnavailable": 14.66,
            "peakInstalled": 16.15,
            "byDesign": [
              31.53,
              44.89,
              41.59,
              34.88,
              57.64,
              26.49
            ],
            "endingCash": 232.16,
            "saturated": 100
          },
          "localInterlock": {
            "totalService": 367.27,
            "failed": 0,
            "blocked": 0,
            "prevented": 60.97,
            "knowledge": 20.46,
            "trained": 19.7,
            "peakR": 1.302,
            "endedUnavailable": 15.05,
            "peakInstalled": 16.52,
            "byDesign": [
              41.87,
              54.52,
              42.74,
              114.01,
              88.96,
              25.17
            ],
            "endingCash": 673.99,
            "saturated": 100
          },
          "coordinated": {
            "totalService": 301.36,
            "failed": 0,
            "blocked": 0,
            "prevented": 152.89,
            "knowledge": 20.44,
            "trained": 19.69,
            "peakR": 1,
            "endedUnavailable": 0,
            "peakInstalled": 17.12,
            "byDesign": [
              44.2,
              34.47,
              38.04,
              88.34,
              74.29,
              22.02
            ],
            "endingCash": 563.05,
            "saturated": 0
          }
        },
        "open": {
          "original": {
            "totalService": 225.01,
            "failed": 223.9,
            "blocked": 5.04,
            "prevented": 0,
            "knowledge": 22.2,
            "trained": 21.96,
            "peakR": 1.515,
            "endedUnavailable": 14.82,
            "peakInstalled": 16.68,
            "byDesign": [
              21.73,
              41.24,
              41.7,
              40.23,
              49.89,
              30.22
            ],
            "endingCash": 187.02,
            "saturated": 100
          },
          "localInterlock": {
            "totalService": 380.93,
            "failed": 0,
            "blocked": 0,
            "prevented": 71.28,
            "knowledge": 22.2,
            "trained": 20.88,
            "peakR": 1.298,
            "endedUnavailable": 15.29,
            "peakInstalled": 16.9,
            "byDesign": [
              40.61,
              59.18,
              44.02,
              113.41,
              93.16,
              30.55
            ],
            "endingCash": 717.55,
            "saturated": 100
          },
          "coordinated": {
            "totalService": 310.64,
            "failed": 0,
            "blocked": 0,
            "prevented": 170.72,
            "knowledge": 22.2,
            "trained": 20.88,
            "peakR": 0.999,
            "endedUnavailable": 0,
            "peakInstalled": 17.44,
            "byDesign": [
              36.07,
              44.02,
              39.19,
              88.6,
              75.13,
              27.63
            ],
            "endingCash": 592.84,
            "saturated": 0
          }
        }
      }
    },
    {
      "config": "slow recovery",
      "regimes": {
        "private": {
          "original": {
            "totalService": 47.36,
            "failed": 60.93,
            "blocked": 67.85,
            "prevented": 0,
            "knowledge": 16.48,
            "trained": 10.78,
            "peakR": 1.575,
            "endedUnavailable": 7.59,
            "peakInstalled": 9.95,
            "byDesign": [
              1.11,
              9.74,
              7.15,
              11.47,
              13.6,
              4.29
            ],
            "endingCash": 24.56,
            "saturated": 100
          },
          "localInterlock": {
            "totalService": 121.36,
            "failed": 0,
            "blocked": 1.1,
            "prevented": 234.2,
            "knowledge": 18.97,
            "trained": 18.52,
            "peakR": 1.31,
            "endedUnavailable": 13.33,
            "peakInstalled": 14.85,
            "byDesign": [
              8.2,
              18.68,
              13.91,
              34.25,
              27.74,
              18.58
            ],
            "endingCash": 184.47,
            "saturated": 100
          },
          "coordinated": {
            "totalService": 102.62,
            "failed": 0,
            "blocked": 0,
            "prevented": 263.48,
            "knowledge": 19.28,
            "trained": 19.07,
            "peakR": 1.025,
            "endedUnavailable": 0.03,
            "peakInstalled": 15.29,
            "byDesign": [
              12.62,
              8.99,
              11.91,
              27.26,
              22.96,
              18.88
            ],
            "endingCash": 161.88,
            "saturated": 64
          }
        },
        "club": {
          "original": {
            "totalService": 64.78,
            "failed": 66.96,
            "blocked": 92.6,
            "prevented": 0,
            "knowledge": 20.94,
            "trained": 12.99,
            "peakR": 1.583,
            "endedUnavailable": 8.83,
            "peakInstalled": 12.13,
            "byDesign": [
              1.75,
              9.11,
              7.36,
              11.72,
              12.74,
              22.1
            ],
            "endingCash": 41.75,
            "saturated": 100
          },
          "localInterlock": {
            "totalService": 142.89,
            "failed": 0,
            "blocked": 1.09,
            "prevented": 279.27,
            "knowledge": 20.32,
            "trained": 19.48,
            "peakR": 1.312,
            "endedUnavailable": 14.36,
            "peakInstalled": 16.18,
            "byDesign": [
              9.09,
              19.03,
              16.3,
              35.59,
              30.96,
              31.92
            ],
            "endingCash": 249.78,
            "saturated": 100
          },
          "coordinated": {
            "totalService": 122.56,
            "failed": 0,
            "blocked": 0,
            "prevented": 306.69,
            "knowledge": 21.56,
            "trained": 21.38,
            "peakR": 1.029,
            "endedUnavailable": 0,
            "peakInstalled": 16.42,
            "byDesign": [
              14.85,
              7.96,
              13.99,
              28.33,
              25.11,
              32.32
            ],
            "endingCash": 237.48,
            "saturated": 78
          }
        },
        "open": {
          "original": {
            "totalService": 80.9,
            "failed": 95.08,
            "blocked": 129.71,
            "prevented": 0,
            "knowledge": 22.2,
            "trained": 16.67,
            "peakR": 1.594,
            "endedUnavailable": 11.15,
            "peakInstalled": 13.34,
            "byDesign": [
              1.38,
              9.16,
              8.02,
              10.98,
              11.58,
              39.78
            ],
            "endingCash": 82.88,
            "saturated": 100
          },
          "localInterlock": {
            "totalService": 154.26,
            "failed": 0,
            "blocked": 1.61,
            "prevented": 295.06,
            "knowledge": 22.08,
            "trained": 20.46,
            "peakR": 1.318,
            "endedUnavailable": 14.63,
            "peakInstalled": 16.55,
            "byDesign": [
              9.45,
              19.46,
              16.95,
              36.31,
              31.8,
              40.29
            ],
            "endingCash": 291.85,
            "saturated": 100
          },
          "coordinated": {
            "totalService": 133.16,
            "failed": 0,
            "blocked": 0,
            "prevented": 325.36,
            "knowledge": 22.2,
            "trained": 21.77,
            "peakR": 1.018,
            "endedUnavailable": 0,
            "peakInstalled": 16.67,
            "byDesign": [
              15.03,
              9.52,
              14.82,
              29.29,
              25.48,
              39.02
            ],
            "endingCash": 273.12,
            "saturated": 56
          }
        }
      }
    },
    {
      "config": "no resistance deposition",
      "regimes": {
        "private": {
          "original": {
            "totalService": 432.97,
            "failed": 0,
            "blocked": 0,
            "prevented": 0,
            "knowledge": 18.01,
            "trained": 17.87,
            "peakR": 0,
            "endedUnavailable": 0,
            "peakInstalled": 18.42,
            "byDesign": [
              79.2,
              84.06,
              34.34,
              158.28,
              77.03,
              0.06
            ],
            "endingCash": 749.39,
            "saturated": 0
          },
          "localInterlock": {
            "totalService": 432.97,
            "failed": 0,
            "blocked": 0,
            "prevented": 0,
            "knowledge": 18.01,
            "trained": 17.87,
            "peakR": 0,
            "endedUnavailable": 0,
            "peakInstalled": 18.42,
            "byDesign": [
              79.2,
              84.06,
              34.34,
              158.28,
              77.03,
              0.06
            ],
            "endingCash": 749.39,
            "saturated": 0
          },
          "coordinated": {
            "totalService": 432.97,
            "failed": 0,
            "blocked": 0,
            "prevented": 0,
            "knowledge": 18.01,
            "trained": 17.87,
            "peakR": 0,
            "endedUnavailable": 0,
            "peakInstalled": 18.42,
            "byDesign": [
              79.2,
              84.06,
              34.34,
              158.28,
              77.03,
              0.06
            ],
            "endingCash": 749.39,
            "saturated": 0
          }
        },
        "club": {
          "original": {
            "totalService": 499.12,
            "failed": 0,
            "blocked": 0,
            "prevented": 0,
            "knowledge": 20.4,
            "trained": 19.94,
            "peakR": 0,
            "endedUnavailable": 0,
            "peakInstalled": 19.86,
            "byDesign": [
              82.87,
              78.46,
              46.32,
              162.55,
              122.28,
              6.64
            ],
            "endingCash": 925.5,
            "saturated": 0
          },
          "localInterlock": {
            "totalService": 499.12,
            "failed": 0,
            "blocked": 0,
            "prevented": 0,
            "knowledge": 20.4,
            "trained": 19.94,
            "peakR": 0,
            "endedUnavailable": 0,
            "peakInstalled": 19.86,
            "byDesign": [
              82.87,
              78.46,
              46.32,
              162.55,
              122.28,
              6.64
            ],
            "endingCash": 925.5,
            "saturated": 0
          },
          "coordinated": {
            "totalService": 499.12,
            "failed": 0,
            "blocked": 0,
            "prevented": 0,
            "knowledge": 20.4,
            "trained": 19.94,
            "peakR": 0,
            "endedUnavailable": 0,
            "peakInstalled": 19.86,
            "byDesign": [
              82.87,
              78.46,
              46.32,
              162.55,
              122.28,
              6.64
            ],
            "endingCash": 925.5,
            "saturated": 0
          }
        },
        "open": {
          "original": {
            "totalService": 499.46,
            "failed": 0,
            "blocked": 0,
            "prevented": 0,
            "knowledge": 22.2,
            "trained": 21.31,
            "peakR": 0,
            "endedUnavailable": 0,
            "peakInstalled": 19.81,
            "byDesign": [
              76.86,
              88.96,
              49.78,
              159.19,
              119.3,
              5.37
            ],
            "endingCash": 943.66,
            "saturated": 0
          },
          "localInterlock": {
            "totalService": 499.46,
            "failed": 0,
            "blocked": 0,
            "prevented": 0,
            "knowledge": 22.2,
            "trained": 21.31,
            "peakR": 0,
            "endedUnavailable": 0,
            "peakInstalled": 19.81,
            "byDesign": [
              76.86,
              88.96,
              49.78,
              159.19,
              119.3,
              5.37
            ],
            "endingCash": 943.66,
            "saturated": 0
          },
          "coordinated": {
            "totalService": 499.46,
            "failed": 0,
            "blocked": 0,
            "prevented": 0,
            "knowledge": 22.2,
            "trained": 21.31,
            "peakR": 0,
            "endedUnavailable": 0,
            "peakInstalled": 19.81,
            "byDesign": [
              76.86,
              88.96,
              49.78,
              159.19,
              119.3,
              5.37
            ],
            "endingCash": 943.66,
            "saturated": 0
          }
        }
      }
    },
    {
      "config": "external industrial use",
      "regimes": {
        "private": {
          "original": {
            "totalService": 180.82,
            "failed": 123.38,
            "blocked": 0.25,
            "prevented": 0,
            "knowledge": 19.68,
            "trained": 19.14,
            "peakR": 1.56,
            "endedUnavailable": 11.48,
            "peakInstalled": 14.34,
            "byDesign": [
              4.84,
              15.18,
              35.63,
              57.43,
              56.04,
              11.7
            ],
            "endingCash": 202.84,
            "saturated": 100
          },
          "localInterlock": {
            "totalService": 286.56,
            "failed": 0,
            "blocked": 0,
            "prevented": 83.67,
            "knowledge": 18.4,
            "trained": 18.23,
            "peakR": 1.371,
            "endedUnavailable": 13.3,
            "peakInstalled": 15.49,
            "byDesign": [
              18.95,
              32.8,
              36.3,
              111.44,
              69.39,
              17.68
            ],
            "endingCash": 497.09,
            "saturated": 100
          },
          "coordinated": {
            "totalService": 208.08,
            "failed": 0,
            "blocked": 0,
            "prevented": 174.51,
            "knowledge": 18.9,
            "trained": 18.72,
            "peakR": 1.021,
            "endedUnavailable": 0,
            "peakInstalled": 16.24,
            "byDesign": [
              11.2,
              3.32,
              31.47,
              86.27,
              60.75,
              15.07
            ],
            "endingCash": 377.71,
            "saturated": 66
          }
        },
        "club": {
          "original": {
            "totalService": 175.14,
            "failed": 220.48,
            "blocked": 1.15,
            "prevented": 0,
            "knowledge": 20.9,
            "trained": 19.97,
            "peakR": 1.581,
            "endedUnavailable": 12.83,
            "peakInstalled": 15.61,
            "byDesign": [
              3.81,
              10.32,
              35.8,
              37.22,
              57.33,
              30.66
            ],
            "endingCash": 111.58,
            "saturated": 100
          },
          "localInterlock": {
            "totalService": 335.1,
            "failed": 0,
            "blocked": 0,
            "prevented": 86.82,
            "knowledge": 20.44,
            "trained": 19.68,
            "peakR": 1.347,
            "endedUnavailable": 14.69,
            "peakInstalled": 16.56,
            "byDesign": [
              18.92,
              32.56,
              47.58,
              114.16,
              89.53,
              32.35
            ],
            "endingCash": 624.32,
            "saturated": 100
          },
          "coordinated": {
            "totalService": 244.58,
            "failed": 0,
            "blocked": 0,
            "prevented": 198.36,
            "knowledge": 20.44,
            "trained": 20.11,
            "peakR": 1.031,
            "endedUnavailable": 0,
            "peakInstalled": 17.05,
            "byDesign": [
              13.53,
              2.91,
              41.21,
              88.07,
              74.38,
              24.48
            ],
            "endingCash": 486.06,
            "saturated": 75
          }
        },
        "open": {
          "original": {
            "totalService": 174.91,
            "failed": 254.98,
            "blocked": 4.61,
            "prevented": 0,
            "knowledge": 22.2,
            "trained": 21.07,
            "peakR": 1.624,
            "endedUnavailable": 14.7,
            "peakInstalled": 16.46,
            "byDesign": [
              2.74,
              9.23,
              35.23,
              42.63,
              50.49,
              34.59
            ],
            "endingCash": 99.9,
            "saturated": 100
          },
          "localInterlock": {
            "totalService": 346.22,
            "failed": 0,
            "blocked": 0,
            "prevented": 100.99,
            "knowledge": 22.2,
            "trained": 20.86,
            "peakR": 1.361,
            "endedUnavailable": 15.12,
            "peakInstalled": 16.76,
            "byDesign": [
              24.02,
              30.27,
              50.98,
              113.72,
              93.18,
              34.05
            ],
            "endingCash": 672.67,
            "saturated": 100
          },
          "coordinated": {
            "totalService": 253.59,
            "failed": 0,
            "blocked": 0,
            "prevented": 223.83,
            "knowledge": 22.2,
            "trained": 20.88,
            "peakR": 1.042,
            "endedUnavailable": 0,
            "peakInstalled": 17.38,
            "byDesign": [
              14.67,
              3.06,
              42.15,
              88.68,
              75.17,
              29.86
            ],
            "endingCash": 516.76,
            "saturated": 93
          }
        }
      }
    },
    {
      "config": "alternatives share property",
      "regimes": {
        "private": {
          "original": {
            "totalService": 180.96,
            "failed": 149.32,
            "blocked": 0.47,
            "prevented": 0,
            "knowledge": 19.36,
            "trained": 18.98,
            "peakR": 1.502,
            "endedUnavailable": 12.05,
            "peakInstalled": 14.78,
            "byDesign": [
              19.79,
              27.91,
              13.82,
              53.3,
              53.12,
              13.02
            ],
            "endingCash": 139.36,
            "saturated": 100
          },
          "localInterlock": {
            "totalService": 308.42,
            "failed": 0,
            "blocked": 0,
            "prevented": 69.33,
            "knowledge": 18.2,
            "trained": 18.04,
            "peakR": 1.327,
            "endedUnavailable": 13.53,
            "peakInstalled": 15.77,
            "byDesign": [
              37.37,
              46.94,
              25.03,
              111.58,
              67.76,
              19.74
            ],
            "endingCash": 523.61,
            "saturated": 100
          },
          "coordinated": {
            "totalService": 242.29,
            "failed": 0,
            "blocked": 0,
            "prevented": 151.54,
            "knowledge": 18.18,
            "trained": 18.03,
            "peakR": 0.999,
            "endedUnavailable": 0,
            "peakInstalled": 16.2,
            "byDesign": [
              36.37,
              25.49,
              19.29,
              86.33,
              59.07,
              15.74
            ],
            "endingCash": 414.99,
            "saturated": 0
          }
        },
        "club": {
          "original": {
            "totalService": 182.46,
            "failed": 217.25,
            "blocked": 0.25,
            "prevented": 0,
            "knowledge": 20.26,
            "trained": 19.57,
            "peakR": 1.511,
            "endedUnavailable": 13.58,
            "peakInstalled": 16.05,
            "byDesign": [
              17.01,
              27.68,
              10.24,
              36.66,
              60.3,
              30.57
            ],
            "endingCash": 83.4,
            "saturated": 100
          },
          "localInterlock": {
            "totalService": 346.93,
            "failed": 0,
            "blocked": 0,
            "prevented": 77.96,
            "knowledge": 20.46,
            "trained": 19.7,
            "peakR": 1.311,
            "endedUnavailable": 14.84,
            "peakInstalled": 16.56,
            "byDesign": [
              34.99,
              47.95,
              29.06,
              113.88,
              89.1,
              31.95
            ],
            "endingCash": 633.35,
            "saturated": 100
          },
          "coordinated": {
            "totalService": 272.53,
            "failed": 0,
            "blocked": 0,
            "prevented": 178.92,
            "knowledge": 20.44,
            "trained": 19.69,
            "peakR": 0.999,
            "endedUnavailable": 0,
            "peakInstalled": 17.09,
            "byDesign": [
              37.79,
              24.99,
              22.24,
              88.35,
              74.4,
              24.76
            ],
            "endingCash": 512.47,
            "saturated": 0
          }
        },
        "open": {
          "original": {
            "totalService": 178.7,
            "failed": 255.78,
            "blocked": 4.81,
            "prevented": 0,
            "knowledge": 22.2,
            "trained": 21.96,
            "peakR": 1.523,
            "endedUnavailable": 14.41,
            "peakInstalled": 16.52,
            "byDesign": [
              11.98,
              28.18,
              10.62,
              40.18,
              50.45,
              37.29
            ],
            "endingCash": 61.37,
            "saturated": 100
          },
          "localInterlock": {
            "totalService": 359.36,
            "failed": 0,
            "blocked": 0,
            "prevented": 88.99,
            "knowledge": 22.2,
            "trained": 20.88,
            "peakR": 1.31,
            "endedUnavailable": 14.97,
            "peakInstalled": 16.77,
            "byDesign": [
              33.47,
              50.86,
              30.18,
              113.67,
              93.3,
              37.88
            ],
            "endingCash": 676.23,
            "saturated": 100
          },
          "coordinated": {
            "totalService": 283.74,
            "failed": 0,
            "blocked": 0,
            "prevented": 197.75,
            "knowledge": 22.2,
            "trained": 20.88,
            "peakR": 0.999,
            "endedUnavailable": 0,
            "peakInstalled": 17.48,
            "byDesign": [
              30.63,
              33.03,
              23.99,
              88.61,
              75.2,
              32.28
            ],
            "endingCash": 545.43,
            "saturated": 0
          }
        }
      }
    },
    {
      "config": "combined stress",
      "regimes": {
        "private": {
          "original": {
            "totalService": 30.35,
            "failed": 40.18,
            "blocked": 59.1,
            "prevented": 0,
            "knowledge": 16.47,
            "trained": 7.69,
            "peakR": 2.02,
            "endedUnavailable": 6.36,
            "peakInstalled": 7.44,
            "byDesign": [
              0,
              1.72,
              0.64,
              10.84,
              10.56,
              6.59
            ],
            "endingCash": 24.11,
            "saturated": 100
          },
          "localInterlock": {
            "totalService": 71.38,
            "failed": 0,
            "blocked": 25.38,
            "prevented": 122.56,
            "knowledge": 17.34,
            "trained": 10.08,
            "peakR": 2.02,
            "endedUnavailable": 8.72,
            "peakInstalled": 10.56,
            "byDesign": [
              0,
              1.72,
              0.69,
              31.32,
              20.78,
              16.87
            ],
            "endingCash": 94.64,
            "saturated": 100
          },
          "coordinated": {
            "totalService": 57.57,
            "failed": 0,
            "blocked": 23.77,
            "prevented": 136.7,
            "knowledge": 17.32,
            "trained": 10.25,
            "peakR": 2.016,
            "endedUnavailable": 1.36,
            "peakInstalled": 10.49,
            "byDesign": [
              0,
              0.57,
              0.14,
              24.91,
              17.1,
              14.85
            ],
            "endingCash": 71.77,
            "saturated": 100
          }
        },
        "club": {
          "original": {
            "totalService": 54.8,
            "failed": 58,
            "blocked": 107.81,
            "prevented": 0,
            "knowledge": 21.8,
            "trained": 10.02,
            "peakR": 1.949,
            "endedUnavailable": 8.39,
            "peakInstalled": 10.7,
            "byDesign": [
              0,
              1.6,
              0.88,
              10.44,
              10.97,
              30.91
            ],
            "endingCash": 58.74,
            "saturated": 100
          },
          "localInterlock": {
            "totalService": 110.48,
            "failed": 0,
            "blocked": 30.81,
            "prevented": 181.41,
            "knowledge": 20.5,
            "trained": 12.51,
            "peakR": 1.944,
            "endedUnavailable": 11.21,
            "peakInstalled": 14.49,
            "byDesign": [
              0,
              1.6,
              0.89,
              33.1,
              27.78,
              47.11
            ],
            "endingCash": 168.11,
            "saturated": 100
          },
          "coordinated": {
            "totalService": 95.49,
            "failed": 0,
            "blocked": 29.27,
            "prevented": 199.82,
            "knowledge": 21.08,
            "trained": 12.95,
            "peakR": 1.947,
            "endedUnavailable": 1.47,
            "peakInstalled": 14.67,
            "byDesign": [
              0,
              0.57,
              0.23,
              26.48,
              22.48,
              45.73
            ],
            "endingCash": 149.94,
            "saturated": 100
          }
        },
        "open": {
          "original": {
            "totalService": 90.1,
            "failed": 65.47,
            "blocked": 142.15,
            "prevented": 0,
            "knowledge": 22.2,
            "trained": 12.44,
            "peakR": 1.904,
            "endedUnavailable": 9.09,
            "peakInstalled": 12.62,
            "byDesign": [
              0,
              1.41,
              0.74,
              10.43,
              10.57,
              66.95
            ],
            "endingCash": 121.84,
            "saturated": 100
          },
          "localInterlock": {
            "totalService": 141.97,
            "failed": 0,
            "blocked": 27.41,
            "prevented": 202.42,
            "knowledge": 22.2,
            "trained": 14.4,
            "peakR": 1.883,
            "endedUnavailable": 11.23,
            "peakInstalled": 15.43,
            "byDesign": [
              0,
              1.41,
              0.74,
              34.05,
              29.31,
              76.46
            ],
            "endingCash": 239.55,
            "saturated": 100
          },
          "coordinated": {
            "totalService": 129.97,
            "failed": 0,
            "blocked": 24.34,
            "prevented": 223.97,
            "knowledge": 22.2,
            "trained": 15.15,
            "peakR": 1.868,
            "endedUnavailable": 1.34,
            "peakInstalled": 15.48,
            "byDesign": [
              0,
              0.48,
              0.2,
              27.83,
              23.76,
              77.7
            ],
            "endingCash": 227.53,
            "saturated": 100
          }
        }
      }
    }
  ],
  "checks": [
    "Both interlocks prevent all modeled paid failures",
    "No-deposition controls match across operating regimes",
    "Original never uses prevention branch"
  ],
  "comparisons": [
    {
      "config": "baseline",
      "regime": "private",
      "difference": -59.74000000000001
    },
    {
      "config": "baseline",
      "regime": "club",
      "difference": -65.90999999999997
    },
    {
      "config": "baseline",
      "regime": "open",
      "difference": -70.29000000000002
    },
    {
      "config": "slow recovery",
      "regime": "private",
      "difference": -18.739999999999995
    },
    {
      "config": "slow recovery",
      "regime": "club",
      "difference": -20.329999999999984
    },
    {
      "config": "slow recovery",
      "regime": "open",
      "difference": -21.099999999999994
    },
    {
      "config": "no resistance deposition",
      "regime": "private",
      "difference": 0
    },
    {
      "config": "no resistance deposition",
      "regime": "club",
      "difference": 0
    },
    {
      "config": "no resistance deposition",
      "regime": "open",
      "difference": 0
    },
    {
      "config": "external industrial use",
      "regime": "private",
      "difference": -78.47999999999999
    },
    {
      "config": "external industrial use",
      "regime": "club",
      "difference": -90.52000000000001
    },
    {
      "config": "external industrial use",
      "regime": "open",
      "difference": -92.63000000000002
    },
    {
      "config": "alternatives share property",
      "regime": "private",
      "difference": -66.13000000000002
    },
    {
      "config": "alternatives share property",
      "regime": "club",
      "difference": -74.40000000000003
    },
    {
      "config": "alternatives share property",
      "regime": "open",
      "difference": -75.62
    },
    {
      "config": "combined stress",
      "regime": "private",
      "difference": -13.809999999999995
    },
    {
      "config": "combined stress",
      "regime": "club",
      "difference": -14.990000000000009
    },
    {
      "config": "combined stress",
      "regime": "open",
      "difference": -12
    }
  ]
}
```
Reproduce: `node design/magic/magical-technological-stewardship-experiment-0.1.cjs`.