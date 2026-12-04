# EQT-055: integration log for the gap-research proposals (batch EQB-006)

Status: integration, 2026-12-04. This log records how each proposal in five `proposed-registry-changes.md` files was handled. Only `registry/records/*.json` were edited (Python `json` load and dump, `indent=2`, `ensure_ascii=False`, key order kept); the consolidated files were regenerated with `build`. The shared registers (anachronism, misconceptions, unresolved questions) were not edited. Nothing was committed.

Method: before each change the cited source record was checked for access level and locator against [research-methodology.md](../research-methodology.md) §7 and §11 and the validator rules E011 to E013. A proposal that claimed more than its source supports was applied in a weaker form (lower confidence, `inferred` instead of `documented`, prose instead of a relationship); a proposal with no source read was rejected. New equipment records were placed by the boundary rules of [equipment-taxonomy.md](../equipment-taxonomy.md), not always in the workstream the proposal suggested; the historical-economics workstream is meant for source and wage records, so no new equipment record was placed there in this pass (EQ-ECO-0001 and EQ-ECO-0002 predate it; wording corrected after review EQT-056, R3-14).

## Totals

112 proposals: **92 applied, 17 applied-weakened, 3 rejected.** Two further rows (the municipal "Sources" list and race-and-access B23, which proposes no change) are listed at the end and not counted.

| Proposal file | Proposals | Applied | Applied-weakened | Rejected |
|---|---|---|---|---|
| [municipal-code-1922/proposed-registry-changes.md](../municipal-code-1922/proposed-registry-changes.md) | 19 | 15 | 4 | 0 |
| [police-records/proposed-registry-changes.md](../police-records/proposed-registry-changes.md) | 39 | 36 | 3 | 0 |
| [race-and-access/proposed-registry-changes.md](../race-and-access/proposed-registry-changes.md) | 39 | 29 | 8 | 2 |
| [historical-prices/proposed-registry-changes.md](../historical-prices/proposed-registry-changes.md) | 10 | 8 | 2 | 0 |
| [character-profiles/proposed-registry-changes.md](../character-profiles/proposed-registry-changes.md) | 5 | 4 | 0 | 1 |

## Validation

Before: `15 workstream files, 0 errors, 33 warnings` (20 W001, 7 W005, 6 W013). After: **`15 workstream files, 0 errors, 33 warnings`**. The warning set is unchanged except that the new SRC-OCC-027 (Council *Journal* vol. 103) joins the existing W001 group of SRC-ARM-014 and SRC-ECO-007, which cite the same volume; no new warning line was added. `build` regenerated the consolidated files.

## municipal-code-1922

Source: [municipal-code-1922/proposed-registry-changes.md](../municipal-code-1922/proposed-registry-changes.md).

| Proposal | Outcome | Resulting IDs | Reason |
|---|---|---|---|
| PRC-01 | applied | EQ-ARM-0001; SRC-SEC-008 (extended), SRC-ARM-029, SRC-ARM-014, SRC-ARM-015, SRC-ARM-031 | Moss read in full OCR at 1922 numbering, Biffer full text and the journal search support the strongly-inferred status the proposal claims; classification unchanged. |
| PRC-02 | applied | EQ-ARM-0015, EQ-ARM-0018, EQ-ARM-0019, EQ-ARM-0021, EQ-ARM-0022, EQ-ARM-0023, EQ-ARM-0024, EQ-ARM-0025, EQ-ARM-0041; SRC-ARM-031 | Matched to the nine civilian long-gun type records (sporting and military-pattern rifles, shotguns, imported doubles); sawed-off, police and institutional records left out. Source pages read; strongly-inferred wording kept. |
| PRC-03 | applied-weakened | EQ-SEC-0037 | Applied with 'No city carry permit existed' softened to 'no city carry permit was found': the claim rests on evidence of absence (journal search). Classification and contradicted confidence unchanged. |
| PRC-04 | applied | EQ-EDG-0033 | Moss sections read; adds the city layer only; confidence unchanged. |
| PRC-05 | applied | EQ-SEC-0036; SRC-SEC-030, SRC-SEC-031, SRC-SEC-032, SRC-SEC-023 (extended) | Ordinances of 1920 and 1926 read in full; independently-corroborated confidence kept as proposed. The Google Books table of contents (proposed SRC-SEC-NNN-TBD-02) is the same work as SRC-SEC-023 and was merged into it. |
| PRC-06 | applied | EQ-OCC-0007 | Ordinance texts read; the no-weapons-privilege statement is limited to the text as read. Classification unchanged. |
| PRC-07 | applied | EQ-SEC-0035 | Applied to the survivor EQ-SEC-0035 only; EQ-OCC-0003 is merged into it (mergedInto) and was not edited. |
| PRC-08 | applied-weakened | EQ-COM-0072 | Basis replaced as proposed. existedIn1927 kept 'unknown' rather than 'no': the record is about the 1899 general licence, which the proposal itself says should stay unknown until the 1922 code is read (and 'no' is also invalid for a primary record under E010). Confidence stays weakly-inferred. |
| PRC-09 | applied | EQ-TRN-0052; SRC-TRN-044 (access raised to full-text-read) | Two read sources (Kluever full text; the 1925-26 journal) plus Moss agree that the city for-hire licence was in force; confidence raised to independently-corroborated as proposed. |
| PRC-10 | applied-weakened | EQ-OCC-0043; SRC-TRN-048, SRC-OCC-025 | Basis and chicagoAvailability 'documented' applied. Confidence raised to strongly-inferred, not directly-documented: the statute read is the 1919 text and later amendments were not checked, so it does not state the 1927 position directly. |
| PRC-11 | applied | EQ-OCC-0004 | Minor context from Moss; classification unchanged. |
| PRC-12 | applied | EQ-SEC-0055 | Placed in security-and-investigation (credentials) beside the carry licence EQ-SEC-0037, as the taxonomy groups legal credentials there. Fields as proposed (restricted, existed, documented, strongly-inferred); sources read. |
| PRC-13 | applied | EQ-SEC-0056 | Placed in security-and-investigation (credentials) with the purchase permit rather than firearms, since it is a legal credential and record, not a weapon. Strongly-inferred as proposed. |
| PRC-14 | applied | EQ-PER-0058 | Placed in personal-possessions (money-and-wallets): it is a paper the borrower carried, and the taxonomy keeps historical-economics for source and wage records. Classification commercially-available (licensed service open to the public); prevalence not claimed. |
| PRC-15 | applied | EQ-OCC-0046; SRC-OCC-026 | Placed in occupational-equipment (retail): a trade licence, and the taxonomy keeps historical-economics for source and wage records. Directly-documented: Adelman (April 1927) read in full. |
| PRC-16 | applied | EQ-OCC-0047 | Placed in occupational-equipment (retail) as an item worn and displayed in a trade. Strongly-inferred as proposed. |
| PRC-17 | applied | EQ-DOM-0047 | Placed in domestic-and-institutional as a household item, as proposed. Strongly-inferred. |
| PRC-18 | applied | EQ-TRN-0053 | Placed in transportation (travel-documents, beside EQ-TRN-0050). Weakly-inferred as proposed; Chicagology (SRC-COM-017) added as the existing secondary source for the tags. |
| PRC-19 | applied-weakened | EQ-TRN-0001 (legalConsiderations); SRC-TRN-049, SRC-TRN-048 | A speed limit is law, not equipment, so it was not made a registry record; recorded as a legal note on the motor-car record, the alternative the proposal offers. The holding itself is directly documented (Hoigard read in full). |

## police-records

Source: [police-records/proposed-registry-changes.md](../police-records/proposed-registry-changes.md).

| Proposal | Outcome | Resulting IDs | Reason |
|---|---|---|---|
| A1 | applied | SRC-OCC-027 | Council journal vol. 103 recorded as pages-read, as read (OCR, images not checked). Placed in occupational-equipment, the file with most citing records (police kit). Joins the existing vol. 103 URL group (SRC-ARM-014, SRC-ECO-007) rather than creating a new W001 warning. |
| A2 | applied | SRC-SEC-036 | Vol. 104 recorded as pages-read. Placed in security-and-investigation (four citing records there; the suggested host). |
| A3 | applied | SRC-OCC-028 | Vols. 106-108 recorded as excerpt-read; one record with vol. 107 as URL and the other volumes in archivalId. |
| A4 | applied | SRC-OCC-029 | Almanac recorded as excerpt-read; cited only in the dossier, so hosted in occupational-equipment as suggested. |
| A5 | applied | SRC-OCC-030 | Owings recorded as pages-read with locator pp. 129-134, 255; cited only in the dossier, hosted in occupational-equipment. |
| A6 | applied-weakened | SRC-DOM-005 (extended) | Not created as a new source: The Negro in Chicago (1922) is already SRC-DOM-005 (another archive.org copy of the same work). The passages were added to SRC-DOM-005's locator and summary, and the second copy recorded in archivalId, to avoid a duplicate. |
| A7 | applied | SRC-SEC-001 (extended) | Same publication; locator and summary extended rather than a duplicate created. SRC-ARM-008 remains a duplicate entry for the coordinator. |
| A8 | applied | SRC-SEC-008 (extended) | Locator extended to pp. 236-237 and 255-258 (also covered by the EQT-050 extension of the same record). |
| A9 | applied | SRC-SEC-016 | Access raised to pages-read with the sections named in the locator, as re-read. |
| B1 | applied | EQ-OCC-0001 | Budget evidence added with the proposal's own caution (consistent with, not proof of, officer purchase). |
| B2 | applied-weakened | EQ-OCC-0001 | SRC-OCC-027 (vol. 103) cited as proposed. SRC-SEC-008 not added: the record already cites the same Moss pages (pp. 255-258) through SRC-OCC-003, the same work, so a second citation would duplicate it. |
| B3 | applied | EQ-OCC-0001 | Both unresolved questions kept; training sentence added to the description with SRC-SEC-001 p. 363. |
| B4 | applied | EQ-OCC-0002 | Primary journal passages and Vollmer read; adds detail without changing classification. |
| B5 | applied | EQ-OCC-0002 | First question narrowed as proposed; second kept. |
| B6 | applied | EQ-OCC-0045 | Primary 1929 dates added; secondary items kept labelled. |
| B7 | applied | EQ-OCC-0045 | Two read sources (Council journal and CPL history) agree on the 1929 start; confidence raised as proposed for the dating claim. |
| B8 | applied | EQ-OCC-0045 | Citation added. |
| B9 | applied | EQ-OCC-0004 | Negative budget evidence recorded as an open question. |
| C1 | applied | EQ-COM-0034 | As B6-B8: two read sources agree on 1929; 1939 left secondary in the text. |
| C2 | applied | EQ-COM-0015 | Primary journal passage read. |
| C3 | applied | EQ-COM-0074; PR-COM-0054 | New record in communications (telegraph) as proposed; independently-corroborated supported by three read sources. Maintenance price observation added. |
| D1 | applied | EQ-ARM-0027 | Mayor's message and purchase orders read. |
| D2 | applied | EQ-ARM-0027 | Machine-gun part of the question moved to EQ-ARM-0028. |
| D3 | applied | EQ-ARM-0028, EQ-ARM-0029, AV-ARM-0017 | Purchase order read (pages-read); observation directly-documented for the authorisation. |
| D4 | applied | PR-ARM-0028, PR-ARM-0029, PR-ARM-0030 | Three price observations as proposed, with the proposal's notes (institutional price; OCR). |
| D5 | applied | EQ-ARM-0002 | Negative budget evidence recorded as a question. |
| E1 | applied | EQ-SEC-0025 | Appropriation lines read; card-exchange question kept. |
| E2 | applied | EQ-SEC-0034; SRC-SEC-016 (access raised) | Dates already in the record match the re-read Wolffram sections; the criminologist office added without inferring its work. |
| E3 | applied | EQ-SEC-0032 | Negative budget evidence recorded as a question. |
| E4 | applied | EQ-SEC-0035 | Ordinance read; period title added. |
| F1 | applied | EQ-TRN-0011, AV-TRN-0013 | Observation as proposed; the price conflict is kept in notes rather than resolved. |
| F2 | applied | EQ-TRN-0012, AV-TRN-0014 | Observation added. The F1-F2 link already exists (REL-TRN-0017, sidecar outfit part-of motorcycle), so no duplicate relationship was added (W015). |
| F3 | applied | EQ-TRN-0054; PR-TRN-0051, PR-TRN-0052, PR-TRN-0053 | New record in transportation (automobiles) with three price observations; directly-documented by read Council orders. |
| F4 | applied | EQ-TRN-0055; PR-TRN-0054, PR-TRN-0055, PR-TRN-0056 | New record in transportation (trucks) with three price observations. The link to EQ-MED-0025 is made in prose (G2). |
| F5 | applied | EQ-TRN-0002, AV-TRN-0015 | Made an availability observation on the existing Ford Model T record, the proposal's own preferred option; strongly-inferred because the source says 'Fords', not 'Model T'. |
| G1 | applied | EQ-PRO-0033 | Gas equipment documented; absence of armour stated as budget evidence only. Classification stays unverified. |
| G2 | applied | EQ-MED-0025 | Appropriation and Crime Survey read; ambulance numbers stay open. |
| G3 | applied | EQ-CLO-0018 | Rule and budget evidence added; weakly-inferred kept as proposed. |
| G4 | applied-weakened | REL-TRN-0035, REL-TRN-0036, REL-TRN-0037, REL-COM-0057, REL-OCC-0055, REL-COM-0058, REL-COM-0059 | Five links added with schema types, plus reciprocals for the two symmetric compatible-with links. Teletype-to-call-box changed from alternative-to to compatible-with: the teletype served station-to-headquarters and the box beat-to-station, so they were links in one chain, not alternatives. The patrol-wagon link is basis documented but confidence strongly-inferred (box system documented from 1880). Squad car to Thompson kept weakly-inferred. |

## race-and-access

Source: [race-and-access/proposed-registry-changes.md](../race-and-access/proposed-registry-changes.md).

| Proposal | Outcome | Resulting IDs | Reason |
|---|---|---|---|
| A1 | applied | SRC-DOM-005 (extended) | Same work (provisional SRC-RAA-001); locator and summary extended, access kept at excerpt-read as the proposal allows. No duplicate, no W001. |
| A2 | applied | SRC-CER-016 (extended) | Same issue (provisional SRC-RAA-005); extended rather than duplicated. |
| A3 | applied-weakened | SRC-CLO-015, SRC-CLO-016, SRC-TRN-050, SRC-OCC-031, SRC-CLO-017, SRC-COM-036, SRC-PER-017, SRC-PER-018; SRC-RAA-011 to SRC-CER-019 (extended) | Hosted by the workstream owning the records that cite each source, not always the suggested host: -009 and -010 went to personal-possessions (not historical-economics) because the records citing them were placed there; -005 and -011 are existing sources (SRC-CER-016, SRC-CER-019, same URLs) and were extended instead of duplicated. -012 to -016 were repository-research placeholders and were replaced by the underlying registry sources. |
| B1 | applied | EQ-CLO-0040, AV-CLO-0006 | Observation as proposed; excerpt-read sources support directly-documented for what was advertised. |
| B2 | applied | EQ-CLO-0040 | Question updated as proposed. |
| B3 | applied-weakened | EQ-OCC-0041 | Commission evidence and citation added. Record confidence kept at strongly-inferred, not raised to independently-corroborated: the two read sources corroborate the local and its scale about 1920, but the record describes 1927, and the proposal itself keeps 1927 continuity strongly-inferred. |
| B4 | applied | EQ-OCC-0034 | Commission pages and Defender items read; record confidence unchanged. |
| B5 | applied | EQ-OCC-0044 | Commission pages read. |
| B6 | applied | EQ-TRN-0019 | Records Illinois law and company practice without asserting unverified Southern practice. |
| B7 | applied | EQ-TRN-0009, AV-TRN-0016 | Observation as proposed (classification unverified for driving employment). |
| B8 | applied | EQ-TRN-0009 | Open question added. |
| B9 | applied | EQ-TRN-0025 | Prevents a city-bus anachronism; points to the new intercity record. |
| B10 | applied | EQ-TRN-0018 | Law quoted in a read source. |
| B11 | applied | EQ-DOM-0035, AV-DOM-0016 | Observation with weakly-inferred confidence for 1927, as proposed. |
| B12 | applied | EQ-DOM-0036 | Law and practice with later evidence labelled. |
| B13 | applied | EQ-CLO-0043 | Geographic note added. |
| B14 | applied | EQ-COM-0071 | Citizenship link recorded in prose, with the underlying court source for the firearms law (placeholder SRC-RAA-012 replaced by SRC-ARM-009). |
| B15 | applied | EQ-COM-0071 | Open question added. |
| B16 | applied | EQ-ARM-0001, AV-ARM-0018 | Observation as proposed, strongly-inferred from court summaries. |
| B17 | applied | EQ-SEC-0025 | Commission statistics read. |
| B18 | applied | EQ-PER-0046 | Organisations documented; classification and confidence stay unverified for the card as object, as proposed. |
| B19 | applied | EQ-OCC-0009 | Question appended as proposed. |
| B20 | applied | EQ-DOM-0029, AV-DOM-0017 | Observation as proposed. |
| B21 | applied | EQ-DOM-0001 | New question; SRC-DOM-005 already cited by the record. |
| B22 | applied | EQ-CLO-0046 | Note appended. |
| C1 | applied | EQ-COM-0075 | New record in communications (identity-documents) as proposed; strongly-inferred for 1927 from a 1917 compilation read. |
| C2 | applied-weakened | EQ-PER-0059 | Placed in personal-possessions (the policy and receipt book), the proposal's own fallback, because the taxonomy keeps historical-economics for source and wage records. One record confidence is allowed, so the lower of the two proposed levels (strongly-inferred) was used. |
| C3 | applied-weakened | EQ-TRN-0056, AV-TRN-0017 | New record in transportation (travel-documents rather than the suggested 'rail'). The access observation is classified unverified, not 'restricted': restricted describes a legal position, and the law forbade the practice. Its confidence is directly-documented for the practice as reported. |
| C4 | applied | EQ-CLO-0053 | New record in clothing (grooming-and-cosmetics) as proposed; strongly-inferred. |
| C5 | applied-weakened | EQ-CLO-0040 | Recorded as a note on EQ-CLO-0040, the proposal's own alternative, not as a separate record: the B1 observation on the same record already holds the evidence, and a second record would duplicate it. |
| C6 | applied | EQ-OCC-0048 | New record in occupational-equipment (retail) as proposed; specialist, strongly-inferred. |
| C7 | applied-weakened | EQ-PER-0060 | Placed in personal-possessions (the account and passbook) rather than historical-economics, which the taxonomy limits to source and wage records; classification institutional and confidence independently-corroborated as proposed (four read sources). |
| C8 | applied-weakened | EQ-PER-0061 | Placed in personal-possessions (the draft) rather than historical-economics. Confidence lowered from directly-documented to strongly-inferred: the only source is a WPA typed extract of a 1928 article that was not read in the original. |
| D1 | rejected | - | 'requires' overstates: native-born citizens needed no naturalization papers, and the proposal notes that showing papers is undocumented. Recorded in prose instead, as the proposal allows (B14 legal note on EQ-COM-0071 and the notes of the B16 observation on EQ-ARM-0001). |
| D2 | applied-weakened | REL-COM-0060, REL-COM-0061 | Basis changed from documented to inferred: the source documents the certificate and the bar on naturalization, but calling one an alternative to the other is an interpretation. Reciprocal added (alternative-to is symmetric). |
| D3 | rejected | - | City buses and intercity stages serve different journeys, so 'alternative-to' is a poor fit; the contrast the proposal wants is recorded in prose on EQ-TRN-0025 (B9) and EQ-TRN-0056, as the proposal allows. |
| D4 | applied | REL-CLO-0014, REL-CLO-0015 | As proposed; reciprocal added. |
| D5 | applied | REL-OCC-0056 | As proposed. |
| D6 | applied | REL-OCC-0057 | As proposed, weakly-inferred because no 1927 card is documented (EQ-PER-0046 is unverified). |

## historical-prices

Source: [historical-prices/proposed-registry-changes.md](../historical-prices/proposed-registry-changes.md).

| Proposal | Outcome | Resulting IDs | Reason |
|---|---|---|---|
| CP-007 economicContext | applied | CP-007 | Figures checked against SRC-ECO-035 to -038; labelled as other cities or opinion. |
| CP-007 sourceIds | applied | CP-007 | Four sources added. |
| CP-012 economicContext | applied-weakened | CP-012 | Applied with two adjustments: the seven-to-eight-month season is attributed to historical-economics.md §2.11 (SRC-ECO-034 gives meals and lodging 'for the season' but not its length in the text recorded), and a student-deckhand clause was added so that SRC-ECO-044, proposed for sourceIds, supports something in the text. |
| CP-012 sourceIds | applied | CP-012 | Four sources added. |
| CP-020 economicContext | applied | CP-020 | Checked against SRC-ECO-027 p. 157 and SRC-CHP-004 p. 39; dates and coverage labelled. |
| CP-003 economicContext | applied | CP-003 | Checked against SRC-ECO-027 pp. 134-136. |
| CP-006 economicContext | applied | CP-006 | Checked against SRC-ECO-007 and SRC-ECO-031. |
| CP-021 economicContext | applied-weakened | CP-021 | Proposal said outlying houses 'won' seasons of 10 to 44 weeks; SRC-ECO-030 describes a compromise in which the union accepted 10 to 44 weeks instead of a 44-week schedule, so the wording was corrected. |
| CP-024 economicContext | applied | CP-024 | Checked against SRC-CHP-004 pp. 39-42. |
| SRC-CHP-004 summary | applied | SRC-CHP-004 (extended) | Summary and locator extended; reprint recorded in archivalId rather than as a second source (no W001). |

## character-profiles

Source: [character-profiles/proposed-registry-changes.md](../character-profiles/proposed-registry-changes.md).

| Proposal | Outcome | Resulting IDs | Reason |
|---|---|---|---|
| 1 (EQ-OCC-0041 SRC-DOM-005) | applied | EQ-OCC-0041 | Same citation as race-and-access B3; added once. |
| 2 (EQ-OCC-0041 SRC-CHP-009) | applied | EQ-OCC-0041 | Citation added (later evidence, 1928). |
| 3 (EQ-OCC-0041 question) | applied | EQ-OCC-0041 | Both accounts kept side by side. |
| 4 (EQ-OCC-0044) | applied | EQ-OCC-0044 | Citation and basis note; classification left unverified. |
| 5 (band instruments record) | rejected | - | No source read; a record cannot be created without one. Left as a register candidate for a catalogue search. |

## Rows not counted as proposals

| Source file | Row | Resulting IDs | Note |
|---|---|---|---|
| municipal-code-1922/proposed-registry-changes.md | Sources | SRC-ARM-030, SRC-ARM-032, SRC-ARM-033, SRC-ARM-034, SRC-SEC-033, SRC-SEC-034, SRC-SEC-035, SRC-ECO-047, SRC-ECO-048 | Sources listed in sources.md and cited only in the dossier were given final IDs so that every provisional ID could be replaced (not counted among the 19 proposals). SRC-TRN-NNN-TBD-01 and -02 were merged with SRC-SEC-NNN-TBD-05 as SRC-SEC-032 because all three are passages of journal vol. 101 (one URL); separate records would have added a W001 warning. |
| race-and-access/proposed-registry-changes.md | B23 | - | No change proposed (cited in the dossier only); nothing to apply. Not counted among the 39. |

## Provisional source IDs replaced

All provisional IDs in the five dossier directories (README, sources, proposed changes, register candidates) were replaced with the final IDs below, and each edited file carries a note pointing to this log. Shorthand such as "SRC-RAA-002 to -007" was expanded to the full list.

| Provisional | Final |
|---|---|
| SRC-SEC-NNN-TBD-01 (Moss) | SRC-SEC-008 (extended) |
| SRC-SEC-NNN-TBD-02 | SRC-SEC-023 (extended) |
| SRC-SEC-NNN-TBD-03, -04 | SRC-SEC-030, SRC-SEC-031 |
| SRC-SEC-NNN-TBD-05, SRC-TRN-NNN-TBD-01, -02 (all vol. 101) | SRC-SEC-032 (one source) |
| SRC-SEC-NNN-TBD-06, -07, -08 | SRC-SEC-033, SRC-SEC-034, SRC-SEC-035 |
| SRC-ARM-NNN-TBD-01 to -06 | SRC-ARM-029 to SRC-ARM-034 |
| SRC-TRN-NNN-TBD-03, -04 | SRC-TRN-048, SRC-TRN-049 |
| SRC-TRN-NNN-TBD-05 (Nelson, Bitzer) | SRC-COM-035 |
| SRC-TRN-NNN-TBD-06 (Kinney) | SRC-OCC-025 |
| SRC-ECO-NNN-TBD-01 (Adelman) | SRC-OCC-026 |
| SRC-ECO-NNN-TBD-02, -03 | SRC-ECO-047, SRC-ECO-048 |
| SRC-POL-001-TBD, -002, -003 | SRC-OCC-027, SRC-SEC-036, SRC-OCC-028 |
| SRC-POL-004-TBD | SRC-SEC-001 (extended) |
| SRC-POL-005-TBD, -006 | SRC-OCC-029, SRC-OCC-030 |
| SRC-POL-007-TBD | SRC-DOM-005 (extended) |
| SRC-POL-008-TBD | SRC-SEC-008 |
| SRC-RAA-001 | SRC-DOM-005 (extended) |
| SRC-RAA-002, -003 | SRC-CLO-015, SRC-CLO-016 |
| SRC-RAA-004 | SRC-TRN-050 |
| SRC-RAA-005 | SRC-CER-016 (extended) |
| SRC-RAA-006 | SRC-OCC-031 |
| SRC-RAA-007 | SRC-CLO-017 |
| SRC-RAA-008 | SRC-COM-036 |
| SRC-RAA-009, -010 | SRC-PER-017, SRC-PER-018 |
| SRC-RAA-011 | SRC-CER-019 (extended) |
| SRC-RAA-012 to -016 (repository placeholders) | the underlying registry sources (SRC-ARM-009, -010; SRC-COM-015; SRC-ECO-009; SRC-OCC-016, -017; SRC-CLO-001, -004, -005, SRC-CER-018, -019, -028) |

## Owner-reserved decisions (not changed, flagged)

- **RC-03 line in `occupational-equipment/README.md`** ("Union membership through the segregated Local 208"): the character-profiles workstream notes the recurring character bible does not give Isaiah Brooks a union membership. Not edited; the occupational-equipment owner should decide whether to reword it as context. No RC canon was changed.
- **OD-EQ-15 (fortune-telling):** the municipal dossier found no city power over fortune-telling in the 1923 power list (SRC-SEC-033). Recorded as source content only; no game ruling made.
- **OD-GDI-09 (discrimination as documented setting):** the race-and-access records describe documented practice and law; how the game presents them is reserved to the owner. The access observations were classified by legal position only (`restricted` only where law restricted).
- **Police dossier §10 implications** are proposals for the owner, not registry changes; not applied.
- **RC-04 and RC-05 notes** in the dossiers were left as the owner's to decide.
- **research-log.md:** methodology §11 asks that merges be logged there. No equipment records were merged in this pass; several dossier sources were consolidated into existing registry sources (listed above). The coordinator should decide whether that consolidation needs a research-log entry; this task did not edit it.
- **Shared registers:** register candidates in the five dossiers now carry final source IDs but were not merged into the shared registers, which another step handles.

## Summary of registry changes

| Kind | New | Changed |
|---|---|---|
| Sources | 32 | 11 |
| Equipment records | 17 | 54 |
| Availability observations | 10 | 0 |
| Price observations | 10 | 0 |
| Relationships | 13 | 0 |
| Character profiles | 0 | 7 |

- **New sources:** SRC-CLO-015, SRC-CLO-016, SRC-CLO-017, SRC-COM-035, SRC-COM-036, SRC-ARM-029, SRC-ARM-030, SRC-ARM-031, SRC-ARM-032, SRC-ARM-033, SRC-ARM-034, SRC-ECO-047, SRC-ECO-048, SRC-OCC-025, SRC-OCC-026, SRC-OCC-027, SRC-OCC-028, SRC-OCC-029, SRC-OCC-030, SRC-OCC-031, SRC-PER-017, SRC-PER-018, SRC-SEC-030, SRC-SEC-031, SRC-SEC-032, SRC-SEC-033, SRC-SEC-034, SRC-SEC-035, SRC-SEC-036, SRC-TRN-048, SRC-TRN-049, SRC-TRN-050.
- **New equipment records:** EQ-CLO-0053, EQ-COM-0074, EQ-COM-0075, EQ-DOM-0047, EQ-OCC-0046, EQ-OCC-0047, EQ-OCC-0048, EQ-PER-0058, EQ-PER-0059, EQ-PER-0060, EQ-PER-0061, EQ-SEC-0055, EQ-SEC-0056, EQ-TRN-0053, EQ-TRN-0054, EQ-TRN-0055, EQ-TRN-0056.
- **New availability observations:** AV-CLO-0006, AV-DOM-0016, AV-DOM-0017, AV-ARM-0017, AV-ARM-0018, AV-TRN-0013, AV-TRN-0014, AV-TRN-0015, AV-TRN-0016, AV-TRN-0017.
- **New price observations:** PR-COM-0054, PR-ARM-0028, PR-ARM-0029, PR-ARM-0030, PR-TRN-0051, PR-TRN-0052, PR-TRN-0053, PR-TRN-0054, PR-TRN-0055, PR-TRN-0056.
- **New relationships:** REL-CLO-0014, REL-CLO-0015, REL-COM-0057, REL-COM-0058, REL-COM-0059, REL-COM-0060, REL-COM-0061, REL-OCC-0055, REL-OCC-0056, REL-OCC-0057, REL-TRN-0035, REL-TRN-0036, REL-TRN-0037.
- **Changed sources:** SRC-CHP-004, SRC-DOM-005, SRC-ARM-014, SRC-ARM-015, SRC-CER-016, SRC-CER-019, SRC-SEC-001, SRC-SEC-008, SRC-SEC-016, SRC-SEC-023, SRC-TRN-044.
- **Changed equipment records:** EQ-CLO-0018, EQ-CLO-0040, EQ-CLO-0043, EQ-CLO-0046, EQ-COM-0015, EQ-COM-0034, EQ-COM-0071, EQ-COM-0072, EQ-DOM-0001, EQ-DOM-0035, EQ-DOM-0036, EQ-EDG-0033, EQ-ARM-0001, EQ-ARM-0002, EQ-ARM-0015, EQ-ARM-0018, EQ-ARM-0019, EQ-ARM-0021, EQ-ARM-0022, EQ-ARM-0023, EQ-ARM-0024, EQ-ARM-0025, EQ-ARM-0027, EQ-ARM-0028, EQ-ARM-0029, EQ-ARM-0041, EQ-MED-0025, EQ-OCC-0001, EQ-OCC-0002, EQ-OCC-0004, EQ-OCC-0007, EQ-OCC-0009, EQ-OCC-0034, EQ-OCC-0041, EQ-OCC-0043, EQ-OCC-0044, EQ-OCC-0045, EQ-PER-0046, EQ-PRO-0033, EQ-SEC-0025, EQ-SEC-0032, EQ-SEC-0034, EQ-SEC-0035, EQ-SEC-0036, EQ-SEC-0037, EQ-TRN-0001, EQ-TRN-0002, EQ-TRN-0009, EQ-TRN-0011, EQ-TRN-0012, EQ-TRN-0018, EQ-TRN-0019, EQ-TRN-0025, EQ-TRN-0052.
- **Changed character profiles:** CP-003, CP-006, CP-007, CP-012, CP-020, CP-021, CP-024.

All new equipment records are `registryClass: historical`, `reviewStatus: unreviewed`, with no game statistics. New relationships use schema types only; reciprocal links were added for symmetric types (`compatible-with`, `alternative-to`) and none points at a merged record.
