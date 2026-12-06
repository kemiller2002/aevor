# EQT-086: Batch EQB-008 check and integration

**Date.** 2026-12-06.

**Integrator.** One agent, which did not write the research.

**Scope.** Integrate the six EQB-008 research folders, none of which edited the registry:

| Task | Folder |
|---|---|
| EQT-080 | `professional-fees/eqb008/` |
| EQT-081 | `verification-eqb008/` |
| EQT-082 | `character-profiles/eqb008/` |
| EQT-083 | `thin-areas-eqb008/` |
| EQT-084 | `luxury-goods/personal/` |
| EQT-085 | `luxury-goods/lifestyle/` |

The work had five parts:

- spot-check the sources;
- assign real IDs and apply the proposals;
- merge the register candidates;
- link the character profiles;
- update the summary documents.

**Status.** This is an integration check, not an independent review. Every record added is `reviewStatus: unreviewed`. Nothing is committed.

**Owner documents.** [owner-decisions.md](../owner-decisions.md) and `design/equipment-and-possessions.md` were not edited. Findings that bear on them are listed under "For the owner" below.

**Scripts.** The scripts are in the session scratchpad, `eqt086/`, and are not part of the repository:

- `load.py`
- `ids.py`
- `integrate.py`
- `registers.py`
- `stats.py`
- `readmes.py`
- `execsum.py`

Each rebuilds its output from the files at git `HEAD`, so a run can be repeated.

## For the owner

These findings conflict with, or qualify, decisions already taken. They are recorded in the registry and the registers as evidence. The decisions themselves are unchanged.

### 1. Fortune telling: conflicts with OD-GDI-07 and OD-EQ-15

**What the decisions say.** Paid fortune telling is lawful commerce in Chicago, subject to fraud law. No city provision was found. The state position is open (UQ-148).

**What EQB-008 found, from EQT-081, read in the sources.**

- **State act.** An Illinois act in force from 1 July 1917 (Criminal Code ch. 38 par. 273) made money-taking an offence for:
  - fortune telling;
  - card reading;
  - palmistry;
  - clairvoyancy;
  - astrology;
  - seership or spirit mediumship.
- **Penalties.** A fine of up to $500, and up to $200 for advertising.
- **Exemptions.** Ministers and Spiritualist mediums.
- **City provisions.** The 1922 Chicago code had fortune-telling sections, ss. 2629-2631. The Corporation Counsel called their validity "extremely doubtful" in 1925 and again on 1 May 1926, and told the police to book under the state act (SRC-SEC-060).

**Where it is recorded.**

- the `legalConsiderations` of EQ-CER-0001, -0011, -0013, -0014, -0015, -0042 and -0043, each with a SRC-SEC-060 citation;
- UQ-148, now answered;
- MIS-178.

**Effect.** The decision's factual premise ("no city provision found; state position open") no longer holds. Whether play keeps fortune telling as lawful commerce is the owner's call.

### 2. Knives: tension with OD-GDI-07

**What the decision says.** Concealed carry of any knife is an offence in Chicago.

**What EQB-008 found.** The Corporation Counsel read the ordinance's catch-all in 1928 as reaching only weapons "primarily intended and used to inflict injury upon human beings". On that reading, ordinary hunting knives are weakly inferred to fall outside it.

**Why it is only a tension.** Section 1248 names knives explicitly. The 1928 reading may narrow only the catch-all words.

**Where it is recorded.** UQ-001, as a narrowing.

### 3. Blackjacks: tension with OD-EQ-13 and the police "personal kit" default

**What the decision says.** Police do not carry blackjacks by default, but one may be part of a character's personal kit.

**What EQB-008 found.** Section 1 of the 1925 Illinois act banned carrying or possessing a blackjack outright. No peace-officer exemption to s. 1 was read. Section 4's exemption covers concealed pistols.

**Effect.** A blackjack in an officer's personal kit may have been unlawful under state law. This is not established, because the exemptions were not read in full.

**Where it is recorded.** UQ-001.

### 4. Carry permits: consistent with the decisions, one correction made

The 1925 act had no carry permit. *People v. Sheldon* (1926; SRC-ARM-037) quotes s. 4, which exempted only:

- peace officers;
- certain railroad and express employees, on duty.

This agrees with the decisions.

**Records changed.**

- **EQ-SEC-0037**, the carry licence, is no longer `contradicted`. It is now `strongly-inferred`, with `chicagoAvailability: not-available`.
- **CP-006** had said a "discretionary licence" existed. That is corrected.
- **UQ-002** is answered in substance.

### 5. Unresolved conflict: when the 1925 act took effect

- *People v. Sheldon* gives 1 July 1925.
- EQ-SEC-0037 gives 3 July 1925.

Both dates are noted on the record. Neither was confirmed from the session laws.

### 6. Schema gap: rule E010

The validator's rule E010 allows `existedIn1927: no` and classification `anachronistic` only for `comparative` records, which are post-1927. A pre-1927 item that no longer existed in 1927 cannot be marked that way, for example the 1919 carry licence, repealed in 1925.

EQ-SEC-0037 therefore keeps:

- `existedIn1927: unknown`;
- classification `unverified`;
- `chicagoAvailability: not-available`.

Its basis explains why. A schema value for "superseded before 1927" would fix this. That is a schema decision for the owner.

### 7. Taxonomy: no `dining` subcategory

EQT-084 proposed a `dining` subcategory. The taxonomy has none. The sterling flatware and the china (EQ-DOM-0069 and -0070) were filed under `furniture`, the nearest existing subcategory.

A `tableware` subcategory could be added later. That is the owner's decision and is not urgent.

## 1. What was checked

Prices and figures were traced to the source, mostly on archive.org page images. The method was the same each time:

1. Locate the line in the hOCR.
2. Crop the page image.
3. Read the digits on the image.

Case law was read in the full opinions from the static.case.law case files.

| Source | Claim checked | Result |
|---|---|---|
| *Chicago Tribune*, 6 Feb 1927, 1400 Lake Shore Drive advertisement (EQT-085) | Equities $3,300 to $18,760, assessments $56-319 | Top equity is **$18,700** on the image. Corrected in the record, price and `economicContext` text. |
| *Saturday Evening Post*, 22 Jan 1927, Victor advertisement (EQT-085) | Socket-powered radio-phonograph at $1,000 list | Confirmed |
| *Chicago Tribune*, 6 Nov 1927, used-car list (EQT-085) | Used Lincolns $450-4,500 | Confirmed. The seller, Triangle Automobile Company, is now named on PR-TRN-0102 and -0103 and in SRC-TRN-073. |
| *Motor Age*, 27 Jan 1927, Chicago show price table (EQT-085) | Lincoln $4,700-5,500; Pierce-Arrow, Packard, Stutz, Locomobile; Rolls-Royce "do not quote list prices" | Confirmed |
| *Statistics of Income for 1927* (IRS PDF text layer; EQT-085) | 378,858 Illinois returns; 994 at $100,000 or more; 24 at $1,000,000 or more; 246,639 from Chicago | Confirmed |
| *Chicago Tribune*, 8 Aug 1927, fur sale (EQT-084) | Mink and ermine prices | Confirmed |
| *Chicago Tribune*, 16 Jun 1927, Lebolt & Co. (EQT-084) | Rings $325 to $25,000; bracelets to $16,000 | Confirmed |
| *Chicago Tribune*, 12 Jan 1927 (The Fair) and 13 Mar 1927 (Mandel rugs; EQT-084) | Hudson seal and rug prices, including the Sarouk | Confirmed |
| EQT-084 *Tribune* identifiers | Archive.org identifiers checked against metadata | **25 identifiers had a doubled year** (`per_chicago-daily-tribune_1927-1927-…`) and resolved to nothing. Corrected to `…_1927-…` before integration. |
| *Chicago Tribune*, 28 Oct 1927, Yellow Cab advertisement (EQT-083) | 25 cents for the first fifth of a mile, 10 cents for each further two-fifths | Confirmed |
| *Chicago Tribune*, 16 Mar 1927, Mandel mourning hats (EQT-083) | $15 to $20 | Confirmed |
| *Daily Worker* (Chicago), 21 Jan 1924, p. 4 (EQT-083) | Firemen bought uniforms, helmets and rubber coats; $9 or $10 for trousers | Confirmed |
| *Weinstein v. Lotsoff*, 232 Ill. App. 566 (1924; EQT-083) | $490.90 funeral; $265 casket | Figures confirmed. **The judgment was reversed and remanded (14 Apr 1924).** That is now noted on SRC-DOM-040, PR-DOM-0055 and -0056, and EQ-DOM-0068. |
| *Cocot v. Board of Commissioners*, 273 Ill. App. 75 (1933), and the 1915-16 bail case (EQT-080) | Public defender from 1 Oct 1930; $26,420 appropriation; $15/$25/$250 counsel-fee clause; $75 for $1,500 bail | Confirmed |
| *Homiletic and Pastoral Review*, Sept 1928, Hansen advertisement (EQT-082) | Cassock $30-45; confessional cloak $45-65 | Confirmed |
| *Crops and Markets*, July 1927, p. 247 (EQT-082) | Illinois hired farm labour $44 / $56 a month; $2.30 / $2.90 a day | Confirmed on the image |
| *Publishers' Trade List Annual* 1927 (EQT-082) | Breasted, *Ancient Records of Egypt*, $22.00 the set | Confirmed. The OCR reads 42.00 and the image 22.00, so the proposal is right. |
| V.L.&A. 1926 catalogue, leaf 22 (EQT-081) | White Flyer trap $7.50 (G1297) | Confirmed. $4.10 is the F.O.B.-factory price of a barrel of targets. |
| *Smith v. Illinois Bell*, Plaintiff's Exhibit 8 (EQT-081) | Residence $3.75 for 75 messages; two-party $2.75; business $4.00 | Confirmed |
| Chicago Corporation Counsel opinions (archive.org volumes 14 to 16) and the Illinois legislative history (EQT-081) | Fortune-telling opinions of 1925 and 1926; 1917 act; dates | Confirmed |

No proposed figure was found to be fabricated. The corrections above were the only ones needed.

The validator raised E013 (a documented price cannot be `unverified`) on four prices, so their confidence was raised:

- **PR-DOM-0077 to -0079, school tuition, OCR only.** Raised to `weakly-inferred`.
- **PR-TRN-0106.** Raised to `strongly-inferred`.

## 2. Changes made to the proposals

**Merges and duplicates.**

- **Source merge.** EQT-084 and EQT-085 both cited the *Chicago Tribune* of 13 March 1927. EQT-085's SRC-DOM-NEW-3 was merged into **SRC-DOM-042**. No other proposed URL duplicated an existing source, so no new W001 was raised.
- **No equipment records merged.** Possible duplicates were checked and kept apart:
  - **Luxury records and their ordinary counterparts.** The luxury fur, the precious-metal cigarette case, first-class passage and the radio-phonograph are linked to their counterparts by proposed relationships.
  - **McCaa apparatus.** EQ-PRO-0062 is a different make and user from EQ-PRO-0022.
  - **Chain lunchroom.** EQ-DOM-0067 is a type within EQ-DOM-0061. It is linked by a new relationship, REL-DOM-0062 (`alternative-to`).

**Subcategories mapped to the taxonomy.**

| Folder | Proposed | Used |
|---|---|---|
| EQT-084 | `dining` | `furniture` (see "For the owner", item 7) |
| EQT-083 | `restaurants` | `restaurant` |
| EQT-083 | `money-and-documents` | `money-and-wallets` |
| EQT-083 | `mourning` | `accessories` |
| EQT-083 | `cash-transport` | `professional-services` |

**Edits to existing records, 368 logged.** The main ones:

- **V.L.&A. corrections (EQT-081).** Nine corrections:
  - PR-ARM-0043: $4.10 → $7.50.
  - PR-ARM-0048: $0.20 → $0.10.
  - PR-ARM-0068: $1.15 → $1.75.
  - PR-EXP-0044: $16 → $15.
  - PR-EXP-0046: low end $12 → $11.
  - PR-EXP-0053: $1.25-1.50 → $1.00-2.00.
  - PR-EDG-0069: low end $2.25 → $1.79.
  - PR-EDG-0070: $3.50 for 6-8 in. → $3.25 for 5-8 in.
  - PR-PRO-0038: page corrected to p. 75.
- **Other V.L.&A. updates.** Tighter locators on the 73 confirmed prices. SRC-EXP-003 is now `pages-read`.
- **Detective licensing changed from 1937 to 1933 everywhere.** The act was approved on 26 June 1933 and amended in 1937. Changed in:
  - EQ-SEC-0036 (description, legal note, basis and citation);
  - AV-SEC-0015;
  - the SRC-SEC-006 limitations;
  - CP-006;
  - ANA-034, MIS-055 and the UQ-075 line;
  - living documents: [security-and-investigation/README.md](../security-and-investigation/README.md), [occupational-equipment/README.md](../occupational-equipment/README.md), the [executive summary](../executive-summary.md) and the [character-profiles README](../character-profiles/README.md).

  Earlier review files and research folders were left as they are, as records of their time.
- **EQ-SEC-0037, the carry licence.** Rewritten as set out under "For the owner", items 4 to 6.
- **Communications.**
  - The Illinois Bell rates are on the telephone records.
  - EQ-COM-0072 (private drivers) is now `strongly-inferred`, from the 1926 Corporation Counsel opinion on Motor Vehicle Act s. 26.
- **Fortune-telling records.** The seven occult and ceremonial records listed under "For the owner", item 1.
- **CP-001 `economicContext`.** It now opens with the 1927 Illinois income distribution (SRC-ECO-049 added).

**Folder text not edited.** Two research-folder READMEs still give figures corrected during integration:

- EQT-085's README still gives $18,760; the registry has $18,700.
- EQT-084's markdown files still use the doubled-year identifiers.

Both are left as the researchers' records. The registry is authoritative.

## 3. IDs assigned

Provisional `-NEW-n` IDs were replaced by the next free IDs at `HEAD`, folder by folder in task order.

| Task | IDs |
|---|---|
| **EQT-080** | SRC-SEC-048 to -059<br>PR-SEC-0052 to -0063<br>REL-SEC-0075 to -0077<br>SRC-MED-052, -053<br>PR-MED-0067 to -0071 |
| **EQT-081** | SRC-COM-047 (Smith v. Illinois Bell), -048<br>PR-COM-0078 to -0084<br>SRC-SEC-060 (Corporation Counsel opinions)<br>SRC-ARM-037 (People v. Sheldon)<br>SRC-DOM-034 (Pickett v. Kuchan) |
| **EQT-082** | SRC-CHP-012 to -014<br>CP-025 to CP-028<br>SRC-CLO-020, -021; EQ-CLO-0076 (cassock); PR-CLO-0095 to -0099<br>SRC-COM-049, -050; EQ-COM-0098 (discharge certificate); REL-COM-0094<br>SRC-OCC-038; PR-OCC-0079 to -0082<br>SRC-PER-021; EQ-PER-0081 (books); PR-PER-0106 to -0110<br>SRC-TRN-063; EQ-TRN-0082 (railroad pass); REL-TRN-0065 |
| **EQT-083** | EQ-CLO-0077 (mourning); PR-CLO-0100<br>SRC-COM-051, -052; EQ-COM-0099 (PBX); AV-COM-0014; REL-COM-0095<br>SRC-DOM-035 to -041; EQ-DOM-0066 to -0068; PR-DOM-0055 to -0059; AV-DOM-0022; REL-DOM-0049 to -0052<br>SRC-OCC-039; EQ-OCC-0073, -0074; PR-OCC-0083 to -0085; AV-OCC-0010; REL-OCC-0087, -0088<br>EQ-PER-0082 (pay envelope); REL-PER-0053<br>SRC-PRO-033; EQ-PRO-0062 (McCaa); PR-PRO-0056; REL-PRO-0037 to -0039<br>SRC-SEC-061 to -065; EQ-SEC-0071 (Brink's); PR-SEC-0064; AV-SEC-0019; REL-SEC-0078, -0079<br>SRC-TRN-064 to -066; PR-TRN-0089 to -0092; REL-TRN-0066 |
| **EQT-084** | SRC-CLO-022 to -037; EQ-CLO-0078 to -0082; PR-CLO-0101 to -0120; AV-CLO-0010, -0011; REL-CLO-0044 to -0050<br>SRC-PER-022 to -029; EQ-PER-0083, -0084; PR-PER-0111 to -0123; AV-PER-0011; REL-PER-0054 to -0056<br>SRC-DOM-042 to -047; EQ-DOM-0069 to -0071; PR-DOM-0060 to -0067; AV-DOM-0023; REL-DOM-0053 to -0055<br>SRC-TRN-067 to -069; EQ-TRN-0083; PR-TRN-0093 to -0095; REL-TRN-0067 |
| **EQT-085** | SRC-TRN-070 to -075; EQ-TRN-0084 to -0086; PR-TRN-0096 to -0110; AV-TRN-0019; REL-TRN-0068 to -0072<br>SRC-DOM-048 to -051 (its 13 March *Tribune* is SRC-DOM-042); EQ-DOM-0072 to -0076; PR-DOM-0068 to -0079; AV-DOM-0024; REL-DOM-0056 to -0061<br>SRC-COM-053; EQ-COM-0100; PR-COM-0085 to -0087; AV-COM-0015; REL-COM-0096 to -0098<br>SRC-ECO-049 |
| **EQT-086** | REL-DOM-0062 |

**Totals added.**

| Kind | Added |
|---|---:|
| Equipment records | 34 |
| Sources | 93 |
| Price observations | 127 |
| Availability observations | 11 |
| Relationships | 48 |
| Character profiles | 4 |

**Profile links.**

- **Records registered for EQB-007's open possessions.** CP-003's working library is EQ-PER-0081, CP-011's pass is EQ-TRN-0082 and CP-018's discharge certificate is EQ-COM-0098.
- **Possessions added from the folders' `profile-links.md`.** To CP-001, CP-002, CP-007 (a note), CP-009, CP-019 (a note) and CP-024. CP-001 also gains a North Shore house variation.
- **CP-005's notes.** Gain the Peoria fee schedule and a downstate x-ray fee bill.
- **CP-006.** Corrected, as described in section 2.
- **Possession totals.** 1,004 possessions, 996 linked. Eight have no record:
  - CP-014's hired man, who is a person, not equipment;
  - three of CP-025's possessions;
  - one of CP-026's;
  - three of CP-028's.

## 4. Registers

| Register | Before | After | New entries | Existing entries updated |
|---|---:|---:|---|---|
| Anachronisms | 109 | 114 | ANA-110 (bondsman's licence, 1931), ANA-111 (public defender before 1 Oct 1930), ANA-112 (horse-drawn fire engines), ANA-113 (Spaulding & Co. name), ANA-114 (no federal luxury tax) | ANA-024, -034, -040, -044, -047, -053, -062, -104 (automat narrowed: the company existed about 1917-25; status in 1927 unresolved) |
| Misconceptions | 176 | 189 | MIS-177 to MIS-189. MIS-NEW-2 (Hudson seal) was folded into MIS-009, now directly documented. | MIS-009, -024, -055, -069, -070, -080, -083, -105, -125, -148, -173, -174 |
| Unresolved questions | 261 | 286 (16 priority 1) | UQ-262 to UQ-286, in a new §22 "Batch EQB-008". The priority 1 summary is now §23. | 39 entries |

**Unresolved questions answered.**

- Answered: UQ-088 (Bell rates), UQ-148 (fortune telling, with the conflict noted) and UQ-254.
- Answered in substance: UQ-002 and UQ-003.

**Candidates folded into existing questions.**

- EQT-080 Q2 into UQ-241.
- The last horse-drawn run into UQ-126.
- Hotel rates into UQ-168.
- The Sargent check into UQ-015.

**Candidates files.** Each folder's `register-candidates.md` is marked "Merged (EQT-086, 2026-12-06)".

## 5. Documents updated

- **[executive-summary.md](../executive-summary.md).**
  - New §1.4 on EQB-008.
  - All counts.
  - Confidence and availability tables.
  - Known weaknesses.
  - §3, finding 5 (carrying and detectives).
  - §7 owner flags.
  - §8 gaps and next batches.
  - §9 asset counts.
- **[research-status.md](../research-status.md).** An EQB-008 row and the totals.
- **[research-queue.md](../research-queue.md).** EQT-080 to EQT-086 marked done, with criteria and gaps.
- **[research-log.md](../research-log.md).** A 2026-12-06 entry.
- **[historical-economics.md](../historical-economics.md).** New §2.14, with pointers to:
  - the fees;
  - Illinois hired-farm wages;
  - Bell and taxicab rates;
  - luxury prices;
  - the 1927 Illinois income distribution.

  SRC-ECO-049 is added to §5.
- **[equipment-relationships/README.md](../equipment-relationships/README.md).** An EQB-008 counts paragraph.
- **[character-profiles/README.md](../character-profiles/README.md).**
  - Header counts.
  - Rows for CP-025 to CP-028.
  - The unregistered-items paragraph.
  - Sources.
  - New §8.
- **Workstream README header counts.** Clothing, communications, domestic and institutional, occupational equipment, personal possessions, protective equipment, security and investigation, transportation, medical and scientific, and firearms.
- **1933 fixes and a V.L.&A. erratum.**
  - security-and-investigation and occupational-equipment READMEs: changed to 1933.
  - survival-and-expedition README: compass and toboggan prices.
  - [EQT-067-review.md](EQT-067-review.md) §6.3: erratum for §2 row 7, the White Flyer trap.

## 6. Final counts and validation

**Registry, `HEAD` → now.**

| Kind | `HEAD` | Now |
|---|---|---|
| Equipment records | 945 (926 active) | 979 (960 active, 19 merged) |
| Sources | 564 | 657 |
| Price observations | 933 | 1,060 (1,056 documented, 988 directly documented) |
| Availability observations | 193 | 204 |
| Relationships | 776 | 824 (464 documented, 360 inferred) |
| Character profiles | 24 | 28 |

**Price types now.**

| Price type | Count |
|---|---:|
| Mail order | 546 |
| Retail | 285 |
| Fee | 79 |
| Wage | 53 |
| Consumable | 23 |
| Wholesale | 23 |
| Rental | 14 |
| Estimate | 12 |
| Licence | 10 |
| Secondhand | 8 |
| Military surplus | 4 |
| Maintenance | 2 |
| Repair | 1 |

**Equipment confidence, all records.**

| Confidence | Records |
|---|---:|
| directly-documented | 498 |
| independently-corroborated | 242 |
| strongly-inferred | 157 |
| weakly-inferred | 61 |
| unverified | 21 |
| contradicted | 0 |

**Chicago availability, all records.**

| Value | Records |
|---|---:|
| documented | 338 |
| inferred | 536 |
| unknown | 71 |
| not-available | 34 |

**Other measures.**

- **Temporal class.** 884 primary, 74 supporting, 21 comparative.
- **Isolated active records.** 165.

**Validator.**

- `validate`: `15 workstream files, 0 errors, 39 warnings`.
- `build`: exit 0.
- `build --check`: `15 workstream files, 0 errors, 39 warnings`, exit 0.

The 39 warnings are the same set as at `HEAD`. EQB-008 added no warning, including no new W013.

## 7. Open

**For the owner.** The flags at the top of this file:

- fortune telling;
- knives;
- blackjacks;
- the 1925 act's date in force;
- the E010 schema gap;
- an optional `tableware` subcategory.

**For research.**

- The 1925 act's exemptions to s. 1, which decide the blackjack question.
- The printed session laws, to settle 1 or 3 July 1925.
- UQ-262 to UQ-286, and the remaining OCR-only prices in EQB-008's own *Tribune* and trade-press readings.

**For review.** EQT-087, the queued record-level review, should include EQB-008. This integration check was not independent.
