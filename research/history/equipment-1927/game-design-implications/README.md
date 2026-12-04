# Game design implications report: equipment, 1927

Task EQT-033 (game systems analyst), 2026-12-04. Batch EQB-004 (synthesis).

**Status: proposals only. Nothing in this report is approved.** It sets no mechanics, statistics, modifiers, prices for play or balance numbers, and it changes no canon. Where a workstream proposal conflicts with an approved design decision, this report says so and sides with the approved decision. Decisions that would change mechanics or canon are listed for the owner in [section 8](#8-decisions-for-the-owner).

This report synthesizes the thirteen workstream proposal files in this directory. The research plan lists fourteen workstream roles; historical prices and acquisition (`../historical-prices/`, `../acquisition/`, `../historical-economics.md`) has no proposal file of its own, so its evidence enters here through the workstreams that cite it (the labor-time comparison of prices against wages).

| File | Workstream | Record prefix |
|---|---|---|
| [clothing.md](clothing.md) | Clothing and personal appearance | EQ-CLO |
| [communications.md](communications.md) | Communications, photography and information | EQ-COM |
| [domestic-and-institutional.md](domestic-and-institutional.md) | Domestic, commercial and institutional equipment | EQ-DOM |
| [edged-weapons.md](edged-weapons.md) | Edged weapons and melee equipment | EQ-EDG |
| [firearms.md](firearms.md) | Firearms | EQ-ARM |
| [medical-and-scientific.md](medical-and-scientific.md) | Medical and scientific equipment | EQ-MED |
| [occult-and-ceremonial.md](occult-and-ceremonial.md) | Occult, religious and ceremonial objects | EQ-CER |
| [occupational-equipment.md](occupational-equipment.md) | Occupational equipment | EQ-OCC |
| [personal-possessions.md](personal-possessions.md) | Everyday personal possessions | EQ-PER |
| [protective-equipment.md](protective-equipment.md) | Protective equipment | EQ-PRO |
| [security-and-investigation.md](security-and-investigation.md) | Security, investigation and underworld material culture | EQ-SEC |
| [survival-and-expedition.md](survival-and-expedition.md) | Survival and expedition equipment | EQ-EXP |
| [transportation.md](transportation.md) | Transportation and travel | EQ-TRN |

Record IDs refer to `../registry/records/<workstream>.json`. Supernatural equipment is kept separate in [`../supernatural-proposals/`](../supernatural-proposals/README.md) and is not synthesized here.

## How to read this report

The design documents do not all carry the same authority. This report weighs proposals against them in this order:

1. **Approved directions.** `design/foundational-design-principle.md` (owner-approved 2026-11-30), `design/character-development-and-mechanical-simplicity.md`, `design/declarative-roleplaying.md`, `design/injury-recovery-simplicity.md`, `design/mechanics/resolve-and-d20.md` (approved direction; its numbers are a prototype), `design/skill-competence-and-attribute-requirements.md`, `design/development-opportunities.md`, `design/competency-catalog-and-development-depth.md` and `design/medicine-recovery-and-magical-consequences.md` (approved direction).
2. **The frozen test baseline.** `design/playtest/aevor-0.1.md`. It is experimental, not final, but it must not be silently changed during comparative tests.
3. **Drafts and exploratory proposals.** `design/meaningful-uncertainty-and-dramatic-resolution.md` (draft), `design/reusable-engine-and-life-history.md` (proposed), `design/cards/architecture-research-001.md` (reversible proposal), `design/mechanics/knowledge-reputation-networks.md` (exploratory).
4. **This report**, then the workstream files.

Two further points of reading:

- **Dice.** The approved d20 direction and the frozen 2d6 baseline differ, and both leave the formula open. Every workstream proposal is dice-agnostic. Nothing here assumes either.
- **Campaign-first play.** The owner stated on 2026-12-03 that Aevor is designed for long-running campaigns, not occasional one-shots (owner direction, not yet recorded in `design/`; cited by several workstreams). The design documents imply it (life history, section-boundary advancement, persistent burdens) without stating it. Owner decision OD-EQ-19 asks for it to be recorded in a `design/` document. Until then this report treats it as a design premise, not as an approved rule.

## 1. Main findings

1. **Equipment in 1927 was mostly circumstance, access and record, not inventory.** Every workstream reached this independently. Telephones came with the line, breathing apparatus belonged to rescue stations, X-rays to hospitals, fingerprint files to bureaus, and cars to finance companies until paid off. The proposals represent most equipment as a fact about the scene, the character's standing or the character's relationships, and very little of it as a list of carried items.
2. **The decisive question about an object is usually "may I, and who will know?", not "how well does it work?".** Law, institutions and social reading decide more outcomes in the evidence than performance does. This fits a game whose complexity belongs "in the world, circumstances and consequences" (meaningful-uncertainty draft) rather than in equipment arithmetic.
3. **Competence includes ordinary kit.** A competent tradesman has tools, a physician a bag, a woodsman dry matches. The proposals agree with declarative roleplaying that routine kit and precautions are implied, and that their *absence* (a search, a jail cell, a novice, an emergency) is what creates play.
4. **Paper trails are the richest campaign material in the evidence.** Gun registers, telegram copies, carbons, prescription stubs, baggage checks, licence plates and C.O.D. tags persist. In a long campaign they resurface. Nothing needs to be counted to use them.
5. **Most equipment should have no explicit mechanical representation.** Every workstream lists a substantial "no representation" class: grooming kit, tobacco, cots, work gloves, heirlooms on the wall, office machines.
6. **Partial, failing and fraudulent equipment is a period truth and a good source of drama.** Army gas masks that do not stop carbon monoxide, silk vests that stop only slow bullets, violet-ray "cures", the commercial occult market. The proposals keep these as knowable limits and narrative opportunities, never as bonuses.
7. **No workstream proposes a numerical modifier.** The alternatives they propose ([section 6](#6-alternatives-to-numerical-modifiers)) all fit primitives the design already has: feasibility, circumstances, conditions, information and consequences.
8. **The main tensions are about representation, not history.** How money is shown, whether depletion uses "narrative clocks", where assumed kit ends and the Prepared Focus card begins, whether weapon and armour classes carry any effect, and whether real names may appear in play text ([section 7](#7-conflicts-and-tensions)).

## 2. The established principles, and what the workstreams propose under each

| Principle | Where it is established | What the workstreams converge on |
|---|---|---|
| **Ordinary human competence** | Declarative roleplaying ("ordinary professional precautions and recognizable opportunities are inherent in competence"); character development ("ordinary humans remain competitive") | Ordinary kit is implied by occupation and background ([edged-weapons.md](edged-weapons.md) §1, [medical-and-scientific.md](medical-and-scientific.md) proposal 1, [survival-and-expedition.md](survival-and-expedition.md) principle 3, [transportation.md](transportation.md) motorist equipment). Instruments give reliable information to a trained character with no roll ([medical-and-scientific.md](medical-and-scientific.md) proposal 2). Possession is not expertise ([occupational-equipment.md](occupational-equipment.md) §1). |
| **Fast resolution** | Foundational principle; d20 direction (one primary resolution sequence); 0.1 timing targets | No item-by-item lookup. One-line descriptions: clothing ([clothing.md](clothing.md) overall proposal), a location "services line" ([domestic-and-institutional.md](domestic-and-institutional.md) §1), the physician's bag "as one thing", the expedition "outfit". No new rolls for routine equipment use. |
| **Dangerous combat** | Medicine and recovery ("combat is dangerous, defeat consequential"); injury baseline; 0.1 (firearm success typically serious injury) | No armour as damage reduction ([protective-equipment.md](protective-equipment.md) cautions); no lethality tiers ([firearms.md](firearms.md) cautions). Escalation (a Thompson, a shortened shotgun) changes who responds, not how much damage is done. |
| **Horizontal advancement** | d20 direction ("favor horizontal development, knowledge, preparation and multiple victory paths"); development opportunities | Advancement through equipment means access, credentials, contacts and knowledge, not better gear: a radio licence, a union card, a lodge pin, a museum curator who answers letters ([communications.md](communications.md), [occupational-equipment.md](occupational-equipment.md), [occult-and-ceremonial.md](occult-and-ceremonial.md) §2). |
| **Meaningful narrative choices** | Declarative roleplaying (communicate trade-offs before commitment); meaningful uncertainty | Channel choice as a declared strategy with known trade-offs (telephone against telegram against letter, [communications.md](communications.md) principle 3); cash against check ([personal-possessions.md](personal-possessions.md) §1); carrying a handgun or not ([firearms.md](firearms.md) principle 1); bringing an investigator's kit into a believer's circle ([occult-and-ceremonial.md](occult-and-ceremonial.md) §2). |
| **Environmental challenges** | Character development (conditions for temporary effects); 0.1 conditions | Weather and darkness as circumstances and conditions: cold and soaked ([clothing.md](clothing.md) proposal 3), stove-heated flats and cut-off meters ([domestic-and-institutional.md](domestic-and-institutional.md) §2), oxygen-poor mines ([protective-equipment.md](protective-equipment.md)), deep snow without snowshoes ([survival-and-expedition.md](survival-and-expedition.md) principle 2). |
| **Player agency** | Declarative roleplaying (players keep strategic, moral and resource choices); Resolve and cards as exceptional agency | Equipment never replaces a declaration; it sets what is feasible and what follows. The proposals warn against turning period limits on women, immigrants, Black Chicagoans or disabled people into character penalties ([firearms.md](firearms.md) cautions, [occupational-equipment.md](occupational-equipment.md) §3, [personal-possessions.md](personal-possessions.md) proposal 3, [medical-and-scientific.md](medical-and-scientific.md) proposal 7). |
| **Historically grounded limits** | Character development ("actual capabilities, knowledge, equipment and conditions may constrain actions"); skill competence ("knowledge, equipment and circumstances also determine feasibility") | No portable two-way radio in 1927 ([communications.md](communications.md) principle 4, EQ-COM-0034); no 911 and no fire department ambulances until 1928 ([medical-and-scientific.md](medical-and-scientific.md)); no state driver's licence (EQ-TRN-0051; Chicago licensing of private drivers unresolved, EQ-COM-0072); fingerprint answers by mail ([security-and-investigation.md](security-and-investigation.md) proposal 2). These are feasibility facts, not penalties. |
| **No bookkeeping** | Character development (no modifier stacking, cooldown counters or proliferating resource pools); magic operational requirements (no inventory accounting for incidental requirements); 0.1 (no HP, no stacking penalties) | No encumbrance, no ammunition counts, no fare tracking, no consumable tallies ([personal-possessions.md](personal-possessions.md) §1, [firearms.md](firearms.md) resource constraints, [transportation.md](transportation.md) §1). Money only for purchases that matter. |
| **Campaign-first play** | Owner direction 2026-12-03 (to be recorded in `design/`, OD-EQ-19); implied by life history and section-boundary advancement | Possessions, cars, tools, scrapbooks and paper trails accumulate history across sessions ([personal-possessions.md](personal-possessions.md) campaign note, [transportation.md](transportation.md) §6, [occult-and-ceremonial.md](occult-and-ceremonial.md) proposal 3.3, [security-and-investigation.md](security-and-investigation.md) proposal 1, [occupational-equipment.md](occupational-equipment.md) §3, [domestic-and-institutional.md](domestic-and-institutional.md) §5). |

## 3. Recurring patterns across workstreams

### 3.1 Institutional access: much equipment is a service or a relationship

Most consequential 1927 equipment was reached through an institution and the people who staffed it.

- **Communications.** City telephones came with the line (EQ-COM-0001, -0002); telegrams were bought at a counter (EQ-COM-0016); copying a document needed a Photostat department (EQ-COM-0042); film went to a photofinisher (EQ-COM-0058) ([communications.md](communications.md) principle 1).
- **Medicine and science.** "Beyond the bag means going somewhere": X-ray and ECG (EQ-MED-0010, -0011), laboratories (EQ-MED-0037 to -0041), ambulances reached by telephone (EQ-MED-0025) ([medical-and-scientific.md](medical-and-scientific.md) proposal 3).
- **Protection.** Breathing apparatus belonged to rescue stations and fire squads (EQ-PRO-0020 to -0022): "I put on a gas mask and go in" usually means "I get the station to lend one, and someone who knows it" ([protective-equipment.md](protective-equipment.md) principle 1).
- **Security.** The identification bureau, the coroner's chemist, the federal laboratory, alarm companies and insurers ([security-and-investigation.md](security-and-investigation.md) proposal 3, 7).
- **Domestic and civic.** Library catalogues, museum study rooms, hospital wards and hotel floors (EQ-DOM-0035, -0036, -0041 to -0043): "the access itself is the challenge" ([domestic-and-institutional.md](domestic-and-institutional.md) §3).
- **Ceremony and sport.** Fraternal swords and fencing foils exist inside lodges and clubs (EQ-EDG-0027 to -0029, -0031) ([edged-weapons.md](edged-weapons.md) §5); regalia stays in the lodge room (EQ-CER-0018 to -0021).
- **Expeditions.** Patrons (museums, newspapers) supply the outfit and expect something back ([survival-and-expedition.md](survival-and-expedition.md) campaign proposal 3).

The common proposal is to represent such equipment as **access through connections and institutions**, which costs favours, can cool, and brings in people with their own interests. This matches the approved character-development distinction of "connections (relationships/resources)" and the candidate institutional ledger entries in `design/cards/artifact-collective-history-catalog-001.md` (H007 The Reading Room Key, H011 The Dispatch Desk, H012 A Professional Standing), which are themselves unapproved.

### 3.2 Paper trails: lawful life leaves records

Almost every workstream found that 1927 transactions left durable records:

- dealers' registers, daily police sales reports and purchase permits for handguns ([firearms.md](firearms.md) principle 5);
- telegram copies, carbons, directory entries, operators' memories, plates and amateur logs (EQ-COM-0016 to -0019, -0028, -0032, -0039) ([communications.md](communications.md) principle 6);
- prescription stubs, permit records, watchclock dials, fingerprint cards, pawn books and insurers' inspections ([security-and-investigation.md](security-and-investigation.md) proposal 1);
- registration and plates (EQ-TRN-0050), for-hire licences (EQ-TRN-0052), tickets, baggage checks (EQ-TRN-0038), manifests and passports (EQ-TRN-0049) ([transportation.md](transportation.md) §3);
- report blanks, time cards, watch certificates and conductor's punches (EQ-OCC-0006, -0025, -0031, -0033) ([occupational-equipment.md](occupational-equipment.md) §2);
- checks against cash (EQ-PER-0009), gold-stamped wallets and engraved watches ([personal-possessions.md](personal-possessions.md) §1);
- C.O.D. records, horoscopes needing exact birth data, classified advertisements (EQ-CER-0016, -0017, -0031 to -0033, -0037) ([occult-and-ceremonial.md](occult-and-ceremonial.md) §2).

The shared proposal: records **give information** to investigators and **create narrative opportunities** for the people they name, possibly much later. [security-and-investigation.md](security-and-investigation.md) proposes a short player-visible list, "where your name is written down". The exploratory `design/mechanics/knowledge-reputation-networks.md` already describes information that "can outlive witnesses via records" and asks to track only consequential beliefs; the paper-trail proposals fit inside it rather than needing a new system.

### 3.3 Delay is a narrative fact, not a timer

Telegrams take hours, photofinishing days, toll calls are booked through an operator, fingerprint answers come back by mail, ambulances are summoned by telephone, mail-order goods arrive by parcel post ([communications.md](communications.md) pacing note; [security-and-investigation.md](security-and-investigation.md) proposal 2; [medical-and-scientific.md](medical-and-scientific.md) proposal 4). All three workstreams propose that the GM states the delay as a fact that players can plan around, with no countdown.

### 3.4 Credit, money and prices against wages

Prices are compared with documented wages (the program's labor-time method in `../historical-economics.md`), never converted with inflation calculators.

- **Big purchases are decisions; small ones are assumed.** An overcoat cost about a week's wage, a fur six to eight weeks ([clothing.md](clothing.md)); a $6.98 wristwatch about two days' unskilled wages (EQ-PER-0018; [personal-possessions.md](personal-possessions.md)); a battery radio two to three weeks' unskilled pay (EQ-COM-0020 to -0025); a Thompson more than a month of union wages (EQ-ARM-0028); a transit or quality microscope months of a worker's wages (EQ-MED-0037, -0042).
- **Credit was how people stretched a budget, and it creates obligations.** Time-payment contracts and chattel mortgages on cars (EQ-TRN-0006; the repairer's lien losing priority to the chattel mortgage, SRC-TRN-017), instalment furniture and radios ([domestic-and-institutional.md](domestic-and-institutional.md)), "$4 down, $4 a month" ([personal-possessions.md](personal-possessions.md) proposal 4).
- **Shared proposal:** impose a **resource constraint** only where money genuinely limited life, and express it as fiction (a contract that can be called in, a lien, a garage bill), not as tallies ([transportation.md](transportation.md) §2).

How money itself is represented is unresolved; see [section 7.1](#71-tensions-between-workstream-proposals) and decision OD-GDI-02.

### 3.5 Maintenance and consumables

The evidence is full of upkeep: collars wilted daily and slickers needed re-oiling ([clothing.md](clothing.md)); radio batteries needed recharging ([communications.md](communications.md)); watches were wound daily ([personal-possessions.md](personal-possessions.md)); canisters, filters and oxygen ran out ([protective-equipment.md](protective-equipment.md)); fuel, carbide, dry cells and mantles had to be bought ([survival-and-expedition.md](survival-and-expedition.md)); coal and ice were delivered ([domestic-and-institutional.md](domestic-and-institutional.md)).

All workstreams agree that upkeep is **not tracked** in ordinary play. It appears as texture and clue ("a wilted collar after an all-night stakeout"), or as a complication when the story turns on it ("out of ammunition only as a narrative complication when the fiction calls for it", [firearms.md](firearms.md)). Two workstreams propose a **condition or narrative clock** for depletion on expeditions and in breathing apparatus; this is the one point where the proposals approach a tracked resource ([section 7.1](#71-tensions-between-workstream-proposals)).

### 3.6 Social legibility: objects tell other people who you are

Every workstream that deals with visible objects found that 1927 people read them fluently:

- **Dress as access.** A suit, collar, hat and shined shoes were the threshold of respectability; overalls and caps marked manual work ([clothing.md](clothing.md) proposal 1; EQ-CLO-0001, -0008 to -0011).
- **Weapons as intent.** A stock knife says farmer, a pearl pen knife says office, brass knuckles say intent ([edged-weapons.md](edged-weapons.md) §3); a cased long gun reads as sport, a pocket gun as crime ([firearms.md](firearms.md)).
- **Tools of trade.** The black bag says doctor (EQ-MED-0001); the press camera's flash announces the photographer (EQ-COM-0052, -0056); a patrolman's star (EQ-OCC-0003); a lodge lapel button "opens doors and also obliges" (EQ-CER-0018 to -0021).
- **Wealth.** Furnishings by class ([domestic-and-institutional.md](domestic-and-institutional.md) §2), car price class ([transportation.md](transportation.md) §2), cigar price and flask quality ([personal-possessions.md](personal-possessions.md); [security-and-investigation.md](security-and-investigation.md)), watch type.

The shared proposal is that visible objects **change the circumstances** of social scenes and **give information** to observers, without bonuses. [edged-weapons.md](edged-weapons.md) §3 proposes this as a condition ("armed and showing it"). Reading such signals well is proposed as background knowledge (tailor, pawnbroker, laundress, clerk), not a new skill ([clothing.md](clothing.md) proposal 2).

### 3.7 Law shapes possession

The law decided more about weapons and many other objects than their physical properties did:

- **Handguns.** Under the 1925 Illinois act a revolver at home is lawful (s. 7), in a coat pocket an arrestable misdemeanour and a felony for some ex-convicts (ss. 4 to 6), and a sale to a non-citizen unlawful (s. 3); lawful carrying follows occupation ([firearms.md](firearms.md) principles 1 and 2; EQ-ARM-0002 to -0007). The federal mailing ban on concealable firearms took effect in 1927.
- **Edged and blunt weapons.** Knives, daggers and razors are lawful until carried "with intent to use the same unlawfully against another"; blackjacks, knuckles, slungshots and sand-clubs are offences to possess at all (EQ-EDG-0033 to -0035) ([edged-weapons.md](edged-weapons.md) §2).
- **Other licences and permits.** Amateur radio licences (EQ-COM-0031), Prohibition prescription and permit systems (EQ-SEC-0042 to -0050), Harrison Act narcotics controls ([medical-and-scientific.md](medical-and-scientific.md) owner decisions), city for-hire licences (EQ-TRN-0052), and the absence of a state driver's licence (EQ-TRN-0051), though a Chicago operator's licence existed and its reach in 1927 is unresolved (EQ-COM-0072). Whether Chicago could punish paid fortune-telling in 1927 is historically unresolved ([occult-and-ceremonial.md](occult-and-ceremonial.md) proposal 4.2).
- **Credentials and impersonation.** A police star or agency card enables actions socially; impersonation is possible but creates an ongoing legal condition ([security-and-investigation.md](security-and-investigation.md) proposal 5; [occupational-equipment.md](occupational-equipment.md) §2). A private agency badge must not resemble the police star.

The shared proposal is to model law as **changed circumstances** of a scene (police attention, arrest risk, what a search turns up), never as an item statistic.

### 3.8 Ownership: personal, employer, credential, worker-bought

[occupational-equipment.md](occupational-equipment.md) §1 sets out a four-way distinction that the other workstreams use without naming it: personally owned kit travels with the character; employer or institutional kit is available while the job lasts and leaves records; credentials are standing, not items; and some kit is bought by the worker to the employer's standard (the railroad watch, EQ-OCC-0030; uniforms). It recurs in police revolvers issued through employment ([firearms.md](firearms.md)), surveying instruments that are "usually employer-owned" ([medical-and-scientific.md](medical-and-scientific.md)) and institutional breathing apparatus ([protective-equipment.md](protective-equipment.md)). In a long campaign, employer kit comes and goes with the job while personal tools accumulate history.

### 3.9 Partial, failing and fraudulent equipment

- **Partial protection.** Respirators filtered some dust; Army gas masks failed against carbon monoxide, ammonia and low oxygen (EQ-PRO-0019); silk vests stopped only slow pistol bullets (EQ-PRO-0002). The documented belief that Army masks stop "all gases" is a ready-made hazard for an untrained character ([protective-equipment.md](protective-equipment.md) principle 3).
- **Knowable failure.** Mantles break, cells run down, rope weakens, canvas leaks and burns ([survival-and-expedition.md](survival-and-expedition.md) principle 5); security "buys time and attention, not certainty" ([security-and-investigation.md](security-and-investigation.md)).
- **Fraud.** Violet rays and radium water (EQ-MED-0034, -0035) are frauds and harms, never cures. The historical occult market has no supernatural function; genuine phenomena come from the cosmology, never from the trumpet, board or crystal ([occult-and-ceremonial.md](occult-and-ceremonial.md) proposals 1.1 and 1.2).

All proposals agree that a competent character knows the limits of their own equipment by default (declarative roleplaying), so failure modes are communicated as known risks before commitment.

### 3.10 Possession history across a campaign

A long campaign gives objects time to accumulate meaning: a watch's repairs and pawn tickets ([personal-possessions.md](personal-possessions.md) campaign note), a car's dent from a chase and its unpaid instalments ([transportation.md](transportation.md) §6), an heirloom blade's lodge connections ([edged-weapons.md](edged-weapons.md) §4), Rory Fenwick's scrapbook of exposed hoaxes ([occult-and-ceremonial.md](occult-and-ceremonial.md) proposal 3.3), a household that installs a bath on instalments or loses its meter in a bad winter ([domestic-and-institutional.md](domestic-and-institutional.md) §5). The proposals suggest a one-line "possession history" rather than item statistics. This fits the life-history direction (`design/reusable-engine-and-life-history.md`) and the card-architecture proposal's permanent character ledger.

### 3.11 Care boundaries shared by every workstream

- **No procedures.** No operating, loading, modification, lock-picking, safe-breaking, alarm defeat, liquor-making, trick methods or ritual instructions in rules or flavour text ([firearms.md](firearms.md), [security-and-investigation.md](security-and-investigation.md), [occult-and-ceremonial.md](occult-and-ceremonial.md) §5). Historical safety claims are not protection values ([occupational-equipment.md](occupational-equipment.md) §3, [transportation.md](transportation.md) §5).
- **Discrimination is documented setting, never a character penalty** ([occupational-equipment.md](occupational-equipment.md) §3, [transportation.md](transportation.md) §5, [domestic-and-institutional.md](domestic-and-institutional.md) §4).
- **Religious objects have no mechanical function**: no wards, protection or detection ([occult-and-ceremonial.md](occult-and-ceremonial.md) proposal 1.4, [personal-possessions.md](personal-possessions.md) proposal 6).
- **No real person or institution is given fictional powers or secrets** ([occult-and-ceremonial.md](occult-and-ceremonial.md) proposal 1.3, [firearms.md](firearms.md) cautions).
- **Historical harmful practice is history only** ([medical-and-scientific.md](medical-and-scientific.md) safety note, [survival-and-expedition.md](survival-and-expedition.md) cautions).

## 4. The evaluation dimensions, represented without numbers

The agent brief asked every workstream to evaluate equipment along twelve dimensions. The table records what each dimension usually turned out to mean in the 1927 evidence and how the workstreams propose to represent it without a number.

| Dimension | What it usually meant in 1927 | Proposed non-numerical representation | Examples |
|---|---|---|---|
| **Reliability** | Most ordinary equipment was dependable; the interesting unreliability was social (utilities cut off for arrears, operators who listen) or a known failure mode | Reliable equipment needs no roll. Known failure modes are stated risks; failure appears as a complication when circumstances call for it | Instruments ([medical-and-scientific.md](medical-and-scientific.md)); utilities fail "for social reasons more than technical ones" ([domestic-and-institutional.md](domestic-and-institutional.md)); "reliability" in the social, not ballistic, sense ([firearms.md](firearms.md)) |
| **Portability** | Small things were carried without thought; large things were places, not equipment | A **feasibility** fact: fixed equipment moves the scene to where it is. No encumbrance | Safes of 370 to 860 lb are places ([security-and-investigation.md](security-and-investigation.md)); X-ray rooms ([medical-and-scientific.md](medical-and-scientific.md)); a 100-lb battery radio ([communications.md](communications.md)) |
| **Versatility** | The physician's bag, the pack sack and the pocketknife covered many tasks; most specialist items covered one | Generalist kit is treated as one thing and implied by competence; narrow kit is named only where the narrowness matters | "The bag as one thing" ([medical-and-scientific.md](medical-and-scientific.md)); a gas mask is "deceptively narrow" ([protective-equipment.md](protective-equipment.md)) |
| **Durability** | Goods were used for years, repaired and passed on | **No representation** in ordinary play; damage or loss is a narrative setback; wear is clue and texture | Lost tools are "a narrative setback, not an inventory deduction" ([occupational-equipment.md](occupational-equipment.md)) |
| **Environmental suitability** | Chicago winters, rain, darkness, mines, snow and fire bans set hard limits | **Circumstances** and **conditions** (cold, soaked); equipment as the precondition that makes an environment passable | Snowshoes ([survival-and-expedition.md](survival-and-expedition.md)); exposure ([clothing.md](clothing.md)); open flames in gassy mines (EQ-OCC-0038, -0039) |
| **Social appropriateness** | Objects were read instantly by class, trade, gender and intent | **Changes the circumstances** of social scenes; may be stated as a short condition ("armed and showing it"); wrong dress is a complication, not a penalty | [clothing.md](clothing.md), [edged-weapons.md](edged-weapons.md) §3, [transportation.md](transportation.md) §2 |
| **Accessibility** | Mail order made ordinary goods reachable almost anywhere; institutions, law and credit controlled the rest | **Access** through connections, institutions and credentials; acquisition is rarely the obstacle for ordinary goods | Chicago as a national medical supply centre ([medical-and-scientific.md](medical-and-scientific.md)); hardware by mail ([security-and-investigation.md](security-and-investigation.md)) |
| **Maintenance burden** | Daily and seasonal upkeep was constant but routine | **No representation**, or a short between-session scene; depletion stated as a condition only when it matters | [survival-and-expedition.md](survival-and-expedition.md) campaign proposal 5; [domestic-and-institutional.md](domestic-and-institutional.md) ("one sentence of household strain") |
| **Financial burden** | Ordinary goods cost hours or days of wages; cars, furs, radios, instruments and specialist weapons cost weeks or months | **Resource constraint** only for big items, expressed through credit, debt and obligation in the fiction; compared with wages for GM judgment | [transportation.md](transportation.md) §2, [personal-possessions.md](personal-possessions.md) proposal 4 |
| **Specialized knowledge** | Instruments, permits, Morse and fingerprint classification needed training | **Knowledge and background**: an instrument gives information only to a trained character; untrained use "yields nothing reliable rather than a penalty" | [medical-and-scientific.md](medical-and-scientific.md); [security-and-investigation.md](security-and-investigation.md) (Regulations 60, bureau filing) |
| **Institutional dependence** | Much equipment belonged to employers, stations, hospitals, banks, lodges and bureaus | **Relationships and access**, with delay, favours and gatekeepers | [protective-equipment.md](protective-equipment.md) principle 1; [security-and-investigation.md](security-and-investigation.md) proposal 3 |
| **Narrative consequence** | Witnesses, records, escalation and attention followed objects | **Narrative opportunity** and **information**: who saw, who recorded, who responds | Paper trails ([section 3.2](#32-paper-trails-lawful-life-leaves-records)); escalation ([firearms.md](firearms.md) principle 3) |

## 5. Representative equipment classes and the seven roles

Legend: **●** primary role proposed by the workstream; **○** secondary role or role only in particular circumstances. "None" means no explicit mechanical representation in ordinary play. The roles are the agent brief's seven: enable an action, change the circumstances, reduce uncertainty, provide information, impose a resource constraint, create a narrative opportunity, or no explicit representation.

| Equipment class (records) | Enable | Circumstances | Uncertainty | Information | Resource | Narrative | None | Source |
|---|---|---|---|---|---|---|---|---|
| Everyday dress (EQ-CLO-0001, -0022) | | ● | | ○ | | ○ | | [clothing.md](clothing.md) |
| Winter and rain clothing (EQ-CLO-0013, -0014, -0016, -0017) | | ● | | | | | | [clothing.md](clothing.md) |
| Evening dress, fur, good overcoat (EQ-CLO-0030, -0033) | | ● | | | ● | ○ | | [clothing.md](clothing.md) |
| Home and office telephone (EQ-COM-0001 to -0003) | | ● | | | | ○ | | [communications.md](communications.md) |
| Telegram and cable (EQ-COM-0016 to -0019) | ● | | | | | ● | | [communications.md](communications.md) |
| Amateur station and licence (EQ-COM-0030, -0031) | ● | ○ | | ● | | ● | | [communications.md](communications.md) |
| Box and folding cameras (EQ-COM-0050, -0051) | ● | | | ● | | ○ | | [communications.md](communications.md) |
| Directories and newspapers (EQ-COM-0011, -0012, -0068) | | | ● | ● | | | | [communications.md](communications.md) |
| Identity papers and licences (EQ-COM-0070 to -0073) | | ● | | | | ○ | | [communications.md](communications.md) |
| Physician's bag (EQ-MED-0001 to -0003) | ● | | | | | | | [medical-and-scientific.md](medical-and-scientific.md) |
| Diagnostic instruments (EQ-MED-0004 to -0009) | | | | ● | | | | [medical-and-scientific.md](medical-and-scientific.md) |
| X-ray and ECG (EQ-MED-0010, -0011) | | | | ● | | ○ | | [medical-and-scientific.md](medical-and-scientific.md) |
| First-aid kits (EQ-MED-0016 to -0023) | | ● | | | | | | [medical-and-scientific.md](medical-and-scientific.md) |
| Mobility and hearing equipment (EQ-MED-0026 to -0033) | | ● | | | ○ | ● | | [medical-and-scientific.md](medical-and-scientific.md) |
| Electrical meters (EQ-MED-0051 to -0054) | | | ● | ● | | | | [medical-and-scientific.md](medical-and-scientific.md) |
| Quack devices (EQ-MED-0034, -0035) | | | | | | ● | | [medical-and-scientific.md](medical-and-scientific.md) |
| Police-service revolver (EQ-ARM-0002 to -0004) | ● | ● | | | | | | [firearms.md](firearms.md) |
| Pocket revolver carried in the city (EQ-ARM-0005 to -0007) | | ● | | ○ | | ● | | [firearms.md](firearms.md) |
| Thompson, shortened shotgun (EQ-ARM-0026, -0028) | | ● | | | ● | ● | | [firearms.md](firearms.md) |
| Farm guns and heirlooms (EQ-ARM-0015, -0022, -0030 to -0032) | | | | | | ○ | ● | [firearms.md](firearms.md) |
| Ammunition (EQ-ARM-0035 to -0037) | | | | ○ | ○ | | | [firearms.md](firearms.md) |
| Pocketknife, household blades (EQ-EDG-0001 to -0010, -0036 to -0038) | | | | ○ | | | ● | [edged-weapons.md](edged-weapons.md) |
| Blackjack, knuckles, slungshot (EQ-EDG-0033 to -0035) | | ● | | | | ● | | [edged-weapons.md](edged-weapons.md) |
| Fraternal swords, fencing (EQ-EDG-0027 to -0029, -0031) | | | ○ | | | ● | | [edged-weapons.md](edged-weapons.md) |
| Body armour (EQ-PRO-0001 to -0003) | | ● | | | | ● | | [protective-equipment.md](protective-equipment.md) |
| Army gas mask (EQ-PRO-0019) | | ● | | | ○ | ● | | [protective-equipment.md](protective-equipment.md) |
| Oxygen rescue apparatus (EQ-PRO-0022) | ● | | | | ● | ○ | | [protective-equipment.md](protective-equipment.md) |
| Work gloves, sporting gear (EQ-PRO-0026 to -0029, -0034 to -0038) | | | | | | | ● | [protective-equipment.md](protective-equipment.md) |
| Tradesman's kit (EQ-OCC-0018 to -0024) | ● | | | | ○ | ○ | | [occupational-equipment.md](occupational-equipment.md) |
| Precision instruments (EQ-OCC-0011, -0012, -0019) | | | ● | | | | | [occupational-equipment.md](occupational-equipment.md) |
| Police star, signal box (EQ-OCC-0002, -0003) | ● | ● | | | | ○ | | [occupational-equipment.md](occupational-equipment.md) |
| Report blanks, time cards (EQ-OCC-0006, -0025) | | | ● | ● | | | | [occupational-equipment.md](occupational-equipment.md) |
| Keys (EQ-PER-0008) | ● | | | | | ○ | | [personal-possessions.md](personal-possessions.md) |
| Watches (EQ-PER-0016 to -0019) | | | ● | ○ | ○ | ○ | | [personal-possessions.md](personal-possessions.md) |
| Wallets, matchbooks, diaries (EQ-PER-0004 to -0007, -0025, -0044) | | | | ● | | | | [personal-possessions.md](personal-possessions.md) |
| Bible, rosary, prayer book (EQ-PER-0047, -0048) | | | | | | ● | | [personal-possessions.md](personal-possessions.md) |
| Grooming kit, tobacco, mending (EQ-PER-0020 to -0037, -0057) | | | | ○ | | | ● | [personal-possessions.md](personal-possessions.md) |
| Locks, safes, time locks (EQ-SEC-0001 to -0015) | | ● | | | ○ | | | [security-and-investigation.md](security-and-investigation.md) |
| Fingerprint and forensic material (EQ-SEC-0024 to -0034) | | | ● | ● | | ○ | | [security-and-investigation.md](security-and-investigation.md) |
| Handcuffs (EQ-SEC-0022, -0023) | | ● | | | | ● | | [security-and-investigation.md](security-and-investigation.md) |
| Credentials and permits (EQ-SEC-0035 to -0037, -0042 to -0050) | ● | ● | | ○ | ○ | ● | | [security-and-investigation.md](security-and-investigation.md) |
| City transit (EQ-TRN-0022 to -0026) | | ○ | | ○ | | | ● | [transportation.md](transportation.md) |
| Owned car on credit (EQ-TRN-0001 to -0003, -0006) | ● | ○ | | | ● | ● | | [transportation.md](transportation.md) |
| Registration, plates, tickets, baggage checks (EQ-TRN-0038, -0050) | | | ● | ● | | | | [transportation.md](transportation.md) |
| Motorist kit, luggage (EQ-TRN-0033 to -0048) | | | | ○ | | | ● | [transportation.md](transportation.md) |
| Snowshoes, skis, climbing gear (EQ-EXP-0046 to -0052) | ● | | | | | | | [survival-and-expedition.md](survival-and-expedition.md) |
| Flashlight, lanterns, carbide lamp (EQ-EXP-0037 to -0040) | ● | | | | ○ | | | [survival-and-expedition.md](survival-and-expedition.md) |
| Compass, binoculars (EQ-EXP-0042, -0044) | | | ● | ● | | | | [survival-and-expedition.md](survival-and-expedition.md) |
| Provisions and fuel (EQ-EXP-0058 to -0060) | | | | | ● | | | [survival-and-expedition.md](survival-and-expedition.md) |
| Cots, camp furniture | | | | | | | ● | [survival-and-expedition.md](survival-and-expedition.md) |
| Lighting and heating of a location (EQ-DOM-0001 to -0008) | | ● | | | ○ | ○ | | [domestic-and-institutional.md](domestic-and-institutional.md) |
| Hotel services and elevators (EQ-DOM-0035, -0036) | | ● | | ○ | | | | [domestic-and-institutional.md](domestic-and-institutional.md) |
| Catalogues, museum cases, wards (EQ-DOM-0041 to -0043) | | | ● | | | | | [domestic-and-institutional.md](domestic-and-institutional.md) |
| Icebox, refrigerator (EQ-DOM-0014 to -0018) | | | | | | ○ | ● | [domestic-and-institutional.md](domestic-and-institutional.md) |
| Seance apparatus (EQ-CER-0001 to -0007) | ○ | | | ● | | ● | | [occult-and-ceremonial.md](occult-and-ceremonial.md) |
| Investigators' control apparatus (EQ-CER-0009) | | | ● | | ● | | | [occult-and-ceremonial.md](occult-and-ceremonial.md) |
| Devotional objects (EQ-CER-0022 to -0030, -0034) | | | | ○ | | ● | ● | [occult-and-ceremonial.md](occult-and-ceremonial.md) |
| Lodge regalia and emblems (EQ-CER-0018 to -0021) | | ● | | | | ● | | [occult-and-ceremonial.md](occult-and-ceremonial.md) |
| Mail-order grimoires, antiquarian books (EQ-CER-0035 to -0038) | | | | ● | ○ | ● | | [occult-and-ceremonial.md](occult-and-ceremonial.md) |

Patterns visible in the table: "enable an action" is reserved for genuine preconditions (snowshoes, oxygen apparatus, a licence to transmit, the bag for treatment on the spot); "reduce uncertainty" belongs mostly to instruments and records in trained hands; and the largest single group is "change the circumstances".

## 6. Alternatives to numerical modifiers

None of the thirteen files proposes a bonus, penalty, rating or damage value. The alternatives they propose, and the existing design primitive each one uses, are:

| Alternative | What it does | Proposed in | Existing primitive it uses |
|---|---|---|---|
| **Feasibility gate** | The item decides whether an action is possible at all; without it, the action needs changed circumstances | [survival-and-expedition.md](survival-and-expedition.md) principle 2; [protective-equipment.md](protective-equipment.md) (oxygen apparatus); [medical-and-scientific.md](medical-and-scientific.md) (beyond the bag) | Declarative roleplaying (equipment as precondition); 0.1 ("impossible actions require changed circumstances"); skill competence (equipment determines feasibility) |
| **Assumed competence** | Routine kit and precautions are implied; no declaration, item check or roll | [edged-weapons.md](edged-weapons.md) §1; [medical-and-scientific.md](medical-and-scientific.md) proposal 2; [survival-and-expedition.md](survival-and-expedition.md) principle 3; [occupational-equipment.md](occupational-equipment.md) §1 | Declarative roleplaying; 0.1 ("certain actions succeed without rolling") |
| **Circumstance stated by the GM** | Dress, weather, services, law and place shape what follows | [clothing.md](clothing.md) proposal 1; [domestic-and-institutional.md](domestic-and-institutional.md) §1; [firearms.md](firearms.md) principle 1 | Declarative roleplaying (circumstances as execution environment) |
| **Condition** | A short factual state that lasts until its cause changes: cold, soaked, restrained, in custody, armed and showing it, fatigue | [clothing.md](clothing.md) proposal 3; [security-and-investigation.md](security-and-investigation.md) proposal 8; [edged-weapons.md](edged-weapons.md) §3; [protective-equipment.md](protective-equipment.md) principle 4 | Character development ("temporary effects should generally use conditions"); 0.1 conditions ("no stacking penalties; apply feasibility or one disadvantage when relevant") |
| **Information returned** | A trained reading, a search, a record or a reading of clothes yields specific facts | [medical-and-scientific.md](medical-and-scientific.md); [personal-possessions.md](personal-possessions.md) proposal 1; [clothing.md](clothing.md) proposal 2; [occult-and-ceremonial.md](occult-and-ceremonial.md) proposal 3.2 | Declarative roleplaying (default execution uses knowledge and equipment); 0.1 shared card "Clear Moment" (observation) |
| **Access through a relationship** | An institution or contact supplies the equipment or answer, at the cost of favours, delay and obligations | [security-and-investigation.md](security-and-investigation.md) proposal 3; [protective-equipment.md](protective-equipment.md) principle 1; [survival-and-expedition.md](survival-and-expedition.md) principle 4 | Character development (connections as relationships/resources) |
| **Delay** | A known lag between action and result that players plan around | [communications.md](communications.md) pacing; [security-and-investigation.md](security-and-investigation.md) proposal 2 | Fictional time; section boundaries (d20 direction) |
| **Record and trace** | The act leaves evidence that can surface later | [section 3.2](#32-paper-trails-lawful-life-leaves-records) | Exploratory knowledge networks (records outlive witnesses) |
| **Social response** | Doormen, police, clients and rivals react to what they see | [transportation.md](transportation.md) §2; [edged-weapons.md](edged-weapons.md) §3; [firearms.md](firearms.md) principle 3 | Declarative roleplaying (consequences through actual causal differences) |
| **Fictional obligation instead of a tally** | A contract, lien, garage bill or patron's demand replaces a money count | [transportation.md](transportation.md) §2; [survival-and-expedition.md](survival-and-expedition.md) campaign proposal 3 | Character development (obligations); README brainstorming (resources represent obligations) |
| **Complication on depletion** | "Out of ammunition", "fuel running low", a dead radio set, stated only when the fiction turns on it | [firearms.md](firearms.md); [communications.md](communications.md); [survival-and-expedition.md](survival-and-expedition.md) | Conditions; 0.1 natural-roll complications |
| **One-line descriptor** | Clothing line, location services line, expedition outfit, possession history, "where your name is written down" | [clothing.md](clothing.md); [domestic-and-institutional.md](domestic-and-institutional.md); [survival-and-expedition.md](survival-and-expedition.md); [personal-possessions.md](personal-possessions.md); [security-and-investigation.md](security-and-investigation.md) | One-page character sheet target (character development, provisional); card architecture's permanent ledger (reversible proposal) |

**Where a dice effect is unavoidable.** No workstream asks for one. If designers later decide an item should affect a roll, the only situational mechanism the design has is the single non-stacking advantage and disadvantage of 0.1 and the "one standardized situational advantage/disadvantage mechanism" target of character development. A new modifier type would contradict both. Whether "reduce uncertainty" should ever mean advantage, a different task difficulty (0.1 adjusts targets "only for genuinely different task difficulty") or simply no roll is an owner question (OD-GDI-05).

## 7. Conflicts and tensions

### 7.1 Tensions between workstream proposals

1. **Narrative clocks against "no timers".** [survival-and-expedition.md](survival-and-expedition.md) (campaign proposal 2, "provisioning clock") and [protective-equipment.md](protective-equipment.md) ("track these as a condition or a narrative clock, not a counter") propose clocks for depletion. [communications.md](communications.md) (pacing: "not timers to track") and [security-and-investigation.md](security-and-investigation.md) avoid them. The approved d20 direction says to "avoid individual initiative and countdowns by default"; character development rules out cooldown counters and proliferating resource pools; 0.1 has "no routine countdown"; the exploratory knowledge-networks note has "no universal clock". **This report sides with the approved documents**: express depletion as a condition the GM states and changes when the fiction changes ("fuel running low"), not as a segmented clock, unless the owner decides otherwise.
2. **How money appears.** [personal-possessions.md](personal-possessions.md) §4 lists "coins and notes, beyond a money total", implying a money total on the sheet. [clothing.md](clothing.md) proposal 5 tracks money "only for clothing purchases that matter to the story". [transportation.md](transportation.md) replaces tallies with obligations. 0.1 records no money at all, and character development warns against proliferating resource pools. No approved document decides this. Until the owner does, the report treats a money total as an open option, not a proposal it endorses (OD-GDI-02).
3. **Assumed ordinary items against the Prepared Focus card.** [edged-weapons.md](edged-weapons.md) §1 ("I cut the cord" needs no listed knife), [transportation.md](transportation.md) (a competent motorist carries the kit) and [medical-and-scientific.md](medical-and-scientific.md) (the bag as one thing) assume ordinary kit. The frozen 0.1 personal card *Prepared Focus* lets a player "establish plausible ordinary carried item within character resources", and `design/cards/catalog-review-001.md` treats *Just What I Needed* as its alias. If all plausible ordinary items are assumed, the card loses its purpose. **For 0.1 tests the card stands unchanged.** The boundary (routine kit implied by occupation and background, against an item the character would not ordinarily carry) is an owner decision (OD-GDI-04).
4. **Illustrative card names that encode routine competence.** Several files list possible cards: "The Tailor's Eye", "Readings Don't Lie", "House Call", "Ring for an Ambulance", "Stubs Don't Lie", "Sent to Washington". `design/cards/catalog-review-001.md` already flags cards with "ordinary competence risk" and asks that routine effects move into competency guidance. Declarative roleplaying and character development hold that cards provide exceptional agency, not ordinary competence. Some of these names describe what [medical-and-scientific.md](medical-and-scientific.md) and [clothing.md](clothing.md) themselves say needs no roll. They are names only, with no effects proposed, and should be reviewed against that rule before any becomes a candidate.
5. **"The outfit as a card".** [survival-and-expedition.md](survival-and-expedition.md) campaign proposal 1 uses "card" for a reference record naming an expedition's transport, shelter, fuel and food. In Aevor, cards are agency or encounter cards with situational effects. `design/cards/architecture-research-001.md` (a reversible proposal) allows that "a card is a representation, not necessarily a shuffled object" and separates a permanent ledger from the shuffled deck. The outfit is compatible only as a ledger or reference entry, never as a drawn card.
6. **Where institutional contacts are recorded.** [security-and-investigation.md](security-and-investigation.md) asks whether contacts belong on the character sheet or with the GM; [communications.md](communications.md) and [medical-and-scientific.md](medical-and-scientific.md) treat them as the character's connections. Open (OD-GDI-03).
7. **Time units.** [security-and-investigation.md](security-and-investigation.md) proposal 2 has identification answers arriving "a few sessions later". The approved d20 direction organizes play by sections, which are narrative units, not sessions. Delays should be stated in fictional time.
8. **Driving licences: a factual gap between two workstreams.** [transportation.md](transportation.md) §3 proposes that "no character needs a licence to drive in Illinois in 1927, and no adventure should depend on checking one", on the strength of EQ-TRN-0051 (no state licence until 1939). The communications record EQ-COM-0072 documents a Chicago operator's licence under an 1899 ordinance (examination, fee, badge) and leaves open whether private drivers, or only drivers for hire (EQ-TRN-0052), needed it in 1927. Until that is settled, the safe reading is narrower: no *state* licence existed, and Chicago licensing of private drivers is unresolved, so adventures should not depend on either answer.
9. **Real names in play text.** [survival-and-expedition.md](survival-and-expedition.md) and [transportation.md](transportation.md) ask for in-world names in play materials; [edged-weapons.md](edged-weapons.md) question 4 asks whether real fraternal orders may be named. Meanwhile several proposal files use real names freely as research shorthand: suppliers and products in [medical-and-scientific.md](medical-and-scientific.md) (the Chicago supply-house list in the dimension table; "Band-Aid" in the item table), "Leica-type" in [communications.md](communications.md), "Thompson" and "Luger" in [firearms.md](firearms.md), and the Model T, Ford and Lindbergh in [transportation.md](transportation.md) §6. ART-ORIG-015 governs artwork and says public marketing copy should follow it; it does not yet govern rulebook or adventure text. In research files this is acceptable. Whether real product, company, order and person names may appear in play materials is an owner decision (OD-GDI-08).

### 7.2 Tensions between proposals and existing design documents

1. **Weapon class and effect.** [firearms.md](firearms.md) asks designers not to give a handgun "a performance profile" and not to create "a weapons table with tiers of lethality". The frozen 0.1 already states that "weapon and intent constrain effects": an ordinary punch typically causes a minor injury and a firearm success typically a serious one. **This report sides with 0.1 and the approved injury baseline.** The proposal is read narrowly: no tiers or statistics *beyond* the existing rule that a weapon's kind constrains the plausible effect. It does not argue for removing that distinction, which serves the approved direction that combat is dangerous.
2. **Body armour and the injury baseline.** [protective-equipment.md](protective-equipment.md) forbids armour as general damage reduction and has it only narrow which hazards matter. The approved injury baseline has no damage step, and 0.1 lets Resolve "reduce one incoming injury severity by one step where plausible" and sets attack targets by exposure ("protected or evasive 11"). Whether a vest that the attacker cannot see changes what is plausible, makes a target "protected", or does nothing in ordinary play is not decided anywhere. This report does not decide it (OD-GDI-06).
3. **Uneven reliability must not become an extra roll.** [firearms.md](firearms.md) rates cheap revolvers as "uneven"; [survival-and-expedition.md](survival-and-expedition.md) lists knowable failure modes. The approved injury baseline and d20 direction rule out mandatory extra rolls. Unreliability should appear only as a stated risk or a complication arising from the primary roll, never as a malfunction check.
4. **Occupation and lawful carrying against "classes never gate".** [firearms.md](firearms.md) principle 2 lets occupation imply lawful carrying; [occupational-equipment.md](occupational-equipment.md) and [security-and-investigation.md](security-and-investigation.md) treat credentials as standing. Character development says class membership never gates skills, and the life-history direction treats occupations as experience packages, not permanent classes. These are compatible only if occupation grants *legal standing and access to equipment*, never skill or proficiency. A clerk can learn to shoot; he simply has no lawful reason to carry in the street.
5. **The alien purchase ban and character creation.** [firearms.md](firearms.md) handles the 1925 ban on sales to non-citizens as "period injustice and plot pressure, not a character-creation restriction". This agrees with the life-history direction ("avoid ... stereotyped demographic penalties"). It must also not be applied to recurring characters by inference: the recurring character bible says not to infer RC-04 Isabel Reyes's birthplace or citizenship history, and gives none for RC-05 Dr. Lillian Chen.
6. **Barriers facing women and minority physicians.** [medical-and-scientific.md](medical-and-scientific.md) notes that a woman or Chinese American physician "may meet doubt" and correctly defers until sourced. RC-05 is canon; the bible asks that her ancestry not be framed as a source of expertise and, for RC-03, that historical barriers be contextualized "without making them his sole narrative". Any play element here waits for research and an owner decision.
7. **Canon drift risk in a proposal file.** [personal-possessions.md](personal-possessions.md) §2 (smoking row) mentions an "RC-06-style pipe affect". The recurring character bible gives Professor Hale no pipe. **The bible wins**; the phrase should not be read as a canon detail, and the coordinator may wish to reword it.
8. **One-page character sheet.** Several proposals add one-line entries (clothing quality, possession history, "where your name is written down", the physician's bag, a car, institutional contacts). Each is small, but together they press on character development's provisional one-page sheet target. The card-architecture proposal's separate permanent ledger is one possible home; it is unapproved.
9. **Supernatural boundaries.** [occult-and-ceremonial.md](occult-and-ceremonial.md) defers to `design/cosmology/` on every point and keeps genuine phenomena away from period props. No conflict was found. Supernatural uses of ordinary instruments wait on the owner decisions OD-EQ-01 to OD-EQ-03 in `../research-status.md`.

No proposal was found to contradict the approved simplicity, declarative or injury directions in substance. Items 1 to 4 above are places where a proposal's wording could be read that way; in each case the approved document governs.

## 8. Decisions for the owner

These are proposed for `../research-status.md` under "Owner decisions needed". That table already holds OD-EQ-01 to OD-EQ-19 from the workstreams and reviews; where a question below overlaps one of them, the existing ID is given so the coordinator can merge rather than duplicate. OD-GDI-01 to -06 are new; OD-GDI-07 to -10 mostly consolidate existing items.

| # | Question | Overlaps | Draws on |
|---|---|---|---|
| OD-GDI-01 | Should the equipment chapter adopt, as guidance (not a rule), the default order **circumstance, information, access and record before item**, with most equipment having no explicit representation? | New | All files; [section 1](#1-main-findings) |
| OD-GDI-02 | How is money shown: not at all, only for purchases that matter, as a running total, or as a means descriptor plus obligations (credit, liens, debts)? | New (prices use OD-EQ-17's reference wage) | [personal-possessions.md](personal-possessions.md), [clothing.md](clothing.md), [transportation.md](transportation.md) |
| OD-GDI-03 | Which equipment facts appear on the character sheet or a ledger, and which stay with the GM: clothing quality, the physician's bag, a car, an expedition outfit, possession history, "where your name is written down", institutional contacts? | New | [clothing.md](clothing.md), [medical-and-scientific.md](medical-and-scientific.md), [security-and-investigation.md](security-and-investigation.md), [survival-and-expedition.md](survival-and-expedition.md) |
| OD-GDI-04 | Where is the boundary between ordinary kit implied by occupation and background, and an item established by the Prepared Focus card (or its alias Just What I Needed)? | New | [section 7.1](#71-tensions-between-workstream-proposals) item 3 |
| OD-GDI-05 | Should depletion and equipment effects ever use anything beyond conditions and feasibility: narrative clocks, or the single advantage and disadvantage? If "reduce uncertainty" touches the dice, is it advantage, a different task difficulty, or no roll? | New | [protective-equipment.md](protective-equipment.md), [survival-and-expedition.md](survival-and-expedition.md); [section 6](#6-alternatives-to-numerical-modifiers) |
| OD-GDI-06 | Confirm that weapon kind constrains plausible effect only as 0.1 already states, with no lethality tiers, and decide what concealed body armour does, if anything, in ordinary play. | New | [firearms.md](firearms.md), [protective-equipment.md](protective-equipment.md); [section 7.2](#72-tensions-between-proposals-and-existing-design-documents) items 1 and 2 |
| OD-GDI-07 | Adopt period law as default setting framing: the 1925 Illinois intent and possession lines for knives and blunt weapons, occupational lawful carrying for handguns, the 1927 mailing ban. Decide how the game surfaces the alien purchase ban, police impersonation, the Prohibition permit system and paid fortune-telling. | OD-EQ-10, OD-EQ-12, OD-EQ-13, OD-EQ-15 | [firearms.md](firearms.md), [edged-weapons.md](edged-weapons.md) Q1 and Q2, [security-and-investigation.md](security-and-investigation.md), [occult-and-ceremonial.md](occult-and-ceremonial.md) 4.2 |
| OD-GDI-08 | Do real product, company, fraternal order and person names appear in rulebook and adventure text, or does ART-ORIG-015's swap-out extend to play materials? | OD-EQ-11, OD-EQ-14 | [section 7.1](#71-tensions-between-workstream-proposals) item 9; [edged-weapons.md](edged-weapons.md) Q4 |
| OD-GDI-09 | Confirm the shared content defaults: discrimination as documented setting, never a character penalty; religious objects with no mechanical function; disability equipment through access, never penalties; whether barriers facing women and minority physicians become a play element once researched; period gender norms in dress. | OD-EQ-05, OD-EQ-06, OD-EQ-07, OD-EQ-16, OD-EQ-18 | [section 3.11](#311-care-boundaries-shared-by-every-workstream); [medical-and-scientific.md](medical-and-scientific.md); [clothing.md](clothing.md) |
| OD-GDI-10 | Are RC-01's electrical instruments and RC-04's surveying instruments personal or employer property? This is canon-adjacent and affects artwork. | Related to OD-EQ-08 and OD-EQ-09 (other recurring-character questions) | [medical-and-scientific.md](medical-and-scientific.md) |

Also already escalated and relevant here: OD-EQ-04 (reading clothes as a skill or as background, [clothing.md](clothing.md)) and OD-EQ-19 (record the campaign-first direction in a `design/` document so research can cite it; this report relies on it as a premise). Still open only in the workstream files: prescription drugs and narcotics under the Harrison Act ([medical-and-scientific.md](medical-and-scientific.md)); how press-reported violence is portrayed in published adventures ([edged-weapons.md](edged-weapons.md) Q3); how religious communities and sacramental wine are depicted ([security-and-investigation.md](security-and-investigation.md)).

## Related

- Artwork reference index for the same program: [`../visual-reference-briefs/README.md`](../visual-reference-briefs/README.md).
- Supernatural equipment proposals: [`../supernatural-proposals/README.md`](../supernatural-proposals/README.md).
- Research program: [`../README.md`](../README.md), [`../research-plan.md`](../research-plan.md), [`../agent-brief.md`](../agent-brief.md).
