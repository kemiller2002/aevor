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
