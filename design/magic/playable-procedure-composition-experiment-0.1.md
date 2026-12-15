# Playable procedure composition and controlled apparatus experiment 0.1
Date: 2026-12-15. Executed deterministic sensitivity study, noncanonical. Builds on playable-procedure-catalogue-gm-0.1.md, magical-operations-and-composition-experiment-0.1.md and magical-systems-engineering-experiment-0.1.md. Earlier studies established typed interfaces and static shared supply; this study tests actual playable catalogue combinations and closed-loop control under changing conditions. No new player skill, spell construction arithmetic, universal resource, or empirical evidence. Historical engineering feasibility not established.

## Prototype apparatus
P10 Persistent Resonance drives P02 Thermal Displacement through a specifically demonstrated fictional adapter; no assumption that all vibrations are equivalent. The P10 driver consumes a limited local replenishing gradient. P02 transfers heat from a protected compartment to a receiving sink, not erases heat. The sink releases heat to the surroundings; load adds heat to the protected compartment. These normalized inventories are separate from the abstract gradient input; no conversion law, real temperature, thermodynamic efficiency, watts, or claim of physical refrigeration feasibility. A working installation requires calibration and compatible inputs; the control is an ordinary hypothetical sensor/switch, not a new spell. P10 demand 2 per supplied interval, capacity 8, initial q8, P02 transfer up to 3 per interval, protected compartment starts at 6 and receiver at 2. Both heat inventories nonnegative; sink accepts at most 12; heat added and removed explicitly. Desired compartment band 4–8, sink warning >8, not real temperature or safety thresholds. Continuous use increases modeled resistance; recovery multiplies by (1-recovery) before activity. P10 interaction deposit .18/(1+r10); P02 .18/(1+r2) even when its intended output fails if compatible drive actually couples. P10 ceases drive above resistance 1, P02 then has no coupling; P02 above resistance 1 couples but does not transfer. Background P02 activity adds .18*background/(1+r2) as actual interaction and may cross-couple; symmetric overlap 0 or .6 is stipulated, not deduced. Finite ordinary heat and gradient ledgers checked separately. No cross-plane universal clock. All policies block an unverified or contradicted adapter before activation; an experiment on an unknown adapter would be a separate declared operation, not simulated. This does not claim unknown means impossible.

## Policies and evaluation
Always on; single threshold (on at measured heat >=6); hysteresis (on at >=7, off at <=4, holds command in between); guarded hysteresis (same controller with independent current sink inhibit at >=7). All explicitly configured to restart when commands and prerequisites allow. On/off command and actual service switching tracked separately. Sensor delay 0 reads current post-load pre-transfer value; 2 reads two earlier sampling instants (initial reading 6). No mechanical switching wear, failure from oscillations or adverse consequences other than modeled heat inventories; switching frequency is an indicator, not proof of damage. Order: add accepted supply, add external heat, reject sink heat, recover resistance, read sensor, command and independent guard, allocate driver, transfer if available, deposit resistance, count output bands. No extra roll for established apparatus operation. All 128 full-factorial environments vary supply 1/3, sink rejection 1/3, heat load 1/2, recovery .05/.2, overlap 0/.6, background 0/.8, sensor delay 0/2, verified adapter. Four policies in independent counterfactual worlds, 60 intervals each. Seven named configurations include unknown and incompatible adapters. Counts are not probabilities, cost estimates or observed behavior. 

## Results
512 grid trajectories + 28 named trajectories, 32400 interval invariant evaluations, all passed. 51 additional authored assertions (14 typed cases, controller cross-case checks, final-state checks); six hand-authored cross-procedure sequences with 15 transitions. No independent oracle or human testing. The conditions and equivalences are selected before evaluation; gate checks establish enforcement, not discovery of compatibility. All ten catalogue procedures appear in typed cases or sequences; no all-pairs compatibility claim. P06 is stipulated compatible with one optical link; P07 and P08 are separate. P04 trace observation does not assert open alignment; P05 relay requires a conscious participant and compatible paired recipient. P03 geometry repair preserves absent material, not pairing; P09 minor repair does not treat other injury; P01 extinguishes only a candle in its established field. Sequence states omit irrelevant fields and assume known fixture facts, competence and ordinary access; S03 and S04 use alignment initially available, S06 unavailable. Removing severance restores light only where other conditions remain; no universal restart. Relaying an impression records knowledge that persists, while the modeled continuing visual feed ends. These are abstract state checks, not full tactical or injury simulations.

```json
{
  "totals": {
    "grid": 128,
    "policies": 4,
    "gridTrajectories": 512,
    "namedTrajectories": 28,
    "intervals": 32400,
    "assertions": 51,
    "sequenceTransitions": 15
  },
  "means": {
    "all": {
      "always": {
        "good": 4.58,
        "hot": 26.17,
        "coldOver": 29.25,
        "sinkHot": 10.94,
        "commandSwitches": 1,
        "serviceSwitches": 25.25,
        "inputSpent": 74,
        "actualThermal": 37,
        "transferred": 60.34,
        "failedThermal": 4.75,
        "resistanceBlocks": 17.63,
        "resourceBlocks": 10.13
      },
      "threshold": {
        "good": 20.46,
        "hot": 26.44,
        "coldOver": 13.1,
        "sinkHot": 10.69,
        "commandSwitches": 14.38,
        "serviceSwitches": 24.66,
        "inputSpent": 56.06,
        "actualThermal": 28.03,
        "transferred": 59.21,
        "failedThermal": 4.83,
        "resistanceBlocks": 14.12,
        "resourceBlocks": 5.02
      },
      "hysteresis": {
        "good": 21.62,
        "hot": 27.23,
        "coldOver": 11.16,
        "sinkHot": 11.42,
        "commandSwitches": 7.98,
        "serviceSwitches": 19.16,
        "inputSpent": 56.09,
        "actualThermal": 28.05,
        "transferred": 58.4,
        "failedThermal": 4.77,
        "resistanceBlocks": 14.26,
        "resourceBlocks": 5.33
      },
      "guarded": {
        "good": 21.25,
        "hot": 27.94,
        "coldOver": 10.81,
        "sinkHot": 4.08,
        "commandSwitches": 7.73,
        "serviceSwitches": 20.43,
        "inputSpent": 48.34,
        "actualThermal": 24.17,
        "transferred": 57.45,
        "failedThermal": 4.74,
        "resistanceBlocks": 12.82,
        "resourceBlocks": 3.29
      }
    },
    "delay0": {
      "always": {
        "good": 4.58,
        "hot": 26.17,
        "coldOver": 29.25,
        "sinkHot": 10.94,
        "commandSwitches": 1,
        "serviceSwitches": 25.25,
        "inputSpent": 74,
        "actualThermal": 37,
        "transferred": 60.34,
        "failedThermal": 4.75,
        "resistanceBlocks": 17.63,
        "resourceBlocks": 10.13
      },
      "threshold": {
        "good": 23.63,
        "hot": 26.13,
        "coldOver": 10.25,
        "sinkHot": 10.66,
        "commandSwitches": 21.63,
        "serviceSwitches": 32.03,
        "inputSpent": 55.72,
        "actualThermal": 27.86,
        "transferred": 59.25,
        "failedThermal": 4.84,
        "resistanceBlocks": 14.13,
        "resourceBlocks": 5.11
      },
      "hysteresis": {
        "good": 23.47,
        "hot": 26.16,
        "coldOver": 10.38,
        "sinkHot": 10.69,
        "commandSwitches": 10.81,
        "serviceSwitches": 21.59,
        "inputSpent": 54.72,
        "actualThermal": 27.36,
        "transferred": 57.94,
        "failedThermal": 4.78,
        "resistanceBlocks": 14.11,
        "resourceBlocks": 5.19
      },
      "guarded": {
        "good": 23.08,
        "hot": 26.8,
        "coldOver": 10.13,
        "sinkHot": 3.66,
        "commandSwitches": 10.31,
        "serviceSwitches": 23.03,
        "inputSpent": 47.72,
        "actualThermal": 23.86,
        "transferred": 57.28,
        "failedThermal": 4.77,
        "resistanceBlocks": 12.72,
        "resourceBlocks": 3.19
      }
    },
    "delay2": {
      "always": {
        "good": 4.58,
        "hot": 26.17,
        "coldOver": 29.25,
        "sinkHot": 10.94,
        "commandSwitches": 1,
        "serviceSwitches": 25.25,
        "inputSpent": 74,
        "actualThermal": 37,
        "transferred": 60.34,
        "failedThermal": 4.75,
        "resistanceBlocks": 17.63,
        "resourceBlocks": 10.13
      },
      "threshold": {
        "good": 17.3,
        "hot": 26.75,
        "coldOver": 15.95,
        "sinkHot": 10.72,
        "commandSwitches": 7.13,
        "serviceSwitches": 17.28,
        "inputSpent": 56.41,
        "actualThermal": 28.2,
        "transferred": 59.17,
        "failedThermal": 4.81,
        "resistanceBlocks": 14.11,
        "resourceBlocks": 4.92
      },
      "hysteresis": {
        "good": 19.77,
        "hot": 28.3,
        "coldOver": 11.94,
        "sinkHot": 12.16,
        "commandSwitches": 5.16,
        "serviceSwitches": 16.73,
        "inputSpent": 57.47,
        "actualThermal": 28.73,
        "transferred": 58.86,
        "failedThermal": 4.75,
        "resistanceBlocks": 14.41,
        "resourceBlocks": 5.47
      },
      "guarded": {
        "good": 19.42,
        "hot": 29.08,
        "coldOver": 11.5,
        "sinkHot": 4.5,
        "commandSwitches": 5.16,
        "serviceSwitches": 17.83,
        "inputSpent": 48.97,
        "actualThermal": 24.48,
        "transferred": 57.61,
        "failedThermal": 4.72,
        "resistanceBlocks": 12.92,
        "resourceBlocks": 3.39
      }
    },
    "independent": {
      "always": {
        "good": 4.84,
        "hot": 25.41,
        "coldOver": 29.75,
        "sinkHot": 11.06,
        "commandSwitches": 1,
        "serviceSwitches": 26.25,
        "inputSpent": 82.5,
        "actualThermal": 41.25,
        "transferred": 61.63,
        "failedThermal": 7.5,
        "resistanceBlocks": 12.75,
        "resourceBlocks": 13.5
      },
      "threshold": {
        "good": 20.8,
        "hot": 25.66,
        "coldOver": 13.55,
        "sinkHot": 10.78,
        "commandSwitches": 14.63,
        "serviceSwitches": 25,
        "inputSpent": 63.06,
        "actualThermal": 31.53,
        "transferred": 60.55,
        "failedThermal": 7.53,
        "resistanceBlocks": 10.83,
        "resourceBlocks": 7.16
      },
      "hysteresis": {
        "good": 21.95,
        "hot": 26.36,
        "coldOver": 11.69,
        "sinkHot": 11.66,
        "commandSwitches": 8.09,
        "serviceSwitches": 19.45,
        "inputSpent": 63.06,
        "actualThermal": 31.53,
        "transferred": 59.89,
        "failedThermal": 7.34,
        "resistanceBlocks": 10.7,
        "resourceBlocks": 7.53
      },
      "guarded": {
        "good": 21.63,
        "hot": 27.13,
        "coldOver": 11.25,
        "sinkHot": 4.19,
        "commandSwitches": 7.84,
        "serviceSwitches": 20.52,
        "inputSpent": 54.5,
        "actualThermal": 27.25,
        "transferred": 58.86,
        "failedThermal": 7.3,
        "resistanceBlocks": 9.98,
        "resourceBlocks": 5.05
      }
    },
    "shared": {
      "always": {
        "good": 4.31,
        "hot": 26.94,
        "coldOver": 28.75,
        "sinkHot": 10.81,
        "commandSwitches": 1,
        "serviceSwitches": 24.25,
        "inputSpent": 65.5,
        "actualThermal": 32.75,
        "transferred": 59.06,
        "failedThermal": 2,
        "resistanceBlocks": 22.5,
        "resourceBlocks": 6.75
      },
      "threshold": {
        "good": 20.13,
        "hot": 27.22,
        "coldOver": 12.66,
        "sinkHot": 10.59,
        "commandSwitches": 14.13,
        "serviceSwitches": 24.31,
        "inputSpent": 49.06,
        "actualThermal": 24.53,
        "transferred": 57.88,
        "failedThermal": 2.13,
        "resistanceBlocks": 17.41,
        "resourceBlocks": 2.88
      },
      "hysteresis": {
        "good": 21.28,
        "hot": 28.09,
        "coldOver": 10.63,
        "sinkHot": 11.19,
        "commandSwitches": 7.88,
        "serviceSwitches": 18.88,
        "inputSpent": 49.13,
        "actualThermal": 24.56,
        "transferred": 56.91,
        "failedThermal": 2.19,
        "resistanceBlocks": 17.81,
        "resourceBlocks": 3.13
      },
      "guarded": {
        "good": 20.88,
        "hot": 28.75,
        "coldOver": 10.38,
        "sinkHot": 3.97,
        "commandSwitches": 7.63,
        "serviceSwitches": 20.34,
        "inputSpent": 42.19,
        "actualThermal": 21.09,
        "transferred": 56.03,
        "failedThermal": 2.19,
        "resistanceBlocks": 15.66,
        "resourceBlocks": 1.53
      }
    },
    "lowSupply": {
      "always": {
        "good": 5,
        "hot": 28.88,
        "coldOver": 26.13,
        "sinkHot": 10.94,
        "commandSwitches": 1,
        "serviceSwitches": 39.25,
        "inputSpent": 59,
        "actualThermal": 29.5,
        "transferred": 58.22,
        "failedThermal": 4.38,
        "resistanceBlocks": 14.63,
        "resourceBlocks": 20.25
      },
      "threshold": {
        "good": 19.06,
        "hot": 28.83,
        "coldOver": 12.11,
        "sinkHot": 10.69,
        "commandSwitches": 13.25,
        "serviceSwitches": 29.53,
        "inputSpent": 51.25,
        "actualThermal": 25.63,
        "transferred": 57.55,
        "failedThermal": 4.53,
        "resistanceBlocks": 12.17,
        "resourceBlocks": 10.03
      },
      "hysteresis": {
        "good": 20.19,
        "hot": 29.78,
        "coldOver": 10.03,
        "sinkHot": 11.42,
        "commandSwitches": 7.25,
        "serviceSwitches": 25,
        "inputSpent": 51.06,
        "actualThermal": 25.53,
        "transferred": 56.72,
        "failedThermal": 4.47,
        "resistanceBlocks": 12.28,
        "resourceBlocks": 10.66
      },
      "guarded": {
        "good": 19.86,
        "hot": 30.45,
        "coldOver": 9.69,
        "sinkHot": 4.08,
        "commandSwitches": 7,
        "serviceSwitches": 22.97,
        "inputSpent": 46.72,
        "actualThermal": 23.36,
        "transferred": 55.83,
        "failedThermal": 4.47,
        "resistanceBlocks": 11.2,
        "resourceBlocks": 6.58
      }
    },
    "ampleSupply": {
      "always": {
        "good": 4.16,
        "hot": 23.47,
        "coldOver": 32.38,
        "sinkHot": 10.94,
        "commandSwitches": 1,
        "serviceSwitches": 11.25,
        "inputSpent": 89,
        "actualThermal": 44.5,
        "transferred": 62.47,
        "failedThermal": 5.13,
        "resistanceBlocks": 20.63,
        "resourceBlocks": 0
      },
      "threshold": {
        "good": 21.86,
        "hot": 24.05,
        "coldOver": 14.09,
        "sinkHot": 10.69,
        "commandSwitches": 15.5,
        "serviceSwitches": 19.78,
        "inputSpent": 60.88,
        "actualThermal": 30.44,
        "transferred": 60.88,
        "failedThermal": 5.13,
        "resistanceBlocks": 16.06,
        "resourceBlocks": 0
      },
      "hysteresis": {
        "good": 23.05,
        "hot": 24.67,
        "coldOver": 12.28,
        "sinkHot": 11.42,
        "commandSwitches": 8.72,
        "serviceSwitches": 13.33,
        "inputSpent": 61.13,
        "actualThermal": 30.56,
        "transferred": 60.08,
        "failedThermal": 5.06,
        "resistanceBlocks": 16.23,
        "resourceBlocks": 0
      },
      "guarded": {
        "good": 22.64,
        "hot": 25.42,
        "coldOver": 11.94,
        "sinkHot": 4.08,
        "commandSwitches": 8.47,
        "serviceSwitches": 17.89,
        "inputSpent": 49.97,
        "actualThermal": 24.98,
        "transferred": 59.06,
        "failedThermal": 5.02,
        "resistanceBlocks": 14.44,
        "resourceBlocks": 0
      }
    },
    "lowSink": {
      "always": {
        "good": 4.16,
        "hot": 30.59,
        "coldOver": 25.25,
        "sinkHot": 21.88,
        "commandSwitches": 1,
        "serviceSwitches": 25.25,
        "inputSpent": 74,
        "actualThermal": 37,
        "transferred": 53.63,
        "failedThermal": 4.75,
        "resistanceBlocks": 17.63,
        "resourceBlocks": 10.13
      },
      "threshold": {
        "good": 17.42,
        "hot": 30.8,
        "coldOver": 11.78,
        "sinkHot": 21.38,
        "commandSwitches": 12.59,
        "serviceSwitches": 23.36,
        "inputSpent": 58.16,
        "actualThermal": 29.08,
        "transferred": 52.77,
        "failedThermal": 4.83,
        "resistanceBlocks": 14.2,
        "resourceBlocks": 5.17
      },
      "hysteresis": {
        "good": 18.95,
        "hot": 31.36,
        "coldOver": 9.69,
        "sinkHot": 22.84,
        "commandSwitches": 7.09,
        "serviceSwitches": 18.56,
        "inputSpent": 58.38,
        "actualThermal": 29.19,
        "transferred": 52.06,
        "failedThermal": 4.77,
        "resistanceBlocks": 14.33,
        "resourceBlocks": 5.41
      },
      "guarded": {
        "good": 18.22,
        "hot": 32.78,
        "coldOver": 9,
        "sinkHot": 8.16,
        "commandSwitches": 6.59,
        "serviceSwitches": 21.09,
        "inputSpent": 42.88,
        "actualThermal": 21.44,
        "transferred": 50.16,
        "failedThermal": 4.72,
        "resistanceBlocks": 11.45,
        "resourceBlocks": 1.33
      }
    },
    "ampleSink": {
      "always": {
        "good": 5,
        "hot": 21.75,
        "coldOver": 33.25,
        "sinkHot": 0,
        "commandSwitches": 1,
        "serviceSwitches": 25.25,
        "inputSpent": 74,
        "actualThermal": 37,
        "transferred": 67.06,
        "failedThermal": 4.75,
        "resistanceBlocks": 17.63,
        "resourceBlocks": 10.13
      },
      "threshold": {
        "good": 23.5,
        "hot": 22.08,
        "coldOver": 14.42,
        "sinkHot": 0,
        "commandSwitches": 16.16,
        "serviceSwitches": 25.95,
        "inputSpent": 53.97,
        "actualThermal": 26.98,
        "transferred": 65.66,
        "failedThermal": 4.83,
        "resistanceBlocks": 14.03,
        "resourceBlocks": 4.86
      },
      "hysteresis": {
        "good": 24.28,
        "hot": 23.09,
        "coldOver": 12.63,
        "sinkHot": 0,
        "commandSwitches": 8.88,
        "serviceSwitches": 19.77,
        "inputSpent": 53.81,
        "actualThermal": 26.91,
        "transferred": 64.73,
        "failedThermal": 4.77,
        "resistanceBlocks": 14.19,
        "resourceBlocks": 5.25
      },
      "guarded": {
        "good": 24.28,
        "hot": 23.09,
        "coldOver": 12.63,
        "sinkHot": 0,
        "commandSwitches": 8.88,
        "serviceSwitches": 19.77,
        "inputSpent": 53.81,
        "actualThermal": 26.91,
        "transferred": 64.73,
        "failedThermal": 4.77,
        "resistanceBlocks": 14.19,
        "resourceBlocks": 5.25
      }
    }
  },
  "sample": [
    {
      "name": "ample supply",
      "policies": {
        "always": {
          "good": 1,
          "hot": 0,
          "coldOver": 59,
          "sinkHot": 0,
          "commandSwitches": 1,
          "serviceSwitches": 1,
          "inputSpent": 120,
          "transferred": 66,
          "failedThermal": 0,
          "resistanceBlocks": 0,
          "resourceBlocks": 0
        },
        "threshold": {
          "good": 40,
          "hot": 0,
          "coldOver": 20,
          "sinkHot": 0,
          "commandSwitches": 41,
          "serviceSwitches": 41,
          "inputSpent": 42,
          "transferred": 63,
          "failedThermal": 0,
          "resistanceBlocks": 0,
          "resourceBlocks": 0
        },
        "hysteresis": {
          "good": 40,
          "hot": 0,
          "coldOver": 20,
          "sinkHot": 0,
          "commandSwitches": 20,
          "serviceSwitches": 20,
          "inputSpent": 40,
          "transferred": 60,
          "failedThermal": 0,
          "resistanceBlocks": 0,
          "resourceBlocks": 0
        },
        "guarded": {
          "good": 40,
          "hot": 0,
          "coldOver": 20,
          "sinkHot": 0,
          "commandSwitches": 20,
          "serviceSwitches": 20,
          "inputSpent": 40,
          "transferred": 60,
          "failedThermal": 0,
          "resistanceBlocks": 0,
          "resourceBlocks": 0
        }
      }
    },
    {
      "name": "delayed measurement",
      "policies": {
        "always": {
          "good": 1,
          "hot": 0,
          "coldOver": 59,
          "sinkHot": 0,
          "commandSwitches": 1,
          "serviceSwitches": 1,
          "inputSpent": 120,
          "transferred": 66,
          "failedThermal": 0,
          "resistanceBlocks": 0,
          "resourceBlocks": 0
        },
        "threshold": {
          "good": 26,
          "hot": 0,
          "coldOver": 34,
          "sinkHot": 0,
          "commandSwitches": 12,
          "serviceSwitches": 12,
          "inputSpent": 46,
          "transferred": 64,
          "failedThermal": 0,
          "resistanceBlocks": 0,
          "resourceBlocks": 0
        },
        "hysteresis": {
          "good": 32,
          "hot": 0,
          "coldOver": 28,
          "sinkHot": 0,
          "commandSwitches": 10,
          "serviceSwitches": 10,
          "inputSpent": 50,
          "transferred": 65,
          "failedThermal": 0,
          "resistanceBlocks": 0,
          "resourceBlocks": 0
        },
        "guarded": {
          "good": 32,
          "hot": 0,
          "coldOver": 28,
          "sinkHot": 0,
          "commandSwitches": 10,
          "serviceSwitches": 10,
          "inputSpent": 50,
          "transferred": 65,
          "failedThermal": 0,
          "resistanceBlocks": 0,
          "resourceBlocks": 0
        }
      }
    },
    {
      "name": "poor sink",
      "policies": {
        "always": {
          "good": 7,
          "hot": 48,
          "coldOver": 5,
          "sinkHot": 57,
          "commandSwitches": 1,
          "serviceSwitches": 1,
          "inputSpent": 120,
          "transferred": 70,
          "failedThermal": 0,
          "resistanceBlocks": 0,
          "resourceBlocks": 0
        },
        "threshold": {
          "good": 10,
          "hot": 48,
          "coldOver": 2,
          "sinkHot": 56,
          "commandSwitches": 5,
          "serviceSwitches": 5,
          "inputSpent": 116,
          "transferred": 70,
          "failedThermal": 0,
          "resistanceBlocks": 0,
          "resourceBlocks": 0
        },
        "hysteresis": {
          "good": 10,
          "hot": 48,
          "coldOver": 2,
          "sinkHot": 56,
          "commandSwitches": 3,
          "serviceSwitches": 3,
          "inputSpent": 116,
          "transferred": 70,
          "failedThermal": 0,
          "resistanceBlocks": 0,
          "resourceBlocks": 0
        },
        "guarded": {
          "good": 7,
          "hot": 52,
          "coldOver": 1,
          "sinkHot": 19,
          "commandSwitches": 1,
          "serviceSwitches": 40,
          "inputSpent": 44,
          "transferred": 66,
          "failedThermal": 0,
          "resistanceBlocks": 0,
          "resourceBlocks": 0
        }
      }
    },
    {
      "name": "limited gradient",
      "policies": {
        "always": {
          "good": 1,
          "hot": 0,
          "coldOver": 59,
          "sinkHot": 0,
          "commandSwitches": 1,
          "serviceSwitches": 54,
          "inputSpent": 66,
          "transferred": 65,
          "failedThermal": 0,
          "resistanceBlocks": 0,
          "resourceBlocks": 27
        },
        "threshold": {
          "good": 40,
          "hot": 0,
          "coldOver": 20,
          "sinkHot": 0,
          "commandSwitches": 41,
          "serviceSwitches": 41,
          "inputSpent": 42,
          "transferred": 63,
          "failedThermal": 0,
          "resistanceBlocks": 0,
          "resourceBlocks": 0
        },
        "hysteresis": {
          "good": 40,
          "hot": 0,
          "coldOver": 20,
          "sinkHot": 0,
          "commandSwitches": 20,
          "serviceSwitches": 20,
          "inputSpent": 40,
          "transferred": 60,
          "failedThermal": 0,
          "resistanceBlocks": 0,
          "resourceBlocks": 0
        },
        "guarded": {
          "good": 40,
          "hot": 0,
          "coldOver": 20,
          "sinkHot": 0,
          "commandSwitches": 20,
          "serviceSwitches": 20,
          "inputSpent": 40,
          "transferred": 60,
          "failedThermal": 0,
          "resistanceBlocks": 0,
          "resourceBlocks": 0
        }
      }
    },
    {
      "name": "slow recovery and shared resistance",
      "policies": {
        "always": {
          "good": 6,
          "hot": 48,
          "coldOver": 6,
          "sinkHot": 0,
          "commandSwitches": 1,
          "serviceSwitches": 2,
          "inputSpent": 24,
          "transferred": 10,
          "failedThermal": 8,
          "resistanceBlocks": 56,
          "resourceBlocks": 0
        },
        "threshold": {
          "good": 9,
          "hot": 49,
          "coldOver": 2,
          "sinkHot": 0,
          "commandSwitches": 7,
          "serviceSwitches": 6,
          "inputSpent": 24,
          "transferred": 9,
          "failedThermal": 9,
          "resistanceBlocks": 52,
          "resourceBlocks": 0
        },
        "hysteresis": {
          "good": 9,
          "hot": 49,
          "coldOver": 2,
          "sinkHot": 0,
          "commandSwitches": 3,
          "serviceSwitches": 4,
          "inputSpent": 24,
          "transferred": 9,
          "failedThermal": 9,
          "resistanceBlocks": 53,
          "resourceBlocks": 0
        },
        "guarded": {
          "good": 9,
          "hot": 49,
          "coldOver": 2,
          "sinkHot": 0,
          "commandSwitches": 3,
          "serviceSwitches": 4,
          "inputSpent": 24,
          "transferred": 9,
          "failedThermal": 9,
          "resistanceBlocks": 53,
          "resourceBlocks": 0
        }
      }
    },
    {
      "name": "unverified coupling",
      "policies": {
        "always": {
          "good": 2,
          "hot": 58,
          "coldOver": 0,
          "sinkHot": 0,
          "commandSwitches": 1,
          "serviceSwitches": 0,
          "inputSpent": 0,
          "transferred": 0,
          "failedThermal": 0,
          "resistanceBlocks": 0,
          "resourceBlocks": 0
        },
        "threshold": {
          "good": 2,
          "hot": 58,
          "coldOver": 0,
          "sinkHot": 0,
          "commandSwitches": 1,
          "serviceSwitches": 0,
          "inputSpent": 0,
          "transferred": 0,
          "failedThermal": 0,
          "resistanceBlocks": 0,
          "resourceBlocks": 0
        },
        "hysteresis": {
          "good": 2,
          "hot": 58,
          "coldOver": 0,
          "sinkHot": 0,
          "commandSwitches": 1,
          "serviceSwitches": 0,
          "inputSpent": 0,
          "transferred": 0,
          "failedThermal": 0,
          "resistanceBlocks": 0,
          "resourceBlocks": 0
        },
        "guarded": {
          "good": 2,
          "hot": 58,
          "coldOver": 0,
          "sinkHot": 0,
          "commandSwitches": 1,
          "serviceSwitches": 0,
          "inputSpent": 0,
          "transferred": 0,
          "failedThermal": 0,
          "resistanceBlocks": 0,
          "resourceBlocks": 0
        }
      }
    },
    {
      "name": "incompatible coupling",
      "policies": {
        "always": {
          "good": 2,
          "hot": 58,
          "coldOver": 0,
          "sinkHot": 0,
          "commandSwitches": 1,
          "serviceSwitches": 0,
          "inputSpent": 0,
          "transferred": 0,
          "failedThermal": 0,
          "resistanceBlocks": 0,
          "resourceBlocks": 0
        },
        "threshold": {
          "good": 2,
          "hot": 58,
          "coldOver": 0,
          "sinkHot": 0,
          "commandSwitches": 1,
          "serviceSwitches": 0,
          "inputSpent": 0,
          "transferred": 0,
          "failedThermal": 0,
          "resistanceBlocks": 0,
          "resourceBlocks": 0
        },
        "hysteresis": {
          "good": 2,
          "hot": 58,
          "coldOver": 0,
          "sinkHot": 0,
          "commandSwitches": 1,
          "serviceSwitches": 0,
          "inputSpent": 0,
          "transferred": 0,
          "failedThermal": 0,
          "resistanceBlocks": 0,
          "resourceBlocks": 0
        },
        "guarded": {
          "good": 2,
          "hot": 58,
          "coldOver": 0,
          "sinkHot": 0,
          "commandSwitches": 1,
          "serviceSwitches": 0,
          "inputSpent": 0,
          "transferred": 0,
          "failedThermal": 0,
          "resistanceBlocks": 0,
          "resourceBlocks": 0
        }
      }
    }
  ],
  "interfaceCases": [
    {
      "id": "I01",
      "output": "P10 vibration",
      "input": "P02 drive",
      "compat": "verified",
      "expected": "works",
      "reason": "Local calibrated adapter explicitly stipulated."
    },
    {
      "id": "I02",
      "output": "P10 vibration",
      "input": "P07 precise tone",
      "compat": "unknown",
      "expected": "precommit",
      "reason": "Frequency alone does not establish full expression equivalence."
    },
    {
      "id": "I03",
      "output": "P07 optical output",
      "input": "P08 material traversal",
      "compat": "incompatible",
      "expected": "blocked",
      "reason": "Light is not a traversable matter interface in selected fixtures."
    },
    {
      "id": "I04",
      "output": "P04 trace cue",
      "input": "P08 current alignment requirement",
      "compat": "incompatible",
      "expected": "blocked",
      "reason": "Historical disturbance is not present access."
    },
    {
      "id": "I05",
      "output": "P07 visual scene via conscious viewer",
      "input": "P05 selected visual impression",
      "compat": "verified",
      "expected": "works",
      "reason": "Specific viewer and cooperative paired recipient; not raw optical signal feeding consciousness."
    },
    {
      "id": "I06",
      "output": "P07 raw optical signal",
      "input": "P05 conscious source",
      "compat": "incompatible",
      "expected": "blocked",
      "reason": "Raw optical output does not replace conscious source."
    },
    {
      "id": "I07",
      "output": "P03 repaired geometry",
      "input": "P08 historically compatible pair",
      "compat": "incompatible",
      "expected": "blocked",
      "reason": "Shape repair does not create pairing."
    },
    {
      "id": "I08",
      "output": "P03 repaired frame",
      "input": "P08 frame condition",
      "compat": "unknown",
      "expected": "precommit",
      "reason": "Test dimensional and functional compatibility; repair alone not certification."
    },
    {
      "id": "I09",
      "output": "P02 receiver warmth",
      "input": "P09 adequate biological inputs",
      "compat": "incompatible",
      "expected": "blocked",
      "reason": "Heat alone does not supply living tissue or biological inputs."
    },
    {
      "id": "I10",
      "output": "P01 extinguished candle",
      "input": "P02 temperature transfer",
      "compat": "incompatible",
      "expected": "blocked",
      "reason": "Extinguishing does not implement heat transfer."
    },
    {
      "id": "I11",
      "output": "P06 arrangement on P07 light link",
      "input": "P07 interruption",
      "compat": "verified",
      "expected": "works",
      "reason": "Specific compatible severance separately demonstrated in this hypothetical station."
    },
    {
      "id": "I12",
      "output": "P06 arrangement on P07 light link",
      "input": "P08 separate passage",
      "compat": "incompatible",
      "expected": "blocked",
      "reason": "No demonstrated causal dependence on selected link."
    },
    {
      "id": "I13",
      "output": "P10 vibration",
      "input": "P03 matching frame history",
      "compat": "incompatible",
      "expected": "blocked",
      "reason": "Vibration does not supply historical relationship."
    },
    {
      "id": "I14",
      "output": "P02 transferred heat",
      "input": "P10 usable gradient",
      "compat": "unknown",
      "expected": "precommit",
      "reason": "A possible heat-derived source requires actual conversion and measured demand; no self-powering conclusion."
    }
  ],
  "sequenceResults": [
    {
      "id": "S01",
      "trace": [
        {
          "action": "relay",
          "state": {
            "light": true,
            "passage": true,
            "impression": true,
            "knowledge": true,
            "severed": false
          }
        },
        {
          "action": "severLight",
          "state": {
            "light": false,
            "passage": true,
            "impression": false,
            "knowledge": true,
            "severed": true
          }
        },
        {
          "action": "removeSeverance",
          "state": {
            "light": true,
            "passage": true,
            "impression": false,
            "knowledge": true,
            "severed": false
          }
        }
      ],
      "final": {
        "light": true,
        "passage": true,
        "impression": false,
        "knowledge": true,
        "severed": false
      }
    },
    {
      "id": "S02",
      "trace": [
        {
          "action": "relay",
          "state": {
            "light": true,
            "passage": false,
            "impression": true,
            "knowledge": true,
            "severed": false
          }
        },
        {
          "action": "severLight",
          "state": {
            "light": false,
            "passage": false,
            "impression": false,
            "knowledge": true,
            "severed": true
          }
        }
      ],
      "final": {
        "light": false,
        "passage": false,
        "impression": false,
        "knowledge": true,
        "severed": true
      }
    },
    {
      "id": "S03",
      "trace": [
        {
          "action": "repairFrame",
          "state": {
            "pair": false,
            "frameDamaged": false,
            "missingMass": true,
            "passage": false
          }
        },
        {
          "action": "open",
          "state": {
            "pair": false,
            "frameDamaged": false,
            "missingMass": true,
            "passage": false
          }
        }
      ],
      "final": {
        "pair": false,
        "frameDamaged": false,
        "missingMass": true,
        "passage": false
      }
    },
    {
      "id": "S04",
      "trace": [
        {
          "action": "open",
          "state": {
            "pair": true,
            "frameDamaged": false,
            "missingMass": false,
            "passage": true,
            "crossed": false
          }
        },
        {
          "action": "cross",
          "state": {
            "pair": true,
            "frameDamaged": false,
            "missingMass": false,
            "passage": true,
            "crossed": true
          }
        },
        {
          "action": "loseAlignment",
          "state": {
            "pair": true,
            "frameDamaged": false,
            "missingMass": false,
            "passage": false,
            "crossed": true,
            "alignment": false
          }
        }
      ],
      "final": {
        "pair": true,
        "frameDamaged": false,
        "missingMass": false,
        "passage": false,
        "crossed": true,
        "alignment": false
      }
    },
    {
      "id": "S05",
      "trace": [
        {
          "action": "flame",
          "state": {
            "candle": false,
            "heat": 5,
            "minorWound": true,
            "seriousInjury": true,
            "support": true
          }
        },
        {
          "action": "renew",
          "state": {
            "candle": false,
            "heat": 5,
            "minorWound": false,
            "seriousInjury": true,
            "support": true
          }
        },
        {
          "action": "stopRenewal",
          "state": {
            "candle": false,
            "heat": 5,
            "minorWound": false,
            "seriousInjury": true,
            "support": false
          }
        }
      ],
      "final": {
        "candle": false,
        "heat": 5,
        "minorWound": false,
        "seriousInjury": true,
        "support": false
      }
    },
    {
      "id": "S06",
      "trace": [
        {
          "action": "inspect",
          "state": {
            "trace": true,
            "alignment": false,
            "traceCue": true,
            "passage": false,
            "pair": true,
            "frameDamaged": false
          }
        },
        {
          "action": "open",
          "state": {
            "trace": true,
            "alignment": false,
            "traceCue": true,
            "passage": false,
            "pair": true,
            "frameDamaged": false
          }
        }
      ],
      "final": {
        "trace": true,
        "alignment": false,
        "traceCue": true,
        "passage": false,
        "pair": true,
        "frameDamaged": false
      }
    }
  ],
  "tests": [
    "unverified coupling always no drive or heat transfer",
    "unverified coupling threshold no drive or heat transfer",
    "unverified coupling hysteresis no drive or heat transfer",
    "unverified coupling guarded no drive or heat transfer",
    "incompatible coupling always no drive or heat transfer",
    "incompatible coupling threshold no drive or heat transfer",
    "incompatible coupling hysteresis no drive or heat transfer",
    "incompatible coupling guarded no drive or heat transfer",
    "ample always-on overcools more than threshold",
    "ample hysteresis has fewer command changes than threshold",
    "guarded low sink has fewer excessive sink intervals than hysteresis",
    "limited gradient causes resource blocking with always-on control",
    "slow recovery and shared load causes resistance blocking",
    "every interval counted once across temperature bands",
    "I01 typed interface outcome",
    "I02 typed interface outcome",
    "I03 typed interface outcome",
    "I04 typed interface outcome",
    "I05 typed interface outcome",
    "I06 typed interface outcome",
    "I07 typed interface outcome",
    "I08 typed interface outcome",
    "I09 typed interface outcome",
    "I10 typed interface outcome",
    "I11 typed interface outcome",
    "I12 typed interface outcome",
    "I13 typed interface outcome",
    "I14 typed interface outcome",
    "S01 light",
    "S01 passage",
    "S01 impression",
    "S01 knowledge",
    "S01 severed",
    "S02 light",
    "S02 passage",
    "S02 impression",
    "S02 knowledge",
    "S02 severed",
    "S03 pair",
    "S03 frameDamaged",
    "S03 missingMass",
    "S03 passage",
    "S04 passage",
    "S04 crossed",
    "S05 candle",
    "S05 heat",
    "S05 minorWound",
    "S05 seriousInjury",
    "S05 support",
    "S06 traceCue",
    "S06 passage"
  ]
}
```

## Reproduce
Run `node design/magic/playable-procedure-composition-experiment-0.1.cjs` from repository root. No dependencies. The harness emits all configurations, named traces and assertions. JavaScript is analytical only; F# production direction unchanged.

## Table use
A simple apparatus requires only an interface record: output, input, tested scope, source/support, dependent state, observed cue, known shutdown. Record a shared condition once; use causal dependency chains only when something changes. A regulator is an engineered combination of sensor, decision and actuator, not an automatic magic property. Test a component separately, validate an adapter, commission under representative load, and test interruption and recovery. No need to roll for every running interval. Use normal action resolution for genuine uncertainty in character actions. New applications are legitimate when conditions actually work; do not insert arbitrary limits to prevent player invention.

## Adventure applications (proposed, not canonical)
A cold storage instrument can preserve a collection while its gradient and receiving sink allow; a detector and voluntary sensory relay let an investigator consult a distant colleague about a visual observation without granting transport. A selective interruption can isolate an unwanted signal without disabling every operation. A repair station may restore a bent frame but needs independent evidence that it still satisfies the next procedure. A heat-to-gradient conversion remains a research question, not a closed loop or free source. Players may combine mundane methods with magical ones, seek new sources, reduce shared exposure, redesign couplings or accept a deliberate tradeoff. A working prototype does not establish repeatable manufacture, economics or safe public adoption.

## Next
Use the catalogue and these compositions in actual playtests; evaluate player-proposed inventions with precommitted hidden mechanisms and no extra spell-building subsystem. Compare independent-source redundancy, shared dependencies, source depletion and finite budgets where relevant. Prioritize human playability and starting-access fairness before expanding the catalogue. No canon or final numerical mechanics adopted.

## Follow-up: guard overshoot and bounded operation
The first guarded controller checked the sink before transfer and inhibited only at >=7. That did not enforce an end-of-interval limit of 8: a permitted transfer of up to 3 could overshoot. The ample-supply baseline also spent 20/60 intervals below the desired compartment band even with hysteresis. Tested two revised controller designs using the original recurrence, same 128 environments, plus four named cases. StrictSink retains the original hysteresis command but inhibits when current sink + maximum possible transfer (3) exceeds 8. Bounded additionally inhibits when current compartment - maximum transfer falls below 4. Both require independent reliable current readings for their safety switches and a known maximum transfer; ordinary command sensor may remain delayed. Inhibitions are conservative even when actual transfer would have been smaller. No variable output actuator, extra gradient cost or interlock failure modeled. Re-ran original guarded control alongside both new policies. 384 grid trajectories and 12 named trajectories, 23760 interval invariant evaluations and 5 additional assertions passed. These are sampled end-of-interval bounds under stipulated exact state and fixed maximum transfer; not proof of real physical safety, transient limits or indefinitely reliable cooling. Preventing overcooling and receiver overheating is different from ensuring the protected compartment stays cool enough: the interlock can deliberately sacrifice service. It cannot replace adequate supply, sink capacity or a working magical property. Unknown conversion remains unknown. Original results above remain unchanged; this is a controller refinement, not a changed cosmological law.

```json
{
  "stats": {
    "guarded": {
      "mean": {
        "good": 21.25,
        "hot": 27.94,
        "coldOver": 10.81,
        "sinkHot": 4.08,
        "inputSpent": 48.34,
        "serviceSwitches": 20.43
      },
      "fullBand": 0,
      "sinkOvershootCases": 44,
      "coldOvershootCases": 108
    },
    "strictSink": {
      "mean": {
        "good": 21.06,
        "hot": 28.16,
        "coldOver": 10.78,
        "sinkHot": 0,
        "inputSpent": 48.2,
        "serviceSwitches": 21.3
      },
      "fullBand": 0,
      "sinkOvershootCases": 0,
      "coldOvershootCases": 108
    },
    "bounded": {
      "mean": {
        "good": 32.01,
        "hot": 27.99,
        "coldOver": 0,
        "sinkHot": 0,
        "inputSpent": 47.36,
        "serviceSwitches": 31.8
      },
      "fullBand": 52,
      "sinkOvershootCases": 0,
      "coldOvershootCases": 0
    }
  },
  "named": [
    {
      "name": "ample",
      "policies": {
        "guarded": {
          "good": 40,
          "hot": 0,
          "coldOver": 20,
          "sinkHot": 0,
          "inputSpent": 40
        },
        "strictSink": {
          "good": 40,
          "hot": 0,
          "coldOver": 20,
          "sinkHot": 0,
          "inputSpent": 40
        },
        "bounded": {
          "good": 60,
          "hot": 0,
          "coldOver": 0,
          "sinkHot": 0,
          "inputSpent": 40
        }
      }
    },
    {
      "name": "delayed",
      "policies": {
        "guarded": {
          "good": 32,
          "hot": 0,
          "coldOver": 28,
          "sinkHot": 0,
          "inputSpent": 50
        },
        "strictSink": {
          "good": 32,
          "hot": 0,
          "coldOver": 28,
          "sinkHot": 0,
          "inputSpent": 50
        },
        "bounded": {
          "good": 60,
          "hot": 0,
          "coldOver": 0,
          "sinkHot": 0,
          "inputSpent": 40
        }
      }
    },
    {
      "name": "poor sink",
      "policies": {
        "guarded": {
          "good": 7,
          "hot": 52,
          "coldOver": 1,
          "sinkHot": 19,
          "inputSpent": 44
        },
        "strictSink": {
          "good": 6,
          "hot": 53,
          "coldOver": 1,
          "sinkHot": 0,
          "inputSpent": 44
        },
        "bounded": {
          "good": 7,
          "hot": 53,
          "coldOver": 0,
          "sinkHot": 0,
          "inputSpent": 44
        }
      }
    },
    {
      "name": "shared resistance",
      "policies": {
        "guarded": {
          "good": 9,
          "hot": 49,
          "coldOver": 2,
          "sinkHot": 0,
          "inputSpent": 24
        },
        "strictSink": {
          "good": 9,
          "hot": 49,
          "coldOver": 2,
          "sinkHot": 0,
          "inputSpent": 24
        },
        "bounded": {
          "good": 11,
          "hot": 49,
          "coldOver": 0,
          "sinkHot": 0,
          "inputSpent": 24
        }
      }
    }
  ],
  "assertions": [
    [
      "Strict sink guard prevents sink overshoot throughout the grid",
      true
    ],
    [
      "Bounded control prevents excessive cooling throughout the grid",
      true
    ],
    [
      "Bounded control also prevents sink overshoot",
      true
    ],
    [
      "Bounded control still cannot always maintain desired compartment conditions",
      true
    ],
    [
      "Ample bounded control stays in band",
      true
    ]
  ]
}
```

Reproduce: `node design/magic/playable-procedure-composition-interlock-experiment-0.1.cjs` (all grid results and representative full traces emitted).