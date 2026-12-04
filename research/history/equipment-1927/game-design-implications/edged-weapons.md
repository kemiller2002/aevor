# Game design implications: edged weapons

Workstream `edged-weapons`, 2026-12-04.

**Proposals only.** Nothing here is approved. Nothing sets statistics, damage values, modifiers or balance numbers. Nothing describes how to use, conceal or make a weapon.

Read with:
- `design/foundational-design-principle.md`
- `design/character-development-and-mechanical-simplicity.md`
- `design/declarative-roleplaying.md`

Record IDs refer to `registry/records/edged-weapons.json`. The historical basis is in [`../edged-weapons/README.md`](../edged-weapons/README.md) and [`../edged-weapons/law-and-regulation.md`](../edged-weapons/law-and-regulation.md).

The proposals respect four design principles:

- simple to learn;
- declarative intent;
- conditions over modifiers;
- no bookkeeping.

## Principles drawn from the evidence

### 1. Blades are mostly tools, and competence includes them

In 1927 nearly every man and many boys had a pocketknife. Households had ice picks, cleavers and hatchets, and barbers and many men had razors.

**Proposal.** Treat these as part of a character's ordinary competence, as declarative roleplaying already does for professional equipment. A player who says "I cut the cord" does not need to have listed a knife.

- **Function:** no explicit mechanical representation.
- **Exception:** a scene's circumstances can remove the assumption, for example after a police search or in a jail cell.

### 2. The law makes intent the line, except for blunt contraband

The 1925 act drew two different lines:

- Knives, daggers and razors are lawful objects that become offences "with intent to use the same unlawfully against another".
- Blackjacks, knuckles, slungshots and sand-clubs are offences to possess at all.

**Proposal.** Model this as **changed circumstances**, not as an item property.

- Carrying a pocketknife costs nothing.
- Displaying a blade in a threatening way, or being found with knuckles or a blackjack, changes the scene. Police attention, the chance of arrest and a fine or jail term become live narrative consequences.
- A recent conviction raises the stakes, because s. 6 of the act makes a second violation a felony.
- **Buying, not only carrying.** Chicago's 1914 ordinance required a police purchase permit and a licensed dealer for a bowie knife or a dirk, as for a revolver (1927 status unverified; law file §3.2). Proposal: buying a fighting knife from a city dealer can be an *institutional* step (a permit, two taxpayers' recommendations, a name in the dealer's daily report to the police) rather than a simple purchase. An ordinary pocketknife or a mail-order hunting knife does not raise this.

- **Function:** change circumstances; create a narrative opportunity.

### 3. Escalation is legible to everyone in the scene

People in 1927 read objects socially:

- a stock knife says farmer;
- a pearl pen knife says office;
- a sheath knife says camp;
- brass knuckles say intent.

**Proposal.** Let the visible object tell other characters what the carrier means, as a condition: "armed and showing it". Do not give it a bonus.

- **Function:** give information; change circumstances.

### 4. Heirlooms and souvenirs carry story, not power

War swords, bayonets, trench knives, fraternal swords and antique blades sit on walls and in trunks. Aevor is designed for long-running campaigns, not one-shots (owner, 2026-12-03), so inherited objects can hold a family's history across sessions.

**Proposal.** Inherited blades are **narrative opportunities**: provenance, debts, lodge connections, a veteran's memory. They have no explicit mechanical representation.

- **Function:** create a narrative opportunity.

### 5. Ceremony and sport are institutional

Templar swords exist inside a commandery's rules and parades. Fencing foils exist inside university teams and athletic clubs.

**Proposal.** Access to these objects means access to the **institution**: membership, drill, instruction. The sword matters less than the lodge or club behind it.

- **Function:** create a narrative opportunity; knowledge dependency.

### 6. Do not import later myths

**Proposal.** In content guidance, avoid:

- switchblade panic (1958 law);
- sword canes as everyday accessories;
- trench knives as gang weapons;
- the racist razor caricature.

## Item evaluations

Each entry is a qualitative summary along the dimensions in the brief: reliability, portability, versatility, durability, environmental suitability, social appropriateness, accessibility, maintenance, cost, knowledge needs, institutional dependence and narrative consequence. "Function" says what the item does in play, if anything.

| Item (records) | Summary along the dimensions | Function |
|---|---|---|
| **Pocketknife** (0001-0010) | Reliable, highly portable and versatile. Durable, but needs sharpening. Socially neutral to respectable. Universally accessible and cheap (35 cents to $2.35). No knowledge needed. Lawful. | No explicit mechanical representation. Small tells of trade give information. |
| **Official scout knife** (0006) | As a pocketknife, plus institutional association with the scouts. $1.50 postpaid. | No explicit mechanical representation; can signal a scout background. |
| **Hunting / sheath knife** (0011-0014) | Reliable and versatile outdoors. Less portable in the city: a sheath on the belt is visible. Appropriate in camp, conspicuous in town. $2-3.50. | Enable an action outdoors (camp, game, rope). Changes circumstances if worn in the city. |
| **Automatic-opening knife** (0015) | A novelty mechanism; reliability unverified. Pocket-sized. $2.28 by mail. Not specially regulated in 1927. | No explicit mechanical representation; period-correct colour. |
| **Trench knife, surplus** (0018, 0019) | Durable. Awkward to carry. A conspicuous war relic. Cheap as surplus in 1920. Its knuckle guard raises the possession ban. | Narrative opportunity (veteran, souvenir). Changes circumstances if carried. |
| **Bayonet** (0020) | A heavy, single-purpose household souvenir. | Narrative opportunity only. |
| **Dagger, dirk, stiletto** (0022) | Concealable, but with no ordinary use. Socially and legally suspect when carried, because intent is easy to infer. Uncommon at retail; in Chicago a dirk needed a police purchase permit under the 1914 ordinance, and daggers and stilettos could not be displayed for sale. | Changes circumstances (escalation, legal exposure). |
| **Straight razor** (0024) | Grooming tool. Needs strop, hone and skill (knowledge). Lawful. | Default: no explicit mechanical representation. Never use it to mark a group. |
| **Dress and antique swords** (0025, 0026) | Unwieldy and unportable. Kept at home. Inherited. | Narrative opportunity. |
| **Fraternal swords** (0027-0029) | Ceremonial. Depend entirely on the lodge. Appropriate only in ritual and parade. | Narrative opportunity; institutional access. |
| **Fencing equipment** (0031) | Depends on a club or university and on instruction. Needs a mask. Genteel. | Knowledge or background; reduce uncertainty in sport scenes only. |
| **Sword cane** (0032) | Rare and expensive curiosity, with a legal intent risk. | Narrative opportunity (a collector, a mystery). Keep it rare. |
| **Blackjack, knuckles, slungshot** (0033-0035) | Contraband by possession. Cheap but illegal to buy. Possession itself is a legal liability. | Changes circumstances: legal jeopardy, police reaction, labor-dispute and gangland colour. |
| **Ice pick, cleaver, hatchet** (0036-0038) | Household and trade tools, everywhere. Cheap. | No explicit mechanical representation. They enable actions as tools (ice, meat, firewood). |
| **Machete** (0030) | Rare in Chicago. | None. |

## Questions for the owner (canon and mechanics)

1. Should the intent rule (knives lawful, contraband blunt weapons not) be adopted as a general principle for how the game frames weapon legality in 1927 Chicago? This needs coordination with the firearms workstream's proposals.
2. Should police blackjacks appear in canon? Evidence is lacking, and the statute's text gives no officer exemption.
3. Content guidance: the razor caricature, and how press-reported violence is portrayed in published adventures.
4. Fraternal orders: whether real orders (Masonic Templars, Odd Fellows, Knights of Columbus) appear by name in game text, given the art ban on real emblems.
