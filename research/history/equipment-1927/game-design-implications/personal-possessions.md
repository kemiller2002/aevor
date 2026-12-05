# Game design implications: personal possessions

Workstream `personal-possessions` (PER). **Everything here is a proposal for the designers. None of it is a rule, and none of it sets a statistic.** It follows Aevor's design documents:

- Equipment should mainly change circumstances and give information rather than add modifiers.
- Roleplay is declarative.
- The game is built for long-running campaigns (`design/campaign-first-play.md`), so possessions should keep their meaning across many sessions.

Historical claims are cited by record ID in [`../registry/records/personal-possessions.json`](../registry/records/personal-possessions.json).

## 1. Overall proposal

Most personal possessions should have **no explicit mechanical representation**. In 1927 they were ordinary, and their importance is what they say about the person.

Possessions should earn table time in four ways:

1. **They give information** when found, searched or noticed. Examples: gold-stamped names on wallets, engraved watches, a dated diary, a matchbook from a venue, a national bank note naming its bank.
2. **They change circumstances.** Examples: a broken pair of spectacles, the only key to a desk, a check that leaves a bank record where cash would leave none.
3. **They create narrative opportunities.** Examples: a pawned heirloom watch, a returned rosary, a violin brought from Europe.
4. **They impose a light resource constraint** only where money genuinely limited 1927 life. A $6.98 wristwatch cost about two days' unskilled wages (EQ-PER-0018; SRC-PER-008).

There should be no encumbrance or consumable bookkeeping for blades, tobacco, ink or matches.

**Campaign note.** In a long campaign the same possessions recur. A character's watch, pen or Bible accumulates history: repairs, engravings, pawn tickets. A light "possession history" note on the character sheet would serve this better than item statistics. (Adopted direction, OD-GDI-03: possessions that gain history are kept in a campaign ledger; `design/equipment-and-possessions.md` §2.)

## 2. Evaluation by item group

**Key to the action column:**

| Code | Meaning |
|---|---|
| EA | enable an action |
| CC | change circumstances |
| RU | reduce uncertainty |
| GI | give information |
| RC | impose a resource constraint |
| NO | create a narrative opportunity |
| — | no explicit mechanical representation |

| Group (records) | Reliability / durability / maintenance | Portability / environment | Social appropriateness and knowledge | Cost and institutional dependence | Proposed role |
|---|---|---|---|---|---|
| Paper money and coins (0001, 0003) | Valid indefinitely; old notes stayed valid after 1929 | Pocket; wet notes survive | Rolls of large bills are conspicuous | Cash needs no institution | —; GI (note kind, bank names) |
| Checks, money orders (0009, 0010) | Depend on the bank or post office | Paper | Checks signal middle-class standing | Bank account (uninsured in 1927) or post office | CC (paper trail), NO |
| Bill fold, coin purse, key case, money belt (0004–0007) | Leather lasts years | Pocket | Name stamping identifies the owner | Under $3 | GI when found; CC for theft (money belt) |
| Keys (0008) | — | Pocket | Possession implies trust | Issued by landlord or employer | EA (authorised access only); NO. No bypass mechanics from this workstream |
| Handbags, underarm purse, brief case, music case (0011–0014) | Durable | Carried; leather suffers in rain | Strongly gendered and occupational | $0.49–$15 | GI when searched; social signal; storage. No capacity bookkeeping |
| Pocket, railroad, strap and bracelet watches (0016–0019) | Must be wound daily; repair takes weeks by mail | Pocket or wrist; water is a hazard (inferred) | Class, age and occupation signals | $5–$53; days to weeks of wages | RU for timing; GI (engraving); RC for purchase; NO (pawn, inheritance) |
| Pipes, tobacco, cigars, cigarette cases (0020–0023, 0026–0027) | Consumables | Pocket | Cigar price marks means; a pipe can be a character's habit, but no recurring character has one in canon | Cheap | —; GI (traces, brand-type) |
| Matches and lighters (0024, 0025) | Matches fail when wet (general knowledge); lighters need fuel and flints | Pocket | Lighters were a minor luxury | Matches near-free; lighters $0.79–$4.69 in 1928 | EA (make fire or light); matchbooks GI (where someone has been) |
| Razors and toiletries (0028–0037) | Blades dull; strops and hones maintain them | Kit for travel | Self-care norms; cosmetics signal age and modernity | Cheap | —; a packed kit GI (planned absence). Straight razor is not a weapon here |
| Spectacles, magnifier (0038, 0039) | Breakable; replacement needs an optician | Rain and breakage | Studious or older signal | Optician as institution (inferred) | Accessibility: loss or breakage CC; magnifier RU for close detail |
| Umbrella, walking stick (0040, 0041) | Ribs break | Weather | Gendered styles | Cheap | — or CC (weather comfort); stick as mobility aid. Sword cane belongs to edged-weapons |
| Fountain pen, pencil, diary, calling cards (0042–0045) | Pen needs ink; nib can fail | Ink runs when wet; pencil does not | Literate, clerical and professional signals; calling-card etiquette | Cheap to moderate | GI (diaries, notes); NO (leaving a card); pencil preferable in rain |
| Membership, lodge and union cards (0046) | Unverified | Pocket | Community belonging | The issuing institution | NO, plus possible social access. Await evidence |
| Bible, rosary, prayer book (0047, 0048) | Durable; heirloom | Pocket | Religious identity. Treat respectfully | Cheap | NO only. **Never a supernatural or protective mechanic** |
| Playing cards, instruments (0051–0055) | Instruments need strings and care | Harmonica pocketable; others carried | Leisure, youth, and musicians' occupation | Cheap to moderate | EA (play, perform) without numbers; NO |
| Photographs, letters (0056) | Fragile | Pocket | Intimate | — | GI, NO |
| Sewing and mending supplies (0057) | — | Home or travel | Thrift, mostly women's unpaid work | Cheap | —; maintenance as fiction |

## 3. Specific proposals

1. **"What's in the bag or wallet" as an information move.** Searching or being shown a person's possessions should return period-specific clues: a name stamp, an identification card, a calling card, a matchbook, a pawn ticket, a dated diary entry. The records list what was physically there to find.
2. **Time is local and approximate.** Most people knew the time from a pocket watch they wound themselves, and some had none at all. A railroad watch or a nurse's second-hand watch reduces uncertainty about exact time (EQ-PER-0017, EQ-PER-0019). Treat this as information, not a bonus.
3. **Gendered carrying is a social reality, not a limit on players.** A woman carrying papers in an underarm purse rather than a brief case is historically grounded (EQ-PER-0012). Present it as texture and choice, never as a penalty.
4. **Money friction.** Use the wage table in the dossier (section 2) so that buying a watch, a violin outfit or a good pen feels like a decision for a wage-earning character. Installments ($4 down, $4 a month) and charge accounts are the period ways to stretch a budget. Pawnshops are plausible but unverified.
5. **Visible anachronism avoidance.** Item art and descriptions should follow the register's "do not show" list. That list is cheap to apply and protects immersion.
6. **Religious objects.** Adopted direction (OD-EQ-16, OD-GDI-09; `design/equipment-and-possessions.md` §8): they are personal and narrative only and grant no power, protection or detection. In artwork, a personal devotional object worn or carried by a character of that faith may appear, shown generically and respectfully; ritual and sacred objects of living traditions stay excluded, and a scene in a real place of worship needs the owner's sign-off (ART-ORIG-016, ART-ORIG-017).
7. **Recurring-character canon.**
   - RC-02's matchbooks, RC-05's fountain pens, RC-11's deck of cards, and the canonical spectacles and walking stick are canon.
   - The historical records here can supply period detail for scenes.
   - They change nothing about those characters.

## 4. Items that should have no explicit representation

- Coins and notes (OD-GDI-02 decided against a money total: money is means and standard of living plus obligations)
- Combs
- Bob pins
- Toothbrushes
- Shaving gear
- Handkerchiefs
- Tobacco
- Cigars
- Blades
- Ink
- Hair nets
- Mending supplies

These appear in description and art only, unless a scene turns on them.

## EQB-007 additions (EQT-060)

Proposals only, following the owner-approved direction in `design/equipment-and-possessions.md`. No statistics.

- **Travelers' cheques and letters of credit (EQ-PER-0062)** change the circumstances of travel: funds are available away from home, and each cashing leaves a signature and a serial number. Proposed as a credential on the sheet when a character travels with one; the paper trail is a narrative opportunity.
- **A professional's instrument (EQ-PER-0072, -0073)** is assumed occupational kit (OD-GDI-04) and may be a signature possession; a pawned instrument is an obligation in the ledger. An amateur's instrument is texture.
- **Lunch kit, alarm clock, hair nets, sanitary napkins, chewing tobacco, ink and leads (EQ-PER-0063 to -0070)** have no mechanical representation; they belong to the GM's description list above.
- **Games, toys and sporting goods (EQ-PER-0071, -0075 to -0080)** enable play and set scenes; a missing chip colour or a name in a glove can give information.
