# Supernatural equipment proposals

Status: **Proposals 1, 2 and 5 decided 2026-12-05**; Proposals 3 and 4 remain proposals. Written 2026-12-04 (EQT-034). The owner adopted Proposals 1, 2 and 5 as direction (OD-EQ-01 to -03, [owner-decisions.md](../owner-decisions.md#canon)), recorded in `design/cosmology/supernatural-equipment-direction.md`. That direction adds no magical law, energy currency or mechanic, and the device catalog in `magical-instruments-and-manufacturing.md` stays a draft. Nothing here is an approved mechanic or a historical claim. Nothing here enters the historical registry: `registry/` accepts `registryClass: "historical"` records only, and the validator rejects anything else.

This document builds on established and draft cosmology. It does not add magical laws. It connects the mundane equipment researched in this program to the fictional instruments already proposed in:

- `design/cosmology/magical-instruments-and-manufacturing.md` (draft; devices I-001 to I-030),
- `design/cosmology/obsolete-magic-and-technological-competition.md` (draft; technologies O01 to O20),
- `design/cosmology/magic-adoption-and-commercialization.md` (draft),
- `research/economics/supernatural-materials-and-supply-chains.md` (research and draft).

The approved constraints it works within are: fundamental laws are static and conditions change (`immutable-laws.md`); magical effects follow mathematics and repeat under the same relevant conditions (`mathematical-reproducibility.md`); operations need appropriate means and conditions, but carry no mandatory adverse consequence (`magic-operational-requirements.md`); readily available components can be saturated by widespread use (`component-saturation.md`); history stays recognizable, and magic is easier to demonstrate than to industrialize (`magic-adoption-and-commercialization.md`, owner direction).

## Four classes, kept apart

| Class | Where it lives | Example |
|---|---|---|
| Historically documented mundane equipment | `registry/` and workstream dossiers | A portable galvanometer sold by a laboratory supplier |
| Historically plausible fictional equipment | This directory only | An ordinary but fictional maker's surveying compass in an adventure |
| Canonical Aevor supernatural equipment | `design/` once the owner approves it | No device approved yet; the direction in `design/cosmology/supernatural-equipment-direction.md` governs how devices are built |
| Proposed supernatural equipment | This directory and the cosmology drafts | The Overlap Compass (I-001) |

## Proposal 1: supernatural instruments are built on 1927 instruments

The draft catalog already treats calibration, reference standards and maintenance as central (I-010 Calibration Standard; lifecycle in `magical-instruments-and-manufacturing.md`). If supernatural effects are mathematical and reproducible, the people best placed to measure them in 1927 are the ones who already measure things for a living: electrical engineers, surveyors, opticians, photographers and laboratory technicians. The proposal is that each measuring device in the draft catalog has a mundane parent instrument, and inherits that instrument's dependencies:

| Draft device | Proposed mundane parent (see workstream) | Inherited dependencies and limits |
|---|---|---|
| I-001 Overlap Compass | Surveyor's compass, pocket transit (medical-and-scientific, survival-and-expedition) | Local reference, declination-like corrections, a trained reader |
| I-002 Boundary Spectroscope | Laboratory spectroscope (medical-and-scientific) | Institutional optics, known reference spectra |
| I-003 Chronometric Comparator | Railroad-grade watches, laboratory clocks (occupational-equipment, personal-possessions) | Paired clocks, regulation, rating against time signals |
| I-004 Provenance Camera | Plate and press cameras, darkroom (communications) | Sensitized plates, development, a darkroom, interpretation |
| I-005 Presence Galvanometer | Portable and laboratory galvanometers (medical-and-scientific) | Batteries or mains, shielding, a zero reference |
| I-006 Resonance Recorder | Recording instruments, chart recorders, phonograph recording (medical-and-scientific, communications) | Clockwork or electric drive, paper or wax supply |
| I-019 Threshold Bell | Burglar alarm circuits and central-station signalling (security-and-investigation) | Wiring, a monitored station, a defined protected boundary |
| I-020 Isolation Safe | Fire and burglar safes, vaults (security-and-investigation) | Weight, installation, time locks, insurers' standards |
| I-025 Correspondence Terminal | Telegraph and printing-telegraph sets (communications) | Paired endpoints, trained operators, line maintenance |
| I-027 Diagnostic Lens | Clinical and laboratory optics (medical-and-scientific) | Not definitive diagnosis, like any single test |

**Why this fits:** it makes supernatural capability depend on the same institutions, costs and skills as 1927 science, which is the adoption model in `magic-adoption-and-commercialization.md`. It gives ordinary experts such as RC-01 Eleanor Voss (electrical engineer) a role without granting anyone powers.

**Decided 2026-12-05 (OD-EQ-01):** adopted. Supernatural measuring devices are built on, or adapt, ordinary 1927 instruments and inherit their dependencies (`design/cosmology/supernatural-equipment-direction.md` §1). The parent-instrument table above remains a proposal for the draft catalog. No mechanic is proposed.

## Proposal 2: supernatural interference with ordinary equipment is a measurable condition, not a curse

Ordinary equipment can show anomalies near unusual conditions: a compass that disagrees with a survey, a watch that loses time against its pair, a photographic plate fogged without exposure, a radio receiver picking up a signal at the wrong frequency, a galvanometer that will not zero. Under `mathematical-reproducibility.md` these are reproducible responses to conditions, so they can be logged, compared and eventually explained.

- **It fits** `fundamental-epistemic-limits.md` and `obsolescence-and-fallibility.md` in spirit: instruments are fallible, and the anomaly may also be a mundane fault. Every anomaly should have a plausible mundane explanation available too (`historical-worldbuilding-methodology.md`, "Mystery diversity").
- **It uses the historical record:** the workstream dossiers document each device's ordinary failure modes (battery drain, plate fogging, magnetic deviation from steel and electrical wiring, atmospheric radio interference). A GM can then present a supernatural reading that looks like a familiar fault until someone checks.
- **Design direction (proposal):** an instrument reading should give information or reduce uncertainty, in line with the game design workstream options. It should not add a modifier.

**Decided 2026-12-05 (OD-EQ-02):** an instrument anomaly is a common first sign of supernatural conditions, not the mandatory one, and adventures should vary how mysteries begin. Every anomaly keeps a plausible mundane explanation (`design/cosmology/supernatural-equipment-direction.md` §2).

## Proposal 3: obsolete supernatural technologies survive in mundane disguise

`obsolete-magic-and-technological-competition.md` already proposes that conventional technology won most markets (O01–O20). The equipment research gives each competitor a dated 1927 baseline: telegraph and telephone rates, refrigeration and ice delivery, electric and gas lighting, protective clothing, cameras. The proposal: describe each surviving supernatural niche by the conventional product it lost to and the 1927 price that product commands. That price, documented in the registry, is the economic pressure on the niche.

Example (fictional): the residual market for O02 long-burning prepared lamps sits where ordinary lighting fails, and the registry's documented prices for kerosene lanterns, carbide lamps and dry-cell flashlights show how small that market is in 1927.

## Proposal 4: materials come through ordinary supply chains

`supernatural-materials-and-supply-chains.md` proposes reference copper, aligned glass, resonant mica and treated steel. Each has a mundane 1927 trade: copper wire and sheet, optical glass (the wartime optical-glass case study already in that file), mica as an electrical insulator, tool steel. The proposal: supernatural material work happens in ordinary workshops, with ordinary suppliers and invoices, which keeps it investigable through records (`communications`, `security-and-investigation`) and consistent with "no universal secret regulator".

## Proposal 5: component saturation as an equipment lifecycle

`component-saturation.md` (accepted) says widely used components can become ineffective through use. An equipment-side proposal: commercially standardized focuses or reagents, if any are ever sold, face saturation as they sell. Standardization would then be self-limiting, and practitioners would favour unusual, custom or historical objects. This gives a reason, inside the established cosmology, why supernatural equipment does not become a mass-market product line, without adding a rule of universal rarity.

**Decided 2026-12-05 (OD-EQ-03):** saturation applies to manufactured focuses and, for equipment, attaches to a **preparation used for a function**. A standardised, mass-sold preparation loses effectiveness for that function as it spreads; other preparations of the same material, and other functions, stay viable. This narrows the open question in `component-saturation.md` for equipment only (`design/cosmology/supernatural-equipment-direction.md` §3).

## Historically plausible fictional equipment

Adventures may invent ordinary objects that did not exist but could have: a fictional maker's camera, a fictional lodge's regalia, a fictional hotel's switchboard. Rules for such objects:

1. Base them on a registry category, and keep the category's materials, price range and availability.
2. Use the in-world names in `docs/art/in-world-names.md`, or new invented names that do not imitate real ones.
3. Label them fictional wherever they appear. Never add them to the registry.

## Not proposed

- No new magical law, energy currency, universal resistance pool or mandatory consequence.
- No equipment statistics, bonuses or damage values.
- No claim that any real company, institution or person made or used supernatural equipment.
- No use of real cultures' sacred objects as supernatural equipment (ART-ORIG-016).

## Owner decisions (decided 2026-12-05)

1. Do supernatural measuring devices adapt ordinary 1927 instruments (Proposal 1)? **Yes (OD-EQ-01).**
2. Should instrument anomalies be the default way supernatural conditions first appear in investigations (Proposal 2)? **A common first sign, not the mandatory one; every anomaly keeps a mundane explanation (OD-EQ-02).**
3. Does component saturation apply to manufactured focuses (Proposal 5)? **Yes, attached to a preparation used for a function (OD-EQ-03).**

Recorded in [owner-decisions.md](../owner-decisions.md#canon) and `design/cosmology/supernatural-equipment-direction.md`. Proposals 3 and 4 were not escalated and remain proposals.
