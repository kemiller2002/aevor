# Package C answers: law and city government (EQT-093, batch EQB-009)

Status: 2026-12-06. Historical research, not approved rules or canon. Nothing here edits the registry, the shared registers or `character-profiles.json`; proposed changes are in [proposed-registry-changes.md](proposed-registry-changes.md), sources in [sources.md](sources.md), new register candidates in [register-candidates.md](register-candidates.md).

Scope: the 33 questions of Package C in [../../r1-work-plan.md](../../r1-work-plan.md) (P1 0, P2 18, P3 15). Law is reported historically and descriptively only. Nothing here gives operational weapon, concealment or evasion detail.

Labour time uses the project benchmarks: NICB unskilled male $24.13 a week = 49c an hour; Illinois male factory average $31.12 a week.

## Summary

| Verdict | Count | P2 | P3 | Questions |
|---|---|---|---|---|
| Answered | 10 | 3 | 7 | UQ-022, UQ-042, UQ-178 (P2); UQ-038, UQ-039, UQ-043, UQ-083, UQ-146, UQ-208, UQ-266 (P3) |
| Partly answered | 10 | 8 | 2 | UQ-008, UQ-040, UQ-054, UQ-078, UQ-109, UQ-142, UQ-192, UQ-270 (P2); UQ-034, UQ-237 (P3) |
| Narrowed | 4 | 3 | 1 | UQ-033, UQ-076, UQ-166 (P2); UQ-185 (P3) |
| Still open | 9 | 4 | 5 | UQ-187, UQ-194, UQ-199, UQ-257 (P2); UQ-044, UQ-144, UQ-256, UQ-262, UQ-271 (P3) |
| **Total** | **33** | **18** | **15** | P1: none in this package |

Access shorthand: **OCR** = excerpt-read from archive.org OCR text; **image** = the printed page image was read and the figures checked against it; **CAP** = full opinion text from the Caselaw Access Project static files (full-text-read of that opinion).

Method notes (for re-use):

- Council journals vols 102, 103 and 104 (`proceedingsofcit102chic`-`104chic`) were searched as whole OCR text with whitespace collapsed. Page images were fetched from `archive.org/download/<id>/page/n<N>_w1600.jpg`. The hOCR page index is sometimes off by one or more leaves (vol. 103: printed p. 5866 is leaf n1343, not n1344).
- Case law: the Caselaw Access Project volume zips `static.case.law/ill/290-365`, `ill-app/210-290`, `ind/190-205`, `ind-app/80-95` were downloaded and indexed (28,395 opinions) and searched by regular expression. Indiana and Illinois only; no southern reporters.
- Full-text search: archive.org FTS API. Exact-phrase queries in quotation marks are unreliable in this API (they often match the connecting words only); hit lists were checked by eye.

---

## UQ-008 Pawnbroking and the secondhand clothing trade (P2)

**Verdict: partly answered (no change this pass).**

No new evidence. The city code provisions already recorded stand; nothing found shows an amendment or a fee change in 1926-27.

Searches tried:
- Council vols 102-104, whitespace-collapsed regex `pawn ?broker`: vol 104's 1927-28 index has one pawnbroker entry, a 2 July 1923 order marked "Filed"; vol 102 has only second-hand and junk dealer sections (ss. 3526-3527).
- FTS `pawnbrokers AND interest AND ordinance AND collection:pub_chicago-daily-tribune AND year:[1926 TO 1928]`: 4 hits, none relevant.
- *Illinois Crime Survey* for pawnshop records: only a recommendation that a state bureau collect pawn reports (about p. 371).

Best remaining route: Corporation Counsel opinions `chicagocorporationcounsel1872-1984` (files opcorca0011-0017), "pawnbroker" and "loan"; Tribune news for practice.

## UQ-022 Weapon types in Chicago homicides and assaults, 1926-27 (P2)

**Verdict: answered (homicides). Assaults are not covered.**

Evidence: *Illinois Crime Survey* (1929), ch. XIII "Homicide (in Cook County)", Arthur V. Lashly. Table 2, p. 603, "Homicides 1926, 1927, classified by modes of killing", Cook County coroner's records. Read from the rotated page image (leaf n638; the OCR of the table is garbled). Registered source SRC-ARM-008.

| Mode | Murder 1926 | Murder 1927 | All homicides 1926 | All homicides 1927 |
|---|---|---|---|---|
| Shot | 242 | 235 | 340 | 347 |
| Cut or stabbed | 45 | 52 | 63 | 71 |
| Struck by blunt instrument | 17 | 18 | 22 | 19 |
| Poisoned | 3 | 3 | | |
| Beaten in fight | 4 | 2 | | |
| Automobile | | | 149 | 150 |
| **Total** | **380** | **380** | **739** | **699** |

Other rows of the same table: killed by police 43 (1926) and 46 (1927), all shot. Justifiable homicide: shot 46 and 58, cut 9 and 13.

Text, p. 608 (OCR):
- Of murders, 63.68% were shot and 11.84% cut or stabbed in 1926; 61.84% and 13.68% in 1927.
- Gun murders were 77.31% (1926) and 73% (1927) of murders other than by automobile.
- Gang killings were 30.6% (1926) and 24% (1927) of gun murders.

Footnote, p. 608 (OCR):
- Carrying concealed weapons was a misdemeanor; it was a felony for those convicted of listed crimes within five years.
- There were 9 felony prosecutions in 1926.
- Municipal court misdemeanor prosecutions were 1,358 (1926) and 1,710 (1927), up 47% from 1924 to 1927.
- Some judges discharged defendants on search-and-seizure grounds or where the weapon was in a car.

Limits:
- Knife and razor are not separated; the only category is "Cut or Stabbed".
- The figures are for Cook County, not the city alone.
- Assaults (non-fatal) are not tabulated by weapon in this chapter.

Visual note: the period evidence supports showing the revolver or pistol as the dominant murder weapon, and the knife or razor as a real but much smaller share (about one murder in eight).

Game-design note (proposal only): if adventure violence draws on a "what weapon was used" table for 1927 Chicago, these proportions are the documented base rate. No mechanics are implied.

## UQ-033 Illinois machine-gun law before 1931 (P2)

**Verdict: narrowed.**

- No reported Illinois case on machine-gun possession appears before *People v. McMahon*, 359 Ill. 97 (1934; CAP). That opinion cites "Smith's Stat. 1933, chap. 38, par. 414a" (possession of a machine gun), with no enactment date.
- FTS found a New York recommendation by Governor Roosevelt (1931), which is not Illinois, and the Uniform Machine Gun Act of the Commissioners on Uniform State Laws (1932).
- Inference: the Illinois act came between 1928 and 1933. It is strongly inferred that Illinois had no machine-gun statute in 1927; the 1925 deadly weapons act (UQ-042) governed concealed carry of firearms generally.

Searches tried:
- FTS `"machine gun bill"` with the Tribune filter, 1927-31: 1 irrelevant hit.
- FTS `"possession of machine guns"` 1925-32; `"machine gun law" AND illinois`; `"machine guns" AND emmerson` 1931; `"machine gun act" AND illinois` 1931-40.
- CAP regex `machine gun` and `par\. 414` across ill 290-365.

Best remaining route: *Laws of Illinois* 1931 and 1933 (HathiTrust; library request REQ-HATHI-IL).

## UQ-034 Alderman Toman's 1926 orders on firearm advertising and silencers (P3)

**Verdict: partly answered.**

Council Journal, 3 November 1926, vol. 103 (OCR, about character offset 703543, Twenty-third Ward):
- Toman's orders were headed "Proposed Enactment of Legislation to Prohibit the Sale of Periodicals Advertising Firearms" and "Proposed Legislation to Prohibit the Use of 'Silencers' on Firearms".
- Both were referred to the Committee on Judiciary.
- They asked for state legislation, not a city ordinance.

The outcome at Springfield is unknown.

Context only, from UQ-039: the Canadian Criminal Code of 1927 let the Governor in Council require permits for sound-muffling devices by proclamation. This is described as law only.

Searches tried:
- FTS `silencers AND springfield AND bill` with the Tribune filter, 1927: 2 irrelevant hits.
- CAP regex `silencer`: 0 hits.

Best remaining route: *Journal of the House/Senate of Illinois* 1927 index (HathiTrust).

## UQ-038 Text of the 1926 Uniform Firearms Act draft (P3)

**Verdict: answered (in summary; not the verbatim text).**

Evidence: Charles V. Imlay, "The Uniform Firearms Act", *American Bar Association Journal* 12:11 (November 1926), pp. 767-769 (`sim_aba-journal_1926-11_12_11`; OCR).

What the act provided:
- **Approval:** the Commissioners approved it at the 1926 Denver conference.
- **Model:** it follows the licence-to-carry model of the United States Revolver Association act, not a licence to purchase. That model was already adopted in North Dakota, New Hampshire, California and Indiana.
- **"Pistol or revolver":** a barrel under 12 inches.
- **Armed crime:** an added penalty for a crime of violence committed while armed; being armed is prima facie evidence of intent.
- **Disqualification:** persons convicted of a crime of violence may not own a pistol.
- **Carry:** the ban on carrying without a licence extends to vehicles. Licences to carry go to applicants of good character who show need.
- **Sales:**
  - no delivery to minors under 18 or to persons believed to be convicted;
  - no delivery on the day of purchase;
  - the purchaser's identification is preserved;
  - dealers are licensed.
- **Other offences:** false information in applying is forbidden. Altering identifying marks is forbidden, with possession of an altered arm prima facie evidence.
- **Other provisions:**
  - existing licences are revoked;
  - antiques are exempt;
  - local ordinances are superseded;
  - penalties are left blank for each state.

The ABA Journal of November 1927 reports that the act was brought up for reconsideration.

Not done: the verbatim text in the Commissioners' *Handbook* for 1926.

## UQ-039 Canadian firearms law in force in 1927 (P3)

**Verdict: answered.**

Evidence: Criminal Code, Revised Statutes of Canada 1927, c. 36 (archive.org `1927-criminal-code`, OCR, pp. about 698-700). Statutory history in the margin: 1913 c. 13; 1919 c. 46; 1920 c. 43; 1921 c. 25.

| Section | Provision |
|---|---|
| s. 115 | Possessing or carrying an offensive weapon for a purpose dangerous to the public peace: up to five years. |
| s. 116 | Openly carrying weapons in public so as to cause terror: fine of $10-$40. |
| s. 118(1)(a) | Without a permit (Form 76), having on the person (except in one's dwelling house, shop and like places) or carrying concealed a pistol, revolver, sheath knife, bowie knife, dagger, stiletto, metal knuckles, skull cracker or other concealable offensive weapon. Summary conviction, up to $100 and/or three months. |
| s. 118(1)(b)-(c) | Selling or lending such weapons, or firearms or airguns, only to a permit holder. The seller records the sale, mails a duplicate to the permit's issuer and endorses the permit. |
| s. 118(1)(e) | An alien may not possess any pistol, revolver, shotgun, rifle, firearm, ammunition or offensive weapon without a permit. |
| s. 118(2) | Permits are issued by Royal Canadian Mounted Police or provincial police officers, magistrates, sheriffs, chief constables and others, for up to 12 months, to applicants of good character. |
| s. 118(4) | Power to extend permit requirements by proclamation, including to sound-muffling devices. |
| s. 118(6) | Peace officers' search power. |
| s. 119 | No pistol or airgun to be sold to a minor under 16: $50. |
| s. 125 | Exemptions for soldiers and police. |

Comparison: Canada required a permit to *carry* concealable weapons, knives included, and permits for *aliens* to possess any firearm. Illinois (1925) banned blunt weapons outright and restricted sales to aliens, but had no state carry permit.

## UQ-040 Indiana firearms law in 1927 (P2)

**Verdict: partly answered.**

- **The act:** Indiana Acts 1925, ch. 207 (p. 495), Burns 1926 §8012 ff. (CAP).
- **Armed crime:** committing or attempting a crime while armed with a pistol without a permit is a separate felony. *Guetling v. State*, 199 Ind. 630 (1927), applies it to assault; *Alderson v. State*, 201 Ind. 359 (1929).
- **Intent:** under §8025 Burns, being so armed is prima facie evidence of intent (*Powers v. State*, 204 Ind. 472 (1933)).
- **ABA Journal, September 1925** (`sim_aba-journal_1925-09_11_9`, pp. about 596-598, OCR):
  - Indiana's 1925 act follows the licence-to-carry model;
  - the permit to carry is issued by the circuit court clerk on an application signed by two freeholders;
  - pistol advertising placards visible from outside a shop are forbidden, as in North Dakota;
  - sales have an age limit (the age is unclear in the OCR).

Open: dealer licensing and sales-record details from the act's own text.

Best route: *Laws of Indiana* 1925 ch. 207 (HathiTrust), or Burns 1926.

## UQ-042 Illinois deadly weapons act amendments, 1923 and 1927 (P2)

**Verdict: answered.**

- **The law in force in 1927** was "An Act to revise the law in relation to deadly weapons" (Laws 1925, p. 339).
  - It expressly repealed the 1919 act (Laws 1919, p. 431). Any 1923 amendment of the 1919 act was therefore moot by 1927.
  - *People v. Saltis*, 328 Ill. 494 (20 April 1927; CAP) upheld s. 4.
- **No 1927 amendment.** *People v. Forsyth*, 339 Ill. 381 (1930; CAP) still cites "Laws of 1925, pp. 339, 340; Cahill's Stat. 1927, p. 882; Smith's Stat. 1927, p. 943".
- **First later amendment found:** the act of 29 June 1931, which added s. 2a (*People v. Davies*, 350 Ill. 48 (1932); CAP).
- **The 1925 act**, as summarized in *People v. Borgeson*, 335 Ill. 136 (1929) (registered as SRC-ARM-009/SRC-EDG-040):

| Section | Provision |
|---|---|
| s. 1 | Carrying, possessing, selling, loaning or giving away a blackjack, slung-shot, sand-club, sand-bag, metal knuckles or bludgeon is banned. Carrying or possessing a dagger, dirk, billy, dangerous knife, razor or stiletto *with intent to use it unlawfully* is banned. |
| s. 2 | Retail dealers keep a register of sales of concealable firearms. |
| s. 3 | No sale of concealable firearms to aliens or to minors under 18. |
| s. 4 | Concealed carry of firearms, with exceptions. |
| s. 5 | Penalty up to $300 and/or one year. |
| s. 6 | Felony for those convicted of listed crimes within five years. |
| s. 7 | Right to keep a firearm in the home or place of business. |
| s. 9 | Repeal clause. |

Labour time: the s. 5 maximum fine of $300 = 612 hours at 49c (12.4 weeks of NICB pay; 9.6 weeks at the Illinois factory average).

Consistent with the owner's ruling of 2026-12-06 (blackjacks: no officer exemption found) and with OD-GDI-07 (no sales of concealable firearms to non-citizens).

## UQ-043 Criminal Code s. 56 and knife display (P3)

**Verdict: answered (as law).**

- *People v. Borgeson*, 335 Ill. 136 (1929) held that the 1919 act, and then the 1925 act, repealed by implication the carrying and displaying-weapons portions of Criminal Code s. 56 (fine up to $100). Followed in *People v. Malega*, 255 Ill. App. 474 (1930; CAP).
- On that reading, s. 56 knife display was not good law in 1925-27.
- **Inconsistency in the later cases:** *People v. Davies*, 354 Ill. 168 (1933; CAP) still treats displaying a pistol as a s. 56 violation (Smith's Stat. 1933, ch. 38 par. 56). Recorded, not resolved.
- No reported 1925-27 prosecution for knife display under s. 56 was found.

Searches tried: CAP regex `(section 56|par\. 56).{0,300}(knife|display|exhibit)` across ill 290-365 and ill-app 210-290: two opinions, *People v. Horan*, 293 Ill. 314 (1920) and *Borgeson*.

## UQ-044 Trench knives and the knuckles ban (P3)

**Verdict: still open. Accept as unknown (GM grey area), as the work plan's fallback allows.**

Searches tried: CAP regex `trench knife|knuckle.{0,20}knife|knife.{0,40}knuckle` in ill 290-365 and ill-app 210-290: no case.

The 1925 act banned "metal knuckles" outright (s. 1) and named no combination knife. Whether a knuckle-guard trench knife counted is not documented.

## UQ-054 Illinois Occupational Disease Act enforcement (P2)

**Verdict: partly answered.**

- **The act:** Occupational Diseases Act of 1911 (Cahill ch. 48 ¶185 ff.).
- **Damages and remedy:**
  - The 1921 amendment of s. 15 was held invalid: *Kelley v. St. Louis Smelting & Refining Co.*, 307 Ill. 367 (1923).
  - s. 15 was rewritten in 1923 (Laws 1923, p. 351). It gave damages up to $10,000 for wilful violation of s. 1.
  - Workers in the occupations of s. 2 were compensated through the Industrial Commission under Workmen's Compensation Act procedure, as their exclusive remedy.
  - This was upheld in *Zurich General Accident & Liability Ins. Co. v. Industrial Commission*, 331 Ill. 576 (1928), a Cook County lead-poisoning case against the Union Battery Co.
- **Enforcement:**
  - Under ss. 11-12 the State Department of Factory Inspection enforced the act. Inspectors could order protective devices, and the department prosecuted (*Vallat v. Radium Dial Co.*, 360 Ill. 407 (1935)).
  - *Parks v. Libby-Owens-Ford Glass Co.*, 360 Ill. 130 (1935) held s. 1 too vague to support damages.
- **Chicago suits found:**
  - *Jadlowski v. Swift*, 241 Ill. App. 610 (1926);
  - *Whittington v. National Lead* (lead poisoning);
  - *Jannusch*, 249 Ill. App. 1 (1928; metal polishing, tuberculosis);
  - *Montagne* and *May* (sandblasting, silicosis; $12,500).

Open: how often Chicago inspections and prosecutions happened.

Best route: Illinois Department of Labor annual reports (Factory Inspection division), 1926-28.

## UQ-076 Police call boxes in 1927 (P2)

**Verdict: narrowed.**

- **Boxes:** the Mayor's annual message (3 November 1926, vol. 103, about p. 4559; OCR) reports 55 combined fire-alarm and police telegraph boxes added in 1926, with 60 to 75 more proposed.
  - Council orders place police patrol boxes at specific corners, e.g. N. Laramie and Belmont, E. 82nd and St. Lawrence, S. Hamlin and W. 32nd.
- **1927 appropriation (vol. 103, OCR):**
  - Bureau of Fire Alarm and Police Telegraph (Department of Gas and Electricity): 25 telegraph repairers at $3,600 and 15 assistants at $3,120.
  - Police Signal Division: 115 patrolmen as operators at $2,350 (rising to $2,500) and 10 at $1,990/$2,140 (p. 5193; already PR-OCC-0065).
- **Vollmer's assessment:** *Illinois Crime Survey*, ch. VIII "The Police (in Chicago)", August Vollmer, pp. 367-368 (OCR).
  - Teletype linked the stations.
  - But the desk sergeant "has no means at the present time of communicating with the man on the beat".
  - He recommended signal lights or horns and police alarm boxes.
  - This is consistent with the owner's setting default of no radio dispatch.

Still open: the total number of boxes, the required call-in interval, and whether citizens held keys.

Best route: Chicago Police annual report 1927 (REQ-CPD).

## UQ-078 Professional licensing: physicians, nurses, barbers (P2)

**Verdict: partly answered.**

- **Physicians:**
  - Medical Practice Act approved 25 June 1917 (*People v. Love*, 298 Ill. 304; CAP).
  - Licences were issued by the Department of Registration and Education.
- **Barbers:** BLS Bulletin 370, *Labor Laws of the United States* (May 1925), Illinois barbers' act (Ill. Rev. Stat. ch. 16b; OCR):
  - examination fee $3;
  - three years as apprentice, at barber school or in practice;
  - a certificate of registration;
  - the board furnished "a card or an insignia bearing the seal of the board", to be posted "in a conspicuous place in front of his working chair";
  - renewal on or before 1 July each year for $1;
  - sanitary rules.
  - The barbers' act was amended by Laws 1923, p. 165 (beauty shops; *Banghart v. Walsh*, 339 Ill. 132 (1930)).
- **Nurses:** only the "State Board of Examiners of Registered Nurses" is named (*Green v. Black*, 352 Ill. 623).

Labour time: barber's examination $3 = 6.1 hours at 49c; annual renewal $1 = 2.0 hours.

Visual note: a barber's framed or posted card with the board's seal at each chair is documented by statute.

Open: physician and nurse licence fees and the form of their certificates.

Best route: Department of Registration and Education annual report 1927; *Illinois Medical Journal* 1927.

## UQ-083 Weights-and-measures inspection (P3)

**Verdict: answered.**

- **1926 work:** Mayor's annual message (vol. 103, about p. 4560, OCR), figures for 1926:
  - 89,448 inspections of scales, measures and weighing machines;
  - 11,728 inspections of pumps and automatic measuring devices;
  - 8,394 taximeter inspections; total 109,570;
  - 8,257 stores visited;
  - fines of $2,515 in 550 cases;
  - inspection fees of $74,799.05.
  - Recent ordinance amendments covered coal reweighing, liquid measures, and sand and gravel measures.
- **1927 appropriation** (vol. 103, pp. 5209-5210, OCR):

| Post | Pay |
|---|---|
| Inspector of Weights and Measures | $5,000 |
| Chief deputy | $3,600 |
| Deputies | 15 at $2,280; 5 at $2,160; 5 at $2,040; 5 at $1,920 |
| Taximeter inspectors | 2 at $2,280 (already PR-TRN-0080) |
| Department total | $92,170 |

Labour time: a deputy at $2,280 a year = $43.85 a week, 1.8 times the NICB unskilled wage.

## UQ-109 Narcotics and syringes (P2)

**Verdict: partly answered (syringe half answered by strong inference; the 1927 Harrison Act regulations remain open).**

- **Illinois syringe law came much later.** Hearings of the Senate Judiciary Subcommittee on Improvements in the Federal Criminal Code, "Illicit Narcotics Traffic", part 9 (Chicago, November 1955; `sim_united-states-congress-hearings-prints-and-reports_november-21-and-2-1955`, OCR).
  - A Chicago Police statement lists as a new step "the enactment of a new law by the Illinois State Legislature governing the sale, possession, or exchange of hypodermic syringes, needles". The law required sellers to keep records and to have prescriptions.
  - It is cited as "Pars. 192.33 ... 192.37, Illinois Revised Statutes, passed July 11, 1955". The appendix lists it as "Hypodermic Syringes and Needles (New)".
  - It is therefore strongly inferred that Illinois did not restrict retail sale of syringes in 1927.
- **Harrison Act:** no 1927 change to the federal registration and order-form rules was found in this pass. EQ-MED-0067 (1919 regulations) stands.

Searches tried:
- FTS `hypodermic AND syringe AND illinois AND sale` and variants, which led to the 1955 hearing.
- FTS `Harrison AND physician AND carrying AND "narcotic drugs"`: only 1915-1920 material.
- CAP regex `hypodermic (syringe|needle)s?.{0,80}(sell|sale|prescri)`: nothing relevant.

Best route: Treasury Regulations No. 35 as revised (1927 or later editions; HathiTrust), and the *United States Daily* 1927 for amendments.

Game-design note (proposal only): under the owner's narcotics ruling, syringes appear as ordinary medical supplies, with no procurement or dosing detail.

## UQ-142 The Chicago Police Bureau of Identification (P2)

**Verdict: partly answered.**

- **Landesco:** *Illinois Crime Survey*, Part III, John Landesco, "Organized Crime in Chicago", pp. 1062-1063 (OCR).
  - About 60,000 persons a year were brought to the Bureau of Identification.
  - Prints of persons with no previous record were kept a year and then discarded.
  - Registration was at the arresting officer's discretion.
  - Arrests by the sheriff, federal officers and suburban police escaped the bureau.
  - Exchanges with other states fell short of expectation; Chiefs of Detectives Shoemaker and Stege were the exceptions.
- **Washington:** *Crime Survey*, p. 582 (OCR): many Illinois police departments used the Department of Justice Division of Identification and Information in Washington.
- **Staff:** the 1927 appropriation lists an Identification Division of five posts (SRC-OCC-027). These are not the whole working staff; patrolmen were assigned to the bureau out of the lump sum.

Open: the total staff, and whether Chicago itself routinely sent cards to Washington in 1927 (the survey says many Illinois departments did, not Chicago specifically).

## UQ-144 The Illinois notary statute (P3)

**Verdict: still open.**

Searches tried:
- CAP regex `notary public.{0,200}(bond|seal)` and `notary public.{0,200}bond|bond.{0,100}notary` (ill 290-365, ill-app 210-290): 27 opinions, all quoting jurats or acknowledgments; none states the notary's bond amount, seal rule or fees.
- FTS `"notaries public" AND illinois AND bond AND seal`: 19th-century session laws and modern manuals only.

Best route: Cahill's *Illinois Revised Statutes* 1927, ch. 99 (Notaries) (HathiTrust; REQ-HATHI-IL).

## UQ-146 Changes to prescription Form 1403 (P3)

**Verdict: answered.**

- **Form 1403** was still the prescription blank in 1927.
- **T.D. 3939, 16 October 1926**, modified s. 1412 of Regulations 60 (approved 14 March 1924).
  - Physicians must not name the druggist on the prescription; that space is left blank.
  - Sources: *Boston Medical and Surgical Journal* 195:17 (21 October 1926), p. 839 (OCR); also reported in *JAPhA* November 1926 and the *United States Daily* 30 October 1926 (search results only).
- **Order of 26 October 1928** (Bureau of Prohibition, Commissioner Doran) amended Regulations 2, ss. 1710 and 1712 (*New England Journal of Medicine* 199:19, 8 November 1928; OCR):
  - blanks printed in duplicate with stubs;
  - duplicate stubs sent monthly to the Administrator;
  - blanks used in serial order;
  - books delivered only on written request, in person or by registered mail.
  - This is after 1927.

Prop note: a 1927 Form 1403 has a blank druggist line.

## UQ-166 Chicago building code on fire safety (P2)

**Verdict: narrowed.**

- **The code:** the building code was Chapter XVII of the Chicago Municipal Code of 1922.
- **18 May 1927 ordinance** (vol. 104, pp. 256-257, OCR; source SRC-SEC-036) amended s. 521, para. B:
  - in new fireproof buildings, banquet halls, ballrooms, society and lodge halls up to 900 seats on any floor need at least two interior stairways and one stairway fire escape;
  - combined width is 18 inches per 100 persons;
  - drill halls are also covered.
- **Waivers:** the Council waived fire-escape requirements at 900 N. Michigan Avenue (one fire escape until more storeys are added; vol. 103, about p. 5134).
- **Exhibitions:** vol. 102 has an exposition-building ordinance on exits and fire escapes.

Open: sprinkler and standpipe requirements as in force in 1927.

Best route: *Chicago Municipal Code of 1922* ch. XVII (the repository's `municipal-code-1922` work) plus the vols 102-104 amendments.

## UQ-178 Illinois small-loan law (P2)

**Verdict: answered.**

- **The act:** Small Loans Act, approved 14 June 1917, in force 1 July 1917 (Cahill ch. 74 ¶27 ff.).
  - Lenders of $300 or less needed a licence from the Department of Trade and Commerce, with a bond and an annual fee.
- **Rate cap:** 3½ per cent a month on unpaid balances.
  - *Snite v. New York Central R. Co.*, 262 Ill. App. 269 (1931); its OCR reads "3%".
  - The rate is confirmed as "three and one-half per cent per month" in *Snow v. Anderson*, 270 Ill. App. 453 (on a 1926 note) and *Stricklin*, 280 Ill. App. 580 (1935).
  - Charging more than 7 per cent a year without a licence was unlawful.
  - Wage assignments had to be in writing.
- **Example:** Chicago Legal Loan Co. lent $234 at 3½% a month in 1933 (*Wolman v. Raphael*, 278 Ill. App. 172).
- **Borrowers:** Robinson and Stearns, *Ten Thousand Small Loans* (1930): Black borrowers formed a higher share of Chicago licensed-lender borrowers than of the population.

Labour time: a $100 loan at the cap costs $3.50 a month (7.1 hours at 49c) or $42 a year (1.7 weeks of NICB pay).

## UQ-185 Gaps in the amendment check of the 1922 code (P3)

**Verdict: narrowed.**

- **Coverage:** vol. 102 covers 7 April - 22 July 1926; vol. 103 covers 3 November 1926 - 6 April 1927 (pp. about 4441-5976).
- **The gap:**
  - the regular meeting of 15 September 1926 (journal p. 4414) and other meetings between 22 July and 3 November 1926 are in neither archive.org volume;
  - archive.org has vols 100-109, and no item covers the gap;
  - the 1926-27 index is not online. The vol. 104 index (1927-28) has only a 2 July 1923 pawnbroker order marked "Filed".
- **Result:** a whitespace-collapsed regex for amendments to ss. 1240-1269 (weapons), 2904-2922 and 3497-3502 in vols 102-103 found none.

Best route: the printed Council Journal 1926-27 at the Municipal Reference Library (REQ-MC1922).

## UQ-187 Patrolmen and sworn strength in 1927 (P2)

**Verdict: still open.**

- The 1927 appropriation gives patrolmen only as a lump sum ($11,460,000).
- *Financial Statistics of Cities* 1927 (`bwb_T4-APT-517`) has no police-employee table.
- The *Crime Survey* gives no total for the Chicago force. It does give the Illinois State Highway Police: 1 chief, 12 sergeants, 142 patrolmen and 6 mechanics.

Best route: Chicago Police annual report 1927 (REQ-CPD). Under the owner's police defaults, no number should be invented.

## UQ-192 The Illinois Civil Rights Act, 1911-1927 (P2)

**Verdict: partly answered.**

Reported cases, 1922-27 (CAP):
- *Brown v. Owl Drug Co.*, 233 Ill. App. 648 (1924; Chicago municipal court; abstract only). Reversed with a finding of fact.
- *Dudley v. Inglaterra Amusement Co.*, 238 Ill. App. 638 (1925; Winnebago County; abstract). Reversed and remanded.
- *Pickett v. Kuchan*, 323 Ill. 138 (1926; registered SRC-DOM-034):
  - a Canton theatre refused a Black woman a main-floor ticket on 16 April 1925;
  - $70 damages were upheld;
  - the act was held valid as to theatres;
  - the penalty was $25 to $500 (Smith's Stat. 1925, p. 883).
- Earlier: *White v. Pasfield* (1918), a bathing pool.

Labour time: the *Pickett* award of $70 = 143 hours at 49c (2.9 weeks of NICB pay).

Open: the amendment history from 1911 to 1927.

Best route: *Laws of Illinois* index (HathiTrust).

## UQ-194 How dealers applied the 1925 ban on sales to aliens (P2)

**Verdict: still open. Accept as unknown (dealer practice varied), as the work plan's fallback allows.**

Searches tried: CAP regex `alien.{0,100}(pistol|revolver|firearm)` across ill 290-365, ill-app 210-290 and the Indiana volumes: 0 hits. Earlier deadly-weapons searches for UQ-042 found only *Borgeson*'s description of s. 3; there was no prosecution.

Consistent with OD-GDI-07: the ban is a setting fact.

## UQ-199 Rail travel south: Pullman berths, separate coaches and touring bands (P2)

**Verdict: still open.**

Searches tried:
- FTS `"separate coach" AND pullman AND 1927`: 7 hits, none relevant.
- FTS `"Jim Crow car" AND pullman AND berth AND Cincinnati`: Pullman scrapbooks and timetables only.
- CAP regex `Jim Crow|separate coach` (Illinois and Indiana only): one Illinois opinion, 280 Ill. App. 168 (1935), mentions *McCabe v. Atchison, T. & S. F. Ry.*, 235 U.S. 151 (1914) on the Oklahoma separate-coach law.

*McCabe* is a lead for the Pullman question; it was not read here.

Best route:
- the state codes of Kentucky, Tennessee and Mississippi (HathiTrust);
- *McCabe* (CAP `us/235`);
- the Pittsburgh Courier 1927 on archive.org, searched issue by issue for "Pullman";
- the Chicago Defender (ProQuest; not online here).

## UQ-208 Illinois hunting licences in 1927 (P3)

**Verdict: answered.**

USDA Farmers' Bulletin 1550, *Game Laws for the Season 1927-28* (August 1927; `sim_farmers-bulletin_1927-08_1550`; OCR), Illinois entry:
- "Nonresident citizen: Game, $10.50; fish, $1.25; resident citizen: Game, $1; fish, 50 cents."
- "Hunting licenses not issued to aliens, nor to minors under 16 without written consent of parent or guardian."
- "Issued by village, county, or city clerk."
- Owners, their children and resident tenants may hunt their own land without a licence.
- Sunday hunting was allowed in Illinois.

The bulletin's summary lists Illinois among states that increased licence fees in 1927. The game fees match the 1919 figures already recorded (PR-ARM-0044/-0045), so the increase was presumably in other licences.

The page image of the Illinois entry was not checked; the image checked at leaf n19 showed Indiana.

Labour time: resident $1 = 2.0 hours at 49c; non-resident $10.50 = 21.4 hours.

## UQ-237 Sanborn atlas subscription and correction service (P3)

**Verdict: partly answered.**

- **City correction service:** Council Journal, 6 April 1927, vol. 103, p. 5866 (leaf n1343; page image read). Bureau of Maps and Plats, requisition M-17 dated 3/14/27, Sanborn Map Co.: "Posting various volumes of Sanborn Atlases ... 666.00 Total". The city paid for the correction (posting) service.
- **Appropriation:** the 1927 ordinance has lines for installation and maintenance of Sanborn atlases (Committee on Buildings and Zoning, Fire Department, Bureau of Maps). Their amounts are scrambled in the OCR. The Sanborn Map Expert at $3,660 is already PR-COM-0073.

Labour time: $666 = 27.6 weeks of NICB pay; an institutional cost, not a private one.

Open: the private subscription price.

## UQ-256 A 1927 Illinois or Chicago bar fee schedule (P3)

**Verdict: still open.**

Search tried: FTS `"fee schedule" AND "chicago bar association"`. The phrase quoting failed (generic matches); the only relevant title was Abel, *American Lawyers* (1989), already used by EQT-086.

Best route: Chicago Bar Association *Record* 1924-32 and ISBA *Proceedings* 1924-29 (HathiTrust or the Chicago Bar Association library).

## UQ-257 Chicago detective agencies' charges to private clients (P2)

**Verdict: still open.**

Searches tried: CAP regex `detective agency|shadow(ing|ed)` (29 opinions) and `(detective|operative)s?.{0,150}\$ ?[0-9]+` (ill and ill-app). Results:
- *Komorowski v. Boston Store*: McGuire & White, $10 a day per store detective; already SRC-SEC-039.
- A Tully case: a detective asked $1,000 for reports.
- *Levinsohn v. Miller*, 251 Ill. App. 497 (1929) and *Olson v. North*, 276 Ill. App. 457 (1934) mention money spent hiring detectives, with no rate.
- Nothing on divorce shadowing rates or retainers.

Best route: Tribune classified "detective" advertisements 1926-28 (the OCR quality is poor); trade directories.

## UQ-262 Enactment year of the Illinois capital-case assigned-counsel fee limits (P3)

**Verdict: still open.**

Searches tried:
- The text of par. 754 is known only from *People v. Cocot* (1933; SRC-SEC-048).
- FTS `"indicted in a capital case"`: 0 hits.
- The *Crime Survey* is silent.

Best route: Cahill's statutes 1927 ch. 38 (HathiTrust; REQ-HATHI-IL).

## UQ-266 Child newspaper sellers in 1927 Chicago (P3)

**Verdict: answered.**

Nettie P. McGill, *Child Workers on City Streets*, U.S. Children's Bureau Publication 188 (1928), p. 56 (leaf n67; page image read). The book gives state laws as of 1 May 1928 and ordinances as of 1 January 1928.
- **State law:** Illinois had no specific street-trades law.
- **Chicago ordinance:**
  - girls under 18 may not sell or distribute newspapers, periodicals or other articles, or work as bootblacks or in other street trades;
  - there is no minimum age for boys. Under state law, though, a child under 10 selling articles on the street may be declared dependent;
  - night work was prohibited for boys under 14 between 8 p.m. and 5 a.m.
  - A footnote says the ordinance's requirement that boys 14-16 carry an employment certificate at night was out of date.
- **Related:** the book cites Wertheim, *Chicago Children in the Street Trades* (Juvenile Protective Association, 1917). The mayor's 1926 newsboy proclamation is in vol. 102.

Visual note: no newsboy badge or licence is documented for Chicago; newsgirls should not appear in 1927 Chicago street scenes.

## UQ-270 Illinois Bell operators' pay in 1927 (P2)

**Verdict: partly answered (1923 rate; 1927 rate open).**

- **Sloan testimony:** *Smith v. Illinois Bell Telephone Co.* record (`micro_IA40386007_0431`), testimony of Sloan, printed pp. 131-133 (leaves n757-759; page images read; registered SRC-COM-047).
  - The 1923 training cost was computed "on a weekly salary of $15 per operator"; the OCR wrongly reads $19.
  - Loop operators received $1.00 a week extra; 24% of operators worked in the Loop.
  - The wage scale in effect on 30 June 1923; 68 stations per operator.
- **Commission's Exhibit 21** (OCR), Chicago Division operators' wages:

| Year | Total |
|---|---|
| 1922 | $9,019,928 |
| 1923 | $9,778,186 |
| 1924 | $10,448,587 |
| 1925 | $10,959,435 |

- **Staff:** the traffic employees in the training study numbered 8,325. The net increase in operators was 510, 232 and 644 (1923-25).

Labour time: $15 a week = 62% of the NICB unskilled male wage and 48% of the Illinois male factory average. The comparison is with male benchmarks; operators were young women.

Open: the 1927 scale.

## UQ-271 Chicago cab drivers' pay or commission in 1927 (P3)

**Verdict: still open.**

- *Yellow Cab Co. v. Industrial Commission*, 315 Ill. 235 (SRC-TRN-066) gives no pay figure. It says only that the company's welfare department paid $10 a week, funded by employee payments.
- The Tribune want-ad OCR for "YELLOW CAB DRIVERS" (1927-10-05, 10-25, 11-07) is unusable.
- *Labor Clarion*, 5 February 1926 ($4.50 a day and no commission, or $4 a day plus 25%) is probably San Francisco and was not verified as Chicago.

Best route: page images of the Tribune want ads for those dates (the archive.org page images, read by eye).
