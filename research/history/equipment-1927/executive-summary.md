# Executive summary: equipment, material culture and personal possessions, 1927

Task EQT-036, batch EQB-004. Status: summary for the project owner, 2026-12-04. Historical research, not approved rules or canon. Every figure below is taken from a file in this directory or from the registry; the file is named where it matters.

## 1. What was produced

The program built a sourced knowledge base of what people in Chicago and the Great Lakes region wore, carried, used and could buy in 1927.

| Deliverable | What it contains | Where |
|---|---|---|
| Equipment registry | **660** equipment records (652 active, 8 merged into survivors), **426** sources, **580** price observations, **149** availability observations, **418** relationships, in 15 workstream files that validate with 0 errors (warnings include W015 for repeated relationships, added after this synthesis removed one duplicate) | [registry/](registry/), counts in [registry-summary.md](registry/registry-summary.md) |
| Encyclopedia chapters | 13 workstream dossiers, plus the wage and cost-of-living baseline, the price-reading guide and the acquisition guide | `*/README.md`, [historical-economics.md](historical-economics.md), [historical-prices/](historical-prices/README.md), [acquisition/](acquisition/README.md) |
| Character possession profiles | **20** profiles (CP-001 to CP-020), 620 possessions, 599 of them linked to registry records | [character-profiles/](character-profiles/README.md) |
| Shared registers | **84** anachronisms, **120** misconceptions, **182** unresolved questions (14 priority 1) | [anachronism-register.md](anachronism-register.md), [misconceptions-register.md](misconceptions-register.md), [unresolved-questions.md](unresolved-questions.md) |
| Artwork reference | 13 brief files and an index with a visual anachronism checklist and a policy audit | [visual-reference-briefs/](visual-reference-briefs/README.md) |
| Game design report | 13 workstream proposal files and a synthesis; proposals only | [game-design-implications/](game-design-implications/README.md) |
| Supernatural proposals | 5 proposals, kept outside the registry | [supernatural-proposals/](supernatural-proposals/README.md) |
| Dependency guide | How the 418 relationships connect objects, services and law | [equipment-relationships/](equipment-relationships/README.md) |
| Independent reviews | Two reviews covering all fourteen research workstreams, with resolution records. The synthesis files (profiles, registers, design report, brief index, this summary) are unreviewed. | [reviews/](reviews/) |

By time: 577 records are `primary` (in use in 1927), 63 `supporting` (older but still circulating) and 20 `comparative` (later; kept only to catch anachronisms, all listed in the anachronism register).

## 2. Method and evidence quality

**Method.** Each claim records what the source shows, where and when, and how sure the researcher is, on a fixed confidence scale ([research-methodology.md](research-methodology.md)). Existence is kept apart from availability: a record states separately whether the object existed, whether a Chicagoan could get it, and how common it was ([availability-methodology.md](availability-methodology.md)). Prices stay in 1927 dollars and are compared with documented wages, not with inflation calculators.

**Confidence of the 660 equipment records** ([registry-summary.md](registry/registry-summary.md)):

| Confidence | Records | Share |
|---|---:|---:|
| directly-documented | 293 | 44% |
| independently-corroborated | 188 | 28% |
| strongly-inferred | 104 | 16% |
| weakly-inferred | 52 | 8% |
| unverified | 22 | 3% |
| contradicted | 1 | under 1% |

Other measures from the registry files:

- **Chicago availability:** 196 `documented`, 370 `inferred`, 67 `unknown`, 27 `not-available`. Most Chicago availability is an inference from national evidence.
- **Source access:** 80 sources read in full, 90 by specific pages, 211 as excerpts or OCR text, 30 from search results only and 15 from catalogue records only.
- **Prices:** 577 of 580 observations are documented prices; 529 are `directly-documented`.
- **Character profiles:** 17 `weakly-inferred`, 3 `strongly-inferred` (patrolman, factory worker, railway employee).

**What the two independent reviews found.** A reviewer who had written none of the research re-fetched cited sources and checked them.

- **EQT-040** (priority 1 workstreams): 37 spot checks. 28 confirmed, 6 partly confirmed, 1 contradicted, 2 could not be accessed. No critical findings; 4 major, 15 minor, 5 observations. "No individual price or statistic was found to be misreported."
- **EQT-041** (priority 2 workstreams): 40 spot checks. 26 confirmed, 7 partly confirmed, 1 where the quotation was right but a ranking drawn from it was not, 2 not confirmed as worded, 3 could not be accessed, 1 not applicable. No critical findings; 3 major, 12 minor, 5 observations.

**What they fixed.** Both reviews found the same two systemic errors, and both were fixed:

1. **The Montgomery Ward catalogues read are Baltimore house editions, not Chicago editions** (R1-01, R2-01). Every Ward source now says so. Records whose Chicago availability rested only on mail order were lowered from `documented` to `inferred`, including records the reviews had not listed (20 more in the priority 2 pass alone). Some `ubiquitous` ratings based on catalogue pages were lowered to `common`.
2. **Workstreams compared prices with different wages**, several with one teamsters' local's $37.50–$46 scale or an unsourced $40 week (R1-03, R2-02). All now use the reference rates in [historical-economics.md](historical-economics.md) §4.1.

The reviews also found a missing 1914 Chicago ordinance covering bowie knives and dirks (R2-03, now added), a misdated submachine-gun price (R2-05), a misread expedition figure (R2-04) and an unsupported claim that Sears and Ward ran Chicago stores (R1-06). Eight duplicate records were merged, and conflicts over carry permits and driver licensing were reconciled ([research-log.md](research-log.md)).

**Known weaknesses that remain.**

- **Ward editions.** Whether the Chicago-house 1927 Ward catalogue had the same list prices is unverified. No 1927 Sears catalogue was read (UQ-014).
- **Mail-order inference.** 370 records rest on `inferred` Chicago availability. A national catalogue shows something could be ordered, not that Chicagoans owned it.
- **Inaccessible sources.** Library of Congress newspaper pages were blocked throughout, and HathiTrust blocked the 1922 Chicago Municipal Code. Claims that rest on them are unconfirmed, not wrong: a Black-owned clothing chain's advertisement (EQ-CLO-0046), a fur fashion show, the electric refrigerator's 1927 arrival (EQ-DOM-0018), the folding wheelchair (EQ-MED-0028) and the iron lung (EQ-MED-0036).
- **OCR digits.** Most text was read as OCR. Digits not checked against page images are flagged in the price notes.
- **Record-level review.** The reviews were spot checks. All 660 records still carry `reviewStatus: unreviewed`.
- **Thin areas.** Wages for many occupations are missing (section 8). 213 active records have no relationships yet.

## 3. Ten findings that matter most for 1927 Chicago

1. **Chicago moved by transit, not by car.** In a survey of 96,082 downtown patrons, 33.8% came by the L, 26.2% by street car, 19.5% by suburban train, 11.4% by motor coach and 8.0% by car. In 1924, 3% of regularly employed laborers' families had a car, against 78.2% of North Central farm families in 1922–24. Ford's new low-priced model appears only from December 1927. ([transportation/README.md](transportation/README.md) §2; EQ-TRN-0022 to -0026; [character-profiles/README.md](character-profiles/README.md) §3; ANA-048)
2. **Most equipment was access, not possession.** Breathing apparatus sat in rescue stations, X-rays in hospitals, fingerprint files in bureaus, the signal system with the city, and machines with employers. Tradesmen owned their hand tools; railroad men bought watches to a company standard; patrolmen were issued star and club. Ownership, more than the object, marked class. ([occupational-equipment/README.md](occupational-equipment/README.md) §2; [character-profiles/README.md](character-profiles/README.md) §3; [protective-equipment/README.md](protective-equipment/README.md) §2)
3. **Handgun law turned on concealability.**
   - Every law read targeted arms "of a size which may be concealed upon the person".
   - The 1925 Illinois act registered sales, barred sales to aliens and minors, and banned concealed carrying except by officers and certain employments.
   - Chicago's 1914 ordinance required a police purchase permit; whether it was still in force in 1927 is unverified (UQ-001).
   - The federal act of 8 February 1927 made concealable firearms unmailable from about 9 May 1927.
   - The big mail-order houses did not sell handguns to the public.
   - (EQ-ARM-0001; [firearms/README.md](firearms/README.md) §2; ANA-019; MIS-029)
4. **Carrying was illegal and common; the submachine gun was real but rare.** Chicago's municipal court heard 1,358 carrying prosecutions in 1926 and 1,710 in 1927. Cook County recorded 74 gang killings in 1926 and 56 in 1927. Machine guns entered gang warfare only a few months before April 1926. Police and detectives are associated with .38 revolvers and .32 automatics, not .45s. (EQ-ARM-0002, EQ-ARM-0028; MIS-031, MIS-032)
5. **Key licences did not exist yet.** There was no Illinois driver's licence until 1939 (EQ-TRN-0051) and no state private-detective licence until 1937; Chicago's $100 agency licence was struck down in 1915 (EQ-SEC-0036). The 1919 concealed-carry licence was repealed in 1925, and whether any permit existed in 1927 is contested (EQ-SEC-0037, the registry's one `contradicted` record). Chicago licensed drivers for hire (EQ-TRN-0052); whether private drivers needed a city licence is open (UQ-003). Wearing anything resembling the police star was an ordinance offence (EQ-SEC-0035).
6. **Communication was manual, wired and slow by modern standards.**
   - Most calls, emergencies included, went through an operator. Dial service did not cover the city until 1960, and there was no 911.
   - The telegram was the urgent written message: about 222 million in 1927.
   - Radio was booming but ran on heavy batteries. Plug-in operation needed add-on eliminators on 105–120 V, 60-cycle AC.
   - The Radio Act of 1927 reallocated every station on 15 June 1927.
   - ([communications/README.md](communications/README.md); EQ-COM-0002, -0003, -0016, -0020, -0024; ANA-040, ANA-067)
7. **Forensics was thin, distant and slow.** Illinois had no state identification bureau; fingerprint cards went by mail to the federal Division of Identification. Prisons still took Bertillon measurements. The coroner's chemist was the one fully competent scientific officer, and Chicago's crime laboratory dates from 1929. (EQ-SEC-0024 to -0034; ANA-032, ANA-037)
8. **Working-class homes were less equipped than films suggest.** Houghteling's 1924 survey of 467 laborers' families found 70.7% with electric light, 86.7% heated by stoves and 42.5% with bathrooms. 19.7% of laborers' families had a telephone in 1924. Radios, phonographs, washers and iceboxes came on easy payments 11 to 13% above cash. (EQ-DOM-0001, -0005, -0024; [domestic-and-institutional/README.md](domestic-and-institutional/README.md); [character-profiles/README.md](character-profiles/README.md) §3; MIS-085 to MIS-087)
9. **A price only means something against a named wage, and wages split by gender and race.**
   - Reference rates: NICB unskilled men $24.13 a week (49 cents an hour); Illinois male factory average $31.12; carpenters' scale $1.50 an hour. At the unskilled rate, a $22.65 Ward bed outfit was 46 hours' work.
   - Illinois women in manufacturing averaged 57.3% of men's earnings.
   - Half of Black laborers in Houghteling's survey earned under $1,200 a year, against 19.5% of white laborers.
   - ([historical-economics.md](historical-economics.md) §2.6, §2.10, §4.2; SRC-PER-007, SRC-ECO-009)
10. **Protective equipment protected less than its marketing claimed, and was often not worn.** Bureau of Mines tests found industrial dust respirators removed 5–33% of tobacco smoke. The war-surplus gas mask gave no protection against carbon monoxide; a Chicago fireman wearing one was overcome. Body armor in 1927 Chicago is mostly legend on the evidence found. Hard hats were not yet a Chicago sight. (EQ-PRO-0017, -0019, -0001, -0009; MIS-047, MIS-050; ANA-007)

Quick anachronism checks for writers and artists: paper money was the large size until July 1929 (EQ-PER-0001); no flashbulbs (EQ-COM-0057); no ballpoint pens (EQ-PER-0049); no hard hats on building sites; no zips on most garments (ANA-001). The full list is in the [anachronism register](anachronism-register.md).

## 4. What this means for game design (proposals only)

The [game design implications report](game-design-implications/README.md) synthesizes thirteen workstream proposal files. **No mechanics are approved.** Its main conclusions:

- Equipment in 1927 was mostly circumstance, access and record, so most of it needs no explicit representation in play.
- The decisive question about an object is usually "may I, and who will know?", not "how well does it work?".
- Paper trails (gun registers, telegram copies, carbons, prescription stubs, baggage checks) suit long campaigns.
- No workstream proposes a numerical modifier. Every alternative uses primitives the design already has: feasibility, circumstances, conditions, information and consequences.

Where a proposal conflicted with an approved design document, the report sided with the document: depletion as a stated condition rather than a clock; weapon kind constraining effect only as the frozen 0.1 baseline already says; the *Prepared Focus* card unchanged for 0.1 tests. The report relies on the campaign-first direction as a premise until it is recorded in `design/` (OD-EQ-19).

## 5. Artwork

The 13 brief files are original written descriptions for artists and reviewers, each tied to registry records. They are research for expanding production briefs, not production briefs, and they approve no artwork ([visual-reference-briefs/README.md](visual-reference-briefs/README.md)).

**Policy issues fixed** (ART-ORIG-015 and -016 in `docs/website/original-artwork-policy.md`): real product and company names removed from descriptive text (a camera brand, a refrigerator maker, the submachine-gun make, a pack maker, a plastics trade name, the sleeping-car company); "Red Cross-type" wording removed and the medical cabinet's cross made green; three unapproved invented business names removed; the esoteric society's headquarters renamed generically; insignia excluded from trophy helmets; "hidden under an overcoat" changed to "carried".

**Pending, with the owner:**

- Whether distinctive real-product silhouettes (the service pistol, imported pistols, the submachine gun, low-priced car types) count as marks: audit item R-1 and R-2, under OD-EQ-11 and OD-GDI-08.
- Devotional and religious objects in scenes (a storefront church, sacramental wine, household religious pictures, expedition scenes with real cultures): sign-off notes are in the briefs, and the decision is OD-EQ-06 within OD-GDI-09.
- `docs/art/in-world-names.md` has no approved names for gunmakers, cutlers, sporting-goods houses, telegraph, cab, dairy, oil or railroad companies, fraternal orders or tarot decks. Until there are some, those surfaces stay blank. The approved names still await the clearance search in queue task AEV-ART-FU-0005.
- Links to the production queue and ten candidate reference sheets are proposals only (index §6).

## 6. Supernatural proposals

Five proposals connect the mundane research to the existing cosmology drafts in `design/cosmology/` ([supernatural-proposals/README.md](supernatural-proposals/README.md)):

1. supernatural instruments are built on ordinary 1927 instruments;
2. interference with ordinary equipment is a measurable condition, not a curse;
3. obsolete supernatural technologies survive in mundane disguise, priced against the products that beat them;
4. materials come through ordinary supply chains;
5. component saturation works as an equipment lifecycle.

None is canon. The registry accepts `registryClass: "historical"` records only, and the validator rejects anything else, so no fictional or supernatural object has entered it. The file adds no magical law, no statistics, no claims about real companies, and no use of real cultures' sacred objects. Owner decisions OD-EQ-01 to -03 are open.

## 7. Owner decisions needed

[research-status.md](research-status.md) lists OD-EQ-01 to -19, and the [game design report](game-design-implications/README.md) §8 lists OD-GDI-01 to -10. Several overlap. Deduplicated, the 29 numbered questions reduce to 17 decisions. Within each group they are ordered by how much work they hold up.

**If only five are decided first:** OD-EQ-19, OD-GDI-01, OD-GDI-08, OD-GDI-09 (especially OD-EQ-06) and OD-EQ-01.

### Canon

| Decision | Question | Holds up |
|---|---|---|
| OD-EQ-01 | Are supernatural measuring devices built on ordinary 1927 instruments? | Supernatural proposals; nine supernatural-instrument art tasks that the brief index will not link until it is decided |
| OD-GDI-10 | Are RC-01's electrical instruments and RC-04's surveying instruments personal or employer property? | RC-01 and RC-04 props; art task AEV-ART-EQ-0003 |
| OD-EQ-09 | RC-01 Eleanor Voss: her amateur call sign, and her citizenship after marriage under the 1907 Expatriation Act. This is a reviewer lead that still needs a source. | How RC-01's station licence is shown (station licences were barred to aliens) |
| OD-EQ-08 | Does RC-02 Jack Mercer wear a wristwatch or a pocket watch? | Character bible and RC-02 art |
| OD-EQ-02 | Should instrument anomalies be the default first sign of supernatural conditions? | Investigation and adventure design |
| OD-EQ-03 | Does component saturation apply to manufactured focuses, and does it attach to a material, a preparation or a function? | Supernatural equipment markets |

### Mechanics

| Decision | Question | Holds up |
|---|---|---|
| OD-GDI-01 | Adopt, as guidance, "circumstance, information, access and record before item", with most equipment unrepresented? | The shape of the equipment chapter |
| OD-GDI-03 | Which equipment facts go on the sheet or a ledger, and which stay with the GM? | Character sheet; any equipment or ledger card art |
| OD-GDI-02 with OD-EQ-17 | How is money shown, and which one reference wage is used for labor-time prices (proposed: NICB unskilled, with the Illinois male factory average as the alternative)? | Prices in play; price products |
| OD-GDI-04 | Where does kit implied by occupation end and the *Prepared Focus* card begin? | The 0.1 card's purpose; card art AEV-ART-CARD-0014 |
| OD-GDI-07 (with OD-EQ-10, -12, -13, -15) | Use period law as setting framing, and decide how play surfaces the alien purchase ban, contraband blunt weapons, police blackjacks by default and paid fortune-telling | Weapons, police and occult content |
| OD-GDI-05 | May depletion and equipment effects use anything beyond conditions and feasibility (clocks, advantage)? | Survival and protective-equipment play |
| OD-GDI-06 | Confirm that weapon kind constrains effect only as 0.1 says; decide what concealed body armor does | Combat text |
| OD-EQ-04 | Is clothing a skill (dressing to pass) or background? | Clothing guidance |

### Policy and content

| Decision | Question | Holds up |
|---|---|---|
| OD-GDI-08 (with OD-EQ-11, -14) | May real product, company, fraternal-order and person names appear in rulebook and adventure text, or does the artwork swap-out extend to play materials? Approve invented gunmaker names; decide whether real fraternal orders may be named. | All published text drawn from the registry; firearms and vehicle art |
| OD-GDI-09 (with OD-EQ-05, -06, -07, -16, -18) | Confirm the content defaults: discrimination as documented setting, never a character penalty; religious objects with no mechanical function; devotional objects of living traditions in art (OD-EQ-06); period gender norms in dress; skin-whitening products; racist caricatures in period advertising | Devotional and religious art now; all social-history content |

Not yet escalated as numbered decisions, but raised in the workstream files: prescription narcotics under the Harrison Act, how press-reported violence is portrayed in published adventures, and how religious communities and sacramental wine are depicted.

### Governance

| Decision | Question | Holds up |
|---|---|---|
| OD-EQ-19 | Record the campaign-first direction (long-running campaigns, not one-shots) in a `design/` document so research can cite it | Three game-design files cite only "owner direction"; the report uses it as a premise |

## 8. Research gaps and recommended next batches

| Batch | What it would settle | Lead |
|---|---|---|
| 1. Municipal Code of Chicago, 1922 | Weapons sections in force (UQ-001), private-driver licensing (UQ-003), the detective-agency ordinance (UQ-138), fortune-telling (UQ-148), and more | HathiTrust was blocked; try another digitization or a library request |
| 2. Chicago Police Department annual reports, 1926–1928 | Who paid for uniforms and revolvers (UQ-004), issued equipment, carry-permit counts, forensic practice (UQ-147); eight questions in all | Annual reports; Municipal Reference Library |
| 3. Laws of Illinois, 1923–1927 | The 1925 act's full text and carry exemptions (UQ-002); machine-gun law (UQ-033); edged-weapon law (UQ-042) | Session laws (the 1925 volume was not found on archive.org) |
| 4. Race and access | Access to transport, protective equipment, services and credit (UQ-023); barriers for minority and women physicians (UQ-115, needed before RC-05 scenes); Black women's wages (UQ-018) | *The Negro in Chicago*; *Chicago Defender* and *Chicago Whip*; Pullman porters' union records; Provident Hospital |
| 5. Missing wage sources | Wages for executives, professors, reporters, private investigators, museum scientists, lake seamen, private chauffeurs, hotel and domestic workers (and tips), 1927 physicians and Illinois farm households | 1927 Chicago classified advertisements; University of Chicago annual register; Lake Carriers' Association 1927 report |
| 6. Musician profile for RC-03 | RC-03 Isaiah Brooks has no matching profile | Chicago Federation of Musicians and Local 208 scales; the occupational musicians record |
| 7. Catalogues read from page images | A 1927 Sears catalogue and a Chicago-house or fall 1927 Ward catalogue (UQ-014) | archive.org, HathiTrust, university digitizations |
| 8. Utilities | Household electricity by district and current (UQ-010); Illinois Bell tariffs (UQ-088) | Commonwealth Edison 1927 report; Illinois Commerce Commission orders |
| 9. Chicago newspapers, 1927 | Recheck the claims that rest on blocked Library of Congress pages; Loop charge-account terms; local prices | Chicago Public Library microfilm |

Smaller gaps: profiles for draftsmen and engineers (RC-04, RC-01), servants, clergy, shopkeepers, clerks and children; firefighting protective equipment; the flashbulb introduction date; 21 profile possessions with no registry record; and linking work on the 213 isolated records ([equipment-relationships/README.md](equipment-relationships/README.md) §7).

## 9. Commercial product opportunities: an evaluation, not a recommendation

**This section evaluates. It does not recommend committing to any product.** No market data, sales figures, pricing or audience research were found in `docs/` or `design/`, and none were consulted or invented. The documents that bear on these options are `docs/website/commercial-identity-and-art-direction.md` (WEB-ID-001: position Aevor as supernatural adventure, "not exclusively horror or 1927 Chicago"), `docs/website/remaining-experience-roadmap.md` (first playable release, then world depth, then commercial infrastructure), `docs/website/visual-identity-requirements.md` (commercial publishing as a later phase), `docs/website/starter-adventure-requirements.md` (WEB-START-002, a GM reference in the starter package), `docs/website/gm-experience-requirements.md` (WEB-GM-012, a printable quick reference), `docs/website/original-artwork-policy.md` (ART-ORIG-010 rights review before commercial release) and `docs/ai-transparency-and-public-positioning.md` (never claim more human authorship, review or verification than can be substantiated).

Risks shared by every candidate:

- No game rules are approved, so any player-facing product depends on decisions in section 7.
- Record titles and dossiers use real brand, company and person names as research shorthand (OD-GDI-08).
- The research was produced by coordinated agents and spot-checked by an independent reviewer. Under the AI transparency policy, a product must describe that accurately.
- A Chicago-only product sits uneasily with WEB-ID-001's "not exclusively 1927 Chicago".

### 9.1 Period equipment sourcebook (1927 Chicago and the Great Lakes)

- **Assets:** 13 dossiers and the economics files, 660 records, 84 anachronisms, 120 misconceptions, the dependency guide.
- **Gaps:** priority 1 legal questions are open (UQ-001 to UQ-003); 370 Chicago-availability inferences; Baltimore Ward editions; no record-level review; thin coverage of race and access.
- **Depends on:** OD-GDI-01 and -03 (how equipment appears in play), OD-GDI-07, -08 and -09, the artwork policy for illustrations, and a rights review (ART-ORIG-010).
- **Risks:** presenting inference as fact; weapons and crime content must stay within the methodology's §7 limits; sensitive social history needs the OD-GDI-09 defaults; the setting focus (WEB-ID-001).

### 9.2 Prices and wages reference

- **Assets:** 580 price observations (577 documented), the wage and labor-time baseline, the price-reading and acquisition guides, worked labor-time examples.
- **Gaps:** women's and Black women's wages (UQ-018); many occupational wages; the Chicago-house Ward and 1927 Sears catalogues; telephone tariffs; Loop credit terms.
- **Depends on:** OD-EQ-17 (reference wage) and OD-GDI-02 (how money is shown).
- **Risks:** OCR digits; national prices read as Chicago prices; readers converting to modern dollars, which the program avoids; MIS-022 and MIS-025 show how easily prices and scales are misread.

### 9.3 Character possession kits

- **Assets:** 20 profiles with wage context, signature possessions, absences and variations; 599 linked possessions.
- **Gaps:** 17 of 20 are `weakly-inferred`; wages missing for many roles; no musician, draftsman, servant, clergy, shopkeeper, clerk or child profile.
- **Depends on:** OD-GDI-03 and -04 (sheet and *Prepared Focus*), OD-EQ-04, and the recurring-cast decisions OD-EQ-08, OD-EQ-09 and OD-GDI-10.
- **Risks:** profiles read as canon or as character sheets (they are neither); barriers of race, gender and citizenship must stay sourced and must not become penalties.

### 9.4 Art reference packs

- **Assets:** 13 brief files, the visual anachronism checklist, recurring-cast prop notes, and ten candidate reference sheets proposed in the brief index.
- **Gaps:** firefighting gear and police tunics not researched; no approved in-world names for many trades.
- **Depends on:** ART-ORIG-002 (text-only briefs: archival photographs and catalogue pages cannot be included), ART-ORIG-015 and -016, OD-EQ-06, OD-EQ-11 with OD-GDI-08, and the AEV-ART-FU-0005 clearance search.
- **Risks:** the briefs are internal research aids. A saleable pack would need approved original artwork, which needs the full provenance and review process. Product silhouettes may count as marks (audit R-1, R-2).

### 9.5 GM anachronism and misconception guide

- **Assets:** 84 anachronism entries with period alternatives, 120 misconceptions with evidence and confidence, the priority 1 unresolved questions as "do not depend on this" warnings.
- **Gaps:** some dates are leads only (the flashbulb); three misconceptions are marked unverified and one not researched.
- **Depends on:** OD-GDI-08 (entries name real products and organizations); otherwise the fewest dependencies of the five.
- **Risks:** low. Weapons-law entries must stay descriptive. The content may fit the free starter package's GM reference (WEB-START-002) or the website's GM quick reference (WEB-GM-012) better than a paid product. That is a positioning question for the owner, not a finding.
