# Proposed registry changes (EQT-093, Package C)

Status: 2026-12-06. Proposals only; `registry/records/*.json` was not edited. Provisional IDs (`SRC-XXX-NEW-n`, `PR-XXX-NEW-n`, `AV-XXX-NEW-n`) are to be replaced by the coordinator with the next free IDs.

At writing, the highest existing IDs were:

| Records | Sources | Price observations | Availability observations |
|---|---|---|---|
| ARM | SRC-ARM-037 | PR-ARM-0072 | |
| EDG | SRC-EDG-043 | | |
| OCC | SRC-OCC-039 | PR-OCC-0085 | |
| ECO | SRC-ECO-049 | | |
| MED | SRC-MED-053 | | AV-MED-0010 |
| COM | SRC-COM-053 | PR-COM-0087 | |
| PER | SRC-PER-029 | | |
| DOM | SRC-DOM-051 | | |

**Validation.** `/tmp/claude-0/s/441526763285/scratchpad/eqt093/bin/proposals.py` substitutes real-format IDs (for example `SRC-ARM-NEW-1` → `SRC-ARM-901`, `PR-ARM-NEW-1` → `PR-ARM-9001`). It then validates each object against `registry/equipment.schema.json` (`$defs/source`, `$defs/priceObservation`, `$defs/availabilityObservation`) with `jsonschema` Draft 2020-12. Result: **0 errors** (16 sources, 7 price observations, 1 availability observation).

**Duplicate-URL check (W001).** None of the new source URLs is in the registry. These were used but are already registered, so no new source is proposed for them:

| Source | Registered as |
|---|---|
| *Illinois Crime Survey* | SRC-ARM-008, SRC-EDG-004 |
| Council Journal vol. 103 | SRC-OCC-027, SRC-ARM-014, SRC-ECO-007 |
| Council Journal vol. 104 | SRC-SEC-036 |
| Council Journal vol. 102 | SRC-ECO-026 |
| *Smith v. Illinois Bell* record | SRC-COM-047 |
| *Pickett v. Kuchan* | SRC-DOM-034 |
| *Borgeson* | SRC-ARM-009, SRC-EDG-040 |
| *Komorowski* | SRC-SEC-039 |
| *Cocot* | SRC-SEC-048 |
| *Yellow Cab v. Industrial Commission* | SRC-TRN-066 |

Cases read but not proposed as sources, because they support README text only: *Kelley*, 307 Ill. 367; *Davies*, 350 Ill. 48 and 354 Ill. 168; *Love*, 298 Ill. 304; *Banghart*, 339 Ill. 132; *Vallat*, 360 Ill. 407; *Snite*, 262 Ill. App. 269; *Stricklin*, 280 Ill. App. 580; *Wolman*, 278 Ill. App. 172; *Alderson*, 201 Ind. 359; *Powers*, 204 Ind. 472. The coordinator may add any of them.

## Edits to existing sources (proposed)

| Source | Field | Proposed change |
|---|---|---|
| SRC-ARM-008 (*Illinois Crime Survey*) | locator | Add "p. 603 Table 2 (leaf n638, page image read); pp. 367-368 (Vollmer, police communications); p. 582 (Division of Identification); pp. 1062-1063 (Landesco, Bureau of Identification)". |
| SRC-ARM-008 | summary | Append: "Table 2, p. 603: Cook County homicides by mode of killing, 1926 and 1927. Murders: shot 242 and 235, cut or stabbed 45 and 52, blunt instrument 17 and 18, of 380 each year. All homicides: 739 and 699, including 149 and 150 by automobile. Vollmer pp. 367-368: the desk sergeant 'has no means at the present time of communicating with the man on the beat'. Landesco pp. 1062-1063: about 60,000 persons a year brought to the Bureau of Identification; prints with no previous record discarded after a year." |
| SRC-ARM-008 | limitations | Append: "Knife and razor are not separated (one 'cut or stabbed' row); county, not city, figures." |
| SRC-COM-047 (*Smith v. Illinois Bell* record) | locator | Add "Sloan testimony printed pp. 131-133 (leaves n757-759, page images read; the hOCR index wrongly gives n787)". |
| SRC-COM-047 | summary | Append: "1923 operator training cost computed 'on a weekly salary of $15 per operator' (OCR misreads $19); Loop operators $1.00 a week extra; Commission's Exhibit 21: Chicago Division operators' wages $9,019,928 (1922) to $10,959,435 (1925) (OCR)." |
| SRC-OCC-027 (Council Journal vol. 103) | summary | Append: "6 April 1927, p. 5866 (leaf n1343, page image read): Bureau of Maps and Plats requisition M-17, Sanborn Map Co., 'Posting various volumes of Sanborn Atlases', $666.00. Toman orders of 3 November 1926 (Twenty-third Ward) asking for state legislation against periodicals advertising firearms and against silencers, referred to the Committee on Judiciary." |
| SRC-SEC-036 (Council Journal vol. 104) | summary | Append: "Ordinance of 18 May 1927 (pp. 256-257) amending s. 521 para. B of the building code: halls of up to 900 seats on any floor of new fireproof buildings need two interior stairways and one stairway fire escape, combined width 18 inches per 100 persons." |

No equipment records are changed. The coordinator may add the new source IDs to the `citations` of:

| Equipment record | New source |
|---|---|
| EQ-ARM-0051 | SRC-PER-NEW-1 |
| EQ-MED-0014 | SRC-MED-NEW-3 |
| EQ-SEC-0042 | SRC-MED-NEW-1 |
| EQ-OCC-0042 | SRC-OCC-NEW-2 |
| EQ-SEC-0055 and the 1925-act records | SRC-ARM-NEW-4 |

## JSON (provisional IDs)

```json
{
  "sources": [
    {
      "id": "SRC-ARM-NEW-1",
      "authorOrInstitution": "Charles V. Imlay (American Bar Association Journal)",
      "title": "The Uniform Firearms Act, American Bar Association Journal 12:11",
      "publicationDate": "1926-11",
      "sourceType": "primary-periodical",
      "accessLevel": "excerpt-read",
      "accessed": "2026-12-06",
      "url": "https://archive.org/details/sim_aba-journal_1926-11_12_11",
      "summary": "Summary of the Uniform Firearms Act approved by the National Conference of Commissioners on Uniform State Laws at Denver, 1926: licence to carry (not to purchase) on the U.S. Revolver Association model already adopted in North Dakota, New Hampshire, California and Indiana; 'pistol or revolver' means barrel under 12 inches; added penalty for crimes of violence committed armed, being armed prima facie evidence of intent; persons convicted of a crime of violence may not own a pistol; carry ban extends to vehicles; licences to carry for persons of good character showing need; no delivery to minors under 18 or persons believed convicted, none on the day of purchase; purchaser identification preserved; dealers licensed; false information and altering identifying marks forbidden; antiques exempt; local ordinances superseded; penalties left blank.",
      "reliability": "High as a contemporary account by a Commissioners' officer.",
      "limitations": "OCR text only; a summary, not the verbatim act. Model act, not law in Illinois.",
      "locator": "pp. 767-769",
      "geography": "United States"
    },
    {
      "id": "SRC-ARM-NEW-2",
      "authorOrInstitution": "American Bar Association Journal",
      "title": "American Bar Association Journal 11:9 (September 1925): notes on state pistol legislation of 1925",
      "publicationDate": "1925-09",
      "sourceType": "primary-periodical",
      "accessLevel": "excerpt-read",
      "accessed": "2026-12-06",
      "url": "https://archive.org/details/sim_aba-journal_1925-09_11_9",
      "summary": "Reports Indiana Acts 1925 ch. 207 as adopting the licence-to-carry model: permit to carry issued by the circuit court clerk on application signed by two freeholders; placards advertising pistols visible from outside a shop forbidden (as in North Dakota); age limit on sales.",
      "reliability": "Good as a contemporary professional summary.",
      "limitations": "OCR text only; the sale age is unclear in the OCR; summary, not the act.",
      "locator": "pp. about 596-598",
      "geography": "Indiana"
    },
    {
      "id": "SRC-ARM-NEW-3",
      "authorOrInstitution": "Canada, Parliament",
      "title": "Criminal Code, Revised Statutes of Canada 1927, chapter 36",
      "publicationDate": "1927",
      "sourceType": "primary-legislation",
      "accessLevel": "excerpt-read",
      "accessed": "2026-12-06",
      "url": "https://archive.org/details/1927-criminal-code",
      "summary": "Sections 115-125 on offensive weapons: s. 115 possession for a purpose dangerous to the public peace (five years); s. 116 carrying openly to cause terror ($10-$40); s. 118(1)(a) permit (Form 76) needed to have on the person outside dwelling or shop, or carry concealed, a pistol, revolver, sheath knife, bowie knife, dagger, stiletto, metal knuckles, skull cracker or other concealable offensive weapon (summary conviction, up to $100 and/or three months); s. 118(1)(b)-(c) sale or loan only to permit holders, with seller's record and duplicate to issuer; s. 118(1)(e) aliens need a permit to possess any firearm, ammunition or offensive weapon; s. 118(2) permit issuers and 12-month term; s. 118(4) extension by proclamation; s. 119 no pistol or airgun to minors under 16 ($50); s. 125 exemptions for soldiers and police. Margin history: 1913 c. 13; 1919 c. 46; 1920 c. 43; 1921 c. 25.",
      "reliability": "High; official consolidation.",
      "limitations": "OCR text only; page numbers approximate.",
      "locator": "ss. 115-125, pp. about 698-700",
      "geography": "Canada"
    },
    {
      "id": "SRC-ARM-NEW-4",
      "authorOrInstitution": "Supreme Court of Illinois",
      "title": "People v. Saltis, 328 Ill. 494",
      "publicationDate": "1927-04-20",
      "sourceType": "primary-legislation",
      "accessLevel": "full-text-read",
      "accessed": "2026-12-06",
      "url": "https://static.case.law/ill/328/cases/0494-01.json",
      "summary": "Upholds s. 4 of the 1925 act to revise the law in relation to deadly weapons (Laws 1925, p. 339) against constitutional challenge; the act in force in 1927.",
      "reliability": "High for the statute text and holding quoted; official reported opinion.",
      "limitations": "Caselaw Access Project OCR text of the reported opinion; statute quoted or summarised by the court, not the session law itself.",
      "locator": "328 Ill. 494",
      "geography": "Illinois"
    },
    {
      "id": "SRC-ARM-NEW-5",
      "authorOrInstitution": "Supreme Court of Illinois",
      "title": "People v. Forsyth, 339 Ill. 381",
      "publicationDate": "1930-04-17",
      "sourceType": "primary-legislation",
      "accessLevel": "full-text-read",
      "accessed": "2026-12-06",
      "url": "https://static.case.law/ill/339/cases/0381-01.json",
      "summary": "Cites the deadly weapons act as 'Laws of 1925, pp. 339, 340; Cahill's Stat. 1927, p. 882; Smith's Stat. 1927, p. 943', showing no amendment by 1927.",
      "reliability": "High for the statute text and holding quoted; official reported opinion.",
      "limitations": "Caselaw Access Project OCR text of the reported opinion; statute quoted or summarised by the court, not the session law itself.",
      "locator": "339 Ill. 381",
      "geography": "Illinois"
    },
    {
      "id": "SRC-ARM-NEW-6",
      "authorOrInstitution": "Supreme Court of Illinois",
      "title": "People v. McMahon, 359 Ill. 97",
      "publicationDate": "1934-12-19",
      "sourceType": "primary-legislation",
      "accessLevel": "full-text-read",
      "accessed": "2026-12-06",
      "url": "https://static.case.law/ill/359/cases/0097-01.json",
      "summary": "Earliest reported Illinois machine-gun possession case found; cites Smith's Stat. 1933, ch. 38, par. 414a, without its enactment date.",
      "reliability": "High for the statute text and holding quoted; official reported opinion.",
      "limitations": "Caselaw Access Project OCR text of the reported opinion; statute quoted or summarised by the court, not the session law itself.",
      "locator": "359 Ill. 97",
      "geography": "Illinois"
    },
    {
      "id": "SRC-ARM-NEW-7",
      "authorOrInstitution": "Supreme Court of Indiana",
      "title": "Guetling v. State, 199 Ind. 630",
      "publicationDate": "1927-11-16",
      "sourceType": "primary-legislation",
      "accessLevel": "full-text-read",
      "accessed": "2026-12-06",
      "url": "https://static.case.law/ind/199/cases/0630-01.json",
      "summary": "Indiana Acts 1925 ch. 207: committing or attempting a crime, including assault, while armed with a pistol without a permit is a separate felony.",
      "reliability": "High for the statute text and holding quoted; official reported opinion.",
      "limitations": "Caselaw Access Project OCR text of the reported opinion; statute quoted or summarised by the court, not the session law itself.",
      "locator": "199 Ind. 630",
      "geography": "Indiana"
    },
    {
      "id": "SRC-EDG-NEW-1",
      "authorOrInstitution": "Appellate Court of Illinois",
      "title": "People v. Malega, 255 Ill. App. 474",
      "publicationDate": "1930-01-06",
      "sourceType": "primary-legislation",
      "accessLevel": "full-text-read",
      "accessed": "2026-12-06",
      "url": "https://static.case.law/ill-app/255/cases/0474-01.json",
      "summary": "Follows People v. Borgeson (1929): the 1919 and 1925 deadly weapons acts repealed by implication the carrying and display portions of Criminal Code s. 56.",
      "reliability": "High for the statute text and holding quoted; official reported opinion.",
      "limitations": "Caselaw Access Project OCR text of the reported opinion; statute quoted or summarised by the court, not the session law itself.",
      "locator": "255 Ill. App. 474",
      "geography": "Illinois"
    },
    {
      "id": "SRC-OCC-NEW-1",
      "authorOrInstitution": "Supreme Court of Illinois",
      "title": "Zurich General Accident & Liability Insurance Co. v. Industrial Commission, 331 Ill. 576",
      "publicationDate": "1928-10-25",
      "sourceType": "primary-legislation",
      "accessLevel": "full-text-read",
      "accessed": "2026-12-06",
      "url": "https://static.case.law/ill/331/cases/0576-01.json",
      "summary": "Upholds s. 15 of the Occupational Diseases Act as rewritten in 1923 (Laws 1923, p. 351): workers in s. 2 occupations compensated through the Industrial Commission as their exclusive remedy; Cook County lead-poisoning claim against the Union Battery Co.",
      "reliability": "High for the statute text and holding quoted; official reported opinion.",
      "limitations": "Caselaw Access Project OCR text of the reported opinion; statute quoted or summarised by the court, not the session law itself.",
      "locator": "331 Ill. 576",
      "geography": "Illinois"
    },
    {
      "id": "SRC-ECO-NEW-1",
      "authorOrInstitution": "Appellate Court of Illinois",
      "title": "Snow v. Anderson, 270 Ill. App. 453",
      "publicationDate": "1933-04-11",
      "sourceType": "primary-legislation",
      "accessLevel": "full-text-read",
      "accessed": "2026-12-06",
      "url": "https://static.case.law/ill-app/270/cases/0453-01.json",
      "summary": "Small Loans Act (1917): licensed lenders of $300 or less may charge 'three and one-half per cent per month' on unpaid balances; the note sued on dates from 1926.",
      "reliability": "High for the statute text and holding quoted; official reported opinion.",
      "limitations": "Caselaw Access Project OCR text of the reported opinion; statute quoted or summarised by the court, not the session law itself.",
      "locator": "270 Ill. App. 453",
      "geography": "Illinois"
    },
    {
      "id": "SRC-MED-NEW-1",
      "authorOrInstitution": "Boston Medical and Surgical Journal",
      "title": "Boston Medical and Surgical Journal 195:17 (21 October 1926): Treasury Decision 3939 on liquor prescriptions",
      "publicationDate": "1926-10-21",
      "sourceType": "primary-periodical",
      "accessLevel": "excerpt-read",
      "accessed": "2026-12-06",
      "url": "https://archive.org/details/sim_new-england-journal-of-medicine_1926-10-21_195_17",
      "summary": "T.D. 3939 of 16 October 1926 modified s. 1412 of Regulations 60 (approved 14 March 1924): physicians writing liquor prescriptions on Form 1403 must not name the druggist; that space is left blank.",
      "reliability": "High for the regulation as reported to physicians.",
      "limitations": "OCR text only; secondary report of the Treasury Decision.",
      "locator": "p. 839",
      "geography": "United States"
    },
    {
      "id": "SRC-MED-NEW-2",
      "authorOrInstitution": "New England Journal of Medicine",
      "title": "New England Journal of Medicine 199:19 (8 November 1928): Bureau of Prohibition order on prescription books",
      "publicationDate": "1928-11-08",
      "sourceType": "primary-periodical",
      "accessLevel": "excerpt-read",
      "accessed": "2026-12-06",
      "url": "https://archive.org/details/sim_new-england-journal-of-medicine_1928-11-08_199_19",
      "summary": "Order of 26 October 1928 (Commissioner Doran) amending Regulations 2 ss. 1710 and 1712: prescription blanks printed in duplicate with stubs; duplicate stubs sent monthly to the Administrator; blanks used in serial order; books delivered only on written request in person or by registered mail.",
      "reliability": "High for the regulation as reported.",
      "limitations": "OCR text only; post-1927 change.",
      "geography": "United States"
    },
    {
      "id": "SRC-MED-NEW-3",
      "authorOrInstitution": "U.S. Senate, Committee on the Judiciary, Subcommittee on Improvements in the Federal Criminal Code",
      "title": "Illicit Narcotics Traffic: Hearings, part 9 (Chicago, November 1955)",
      "publicationDate": "1956",
      "sourceType": "primary-government",
      "accessLevel": "excerpt-read",
      "accessed": "2026-12-06",
      "url": "https://archive.org/details/sim_united-states-congress-hearings-prints-and-reports_november-21-and-2-1955",
      "summary": "Chicago police statement lists as a new enforcement step 'the enactment of a new law by the Illinois State Legislature governing the sale, possession, or exchange of hypodermic syringes, needles', requiring sellers' records and prescriptions (Ill. Rev. Stat. pars. 192.33-192.37, passed 11 July 1955); appendix lists it as 'Hypodermic Syringes and Needles (New)'.",
      "reliability": "High for the date of the Illinois syringe law.",
      "limitations": "OCR text only; evidence of absence of a 1927 restriction is by inference from the 1955 'new' law.",
      "locator": "contents p. V; statement about character offset 45500 of the OCR text",
      "geography": "Illinois",
      "publicationDateNote": "Hearings held 1955; volume printed 1956 (date approximate)."
    },
    {
      "id": "SRC-OCC-NEW-2",
      "authorOrInstitution": "U.S. Bureau of Labor Statistics",
      "title": "Labor Laws of the United States with Decisions of Courts Relating Thereto (Bulletin 370)",
      "publicationDate": "1925-05",
      "sourceType": "primary-government",
      "accessLevel": "excerpt-read",
      "accessed": "2026-12-06",
      "url": "https://archive.org/details/laborlawsofunite0000unit",
      "summary": "Illinois barbers' act (Ill. Rev. Stat. ch. 16b): examination fee $3; three years as apprentice, at barber school or in practice; certificate of registration; the board furnishes 'a card or an insignia bearing the seal of the board', posted 'in a conspicuous place in front of his working chair'; renewal by 1 July each year for $1; sanitary rules.",
      "reliability": "High; official compilation of statute text.",
      "limitations": "OCR text only; text as of 1925 (the 1923 amendment on beauty shops not separately checked).",
      "geography": "Illinois"
    },
    {
      "id": "SRC-PER-NEW-1",
      "authorOrInstitution": "U.S. Department of Agriculture, Bureau of Biological Survey",
      "title": "Game Laws for the Season 1927-28 (Farmers' Bulletin 1550)",
      "publicationDate": "1927-08",
      "sourceType": "primary-government",
      "accessLevel": "excerpt-read",
      "accessed": "2026-12-06",
      "url": "https://archive.org/details/sim_farmers-bulletin_1927-08_1550",
      "summary": "Illinois: 'Nonresident citizen: Game, $10.50; fish, $1.25; resident citizen: Game, $1; fish, 50 cents. Hunting licenses not issued to aliens, nor to minors under 16 without written consent of parent or guardian. Issued by village, county, or city clerk.' Owners, children and tenants may hunt own land without licence; Sunday hunting allowed in Illinois; Illinois among states that increased licence fees in 1927.",
      "reliability": "High; federal annual digest of state game laws.",
      "limitations": "OCR text only; the Illinois page image was not checked (leaf n19 checked shows Indiana).",
      "geography": "Illinois"
    },
    {
      "id": "SRC-DOM-NEW-1",
      "authorOrInstitution": "Nettie P. McGill, U.S. Children's Bureau",
      "title": "Child Workers on City Streets (Children's Bureau Publication 188)",
      "publicationDate": "1928",
      "sourceType": "primary-government",
      "accessLevel": "pages-read",
      "accessed": "2026-12-06",
      "url": "https://archive.org/details/childworkersonci00mcgi",
      "summary": "Street-trades law as of 1 May 1928 (state) and 1 January 1928 (ordinances): Illinois had no specific street-trades law; Chicago ordinance barred girls under 18 from selling or distributing newspapers, periodicals or other articles and from bootblacking and other street trades; no minimum age for boys, though a child under 10 selling on the street could be declared dependent under state law; night work barred for boys under 14 from 8 p.m. to 5 a.m.; ordinance provision requiring boys 14-16 to carry an employment certificate at night noted as out of date.",
      "reliability": "High; federal survey with dated legal tables.",
      "limitations": "Law as of 1928; one page read from the image.",
      "locator": "p. 56 (leaf n67)",
      "geography": "Chicago"
    }
  ],
  "priceObservations": [
    {
      "id": "PR-ARM-NEW-1",
      "equipmentId": "EQ-ARM-0051",
      "itemAsListed": "Illinois hunting licence, resident citizen (game)",
      "amount": 1,
      "currency": "USD",
      "unit": "per licence year",
      "priceType": "license",
      "date": "1927",
      "place": "Illinois",
      "seller": "County, city or village clerk",
      "observationType": "documented",
      "confidence": "directly-documented",
      "sourceId": "SRC-PER-NEW-1",
      "locator": "Illinois entry (leaf about n19)",
      "notes": "Season 1927-28. About 2.0 hours at the NICB unskilled 49c an hour. Same total as the 1919 fee in PR-ARM-0044."
    },
    {
      "id": "PR-ARM-NEW-2",
      "equipmentId": "EQ-ARM-0051",
      "itemAsListed": "Illinois hunting licence, nonresident citizen (game)",
      "amount": 10.5,
      "currency": "USD",
      "unit": "per licence year",
      "priceType": "license",
      "date": "1927",
      "place": "Illinois",
      "seller": "County, city or village clerk",
      "observationType": "documented",
      "confidence": "directly-documented",
      "sourceId": "SRC-PER-NEW-1",
      "locator": "Illinois entry (leaf about n19)",
      "notes": "Season 1927-28. About 21.4 hours at 49c. Not issued to aliens."
    },
    {
      "id": "PR-COM-NEW-1",
      "equipmentId": "EQ-COM-0088",
      "itemAsListed": "Posting various volumes of Sanborn Atlases (Bureau of Maps and Plats, requisition M-17)",
      "amount": 666,
      "currency": "USD",
      "unit": "per order (several volumes)",
      "priceType": "maintenance",
      "date": "1927-03-14",
      "place": "Chicago",
      "seller": "Sanborn Map Co.",
      "observationType": "documented",
      "confidence": "directly-documented",
      "sourceId": "SRC-OCC-027",
      "locator": "Council Journal 6 April 1927, p. 5866 (leaf n1343, page image read)",
      "notes": "City payment for the correction (posting) service on its own atlases; number of volumes not stated. About 27.6 weeks of NICB unskilled pay; an institutional cost."
    },
    {
      "id": "PR-COM-NEW-2",
      "equipmentId": "EQ-COM-0003",
      "itemAsListed": "Illinois Bell Chicago telephone operator, weekly salary used in 1923 training-cost study",
      "amount": 15,
      "currency": "USD",
      "unit": "per week",
      "priceType": "wage",
      "date": "1923-06-30",
      "place": "Chicago",
      "seller": "Illinois Bell Telephone Co. (employer)",
      "observationType": "documented",
      "confidence": "directly-documented",
      "sourceId": "SRC-COM-047",
      "locator": "Sloan testimony, printed pp. 131-133 (leaves n757-759, page images read)",
      "notes": "Pay of switchboard operators (Illinois Bell employees). The OCR reads $19; the page image reads $15. Loop operators $1.00 a week more. 62% of the NICB unskilled male $24.13; 1923 scale, not 1927."
    },
    {
      "id": "PR-OCC-NEW-1",
      "equipmentId": "EQ-OCC-0029",
      "itemAsListed": "Deputy Inspector of Weights and Measures, 15 at $2,280.00 (Department of Weights and Measures)",
      "amount": 2280,
      "currency": "USD",
      "unit": "per year",
      "priceType": "wage",
      "date": "1927-01-19",
      "place": "Chicago",
      "seller": "City of Chicago",
      "observationType": "documented",
      "confidence": "directly-documented",
      "sourceId": "SRC-ECO-007",
      "locator": "1927 appropriation ordinance, pp. 5209-5210 (OCR)",
      "notes": "Pay of the city inspectors who tested trade scales and measures; other deputies at $2,160, $2,040 and $1,920 (5 each); Inspector $5,000; chief deputy $3,600. $43.85 a week, 1.8 times NICB unskilled pay. In 1926 the department made 89,448 scale and measure inspections (Mayor's message, vol. 103, about p. 4560)."
    },
    {
      "id": "PR-OCC-NEW-2",
      "equipmentId": "EQ-OCC-0042",
      "itemAsListed": "Illinois barber's examination fee (State Board of Barber Examiners)",
      "amount": 3,
      "currency": "USD",
      "unit": "per examination",
      "priceType": "license",
      "date": "1925",
      "place": "Illinois",
      "seller": "State Board of Barber Examiners",
      "observationType": "documented",
      "confidence": "directly-documented",
      "sourceId": "SRC-OCC-NEW-2",
      "locator": "Illinois, Barbers (Ill. Rev. Stat. ch. 16b)",
      "notes": "Statute as compiled May 1925; strongly inferred unchanged in 1927. About 6.1 hours at 49c."
    },
    {
      "id": "PR-OCC-NEW-3",
      "equipmentId": "EQ-OCC-0042",
      "itemAsListed": "Illinois barber's annual renewal card or insignia",
      "amount": 1,
      "currency": "USD",
      "unit": "per year",
      "priceType": "license",
      "date": "1925",
      "place": "Illinois",
      "seller": "State Board of Barber Examiners",
      "observationType": "documented",
      "confidence": "directly-documented",
      "sourceId": "SRC-OCC-NEW-2",
      "locator": "Illinois, Barbers (Ill. Rev. Stat. ch. 16b)",
      "notes": "Renewal due by 1 July; card or insignia posted in front of the working chair. About 2.0 hours at 49c."
    }
  ],
  "availabilityObservations": [
    {
      "id": "AV-MED-NEW-1",
      "equipmentId": "EQ-MED-0014",
      "region": "Illinois",
      "date": "1927",
      "population": "General public and medical users",
      "classification": "specialist",
      "practicalAccess": "open",
      "basis": "Illinois first regulated the sale, possession or exchange of hypodermic syringes and needles by an act passed 11 July 1955, described in 1955 as a new law; no earlier Illinois restriction was found.",
      "confidence": "strongly-inferred",
      "sourceIds": [
        "SRC-MED-NEW-3"
      ],
      "notes": "Legal position only: no state restriction on retail sale in 1927. Federal Harrison Act rules governed the narcotics, not the instruments. Shown as ordinary medical supplies, with no procurement or dosing detail (owner narcotics ruling)."
    }
  ]
}```

## Register updates

Replacement text for each entry's status or update line in `unresolved-questions.md`. Verdicts are explained in [README.md](README.md).

| UQ ID | New status | Replacement status/answer text |
|---|---|---|
| UQ-008 | partly answered (unchanged) | **Update (EQT-093):** no new evidence. Council vols 102-104 hold no pawnbroker amendment in 1926-27 (one 1923 order, filed). Corporation Counsel opinions remain the route. |
| UQ-022 | answered | **Answered (EQT-093).** *Illinois Crime Survey* p. 603, Table 2 (Cook County coroner, page image read; SRC-ARM-008). Murders: shot 242 (1926) and 235 (1927); cut or stabbed 45 and 52; blunt instrument 17 and 18; of 380 each year. All homicides: 739 and 699. Knife and razor are not separated. Non-fatal assaults are not tabulated. |
| UQ-033 | narrowed | **Update (EQT-093):** no Illinois machine-gun case before *People v. McMahon*, 359 Ill. 97 (1934), which cites Smith's Stat. 1933 ch. 38 par. 414a. The act dates from 1928-33. Strongly inferred: no state machine-gun statute in 1927. Route: Laws of Illinois 1931/1933 (REQ-HATHI-IL). |
| UQ-034 | partly answered | **Update (EQT-093):** the Toman orders of 3 Nov 1926 asked for *state* legislation against periodicals advertising firearms and against silencers. They were referred to the Committee on Judiciary (vol. 103). The Springfield outcome is unknown. |
| UQ-038 | answered | **Answered (EQT-093)** in summary: Imlay, ABA Journal Nov 1926, pp. 767-769 (SRC-ARM-NEW-1). Licence-to-carry model; under-12-inch barrel; armed-crime penalty; no sale to minors under 18; no same-day delivery; dealer licensing; marks-alteration offence. The verbatim text is not read. |
| UQ-039 | answered | **Answered (EQT-093).** Criminal Code R.S.C. 1927 c. 36 ss. 115-125 (SRC-ARM-NEW-3). Permit (Form 76) to carry concealable weapons including sheath and bowie knives and knuckles; sales only to permit holders, with records; aliens need a permit for any firearm; no pistol to under-16s. |
| UQ-040 | partly answered | **Update (EQT-093):** Indiana Acts 1925 ch. 207. Armed crime without a permit is a separate felony (*Guetling*, 199 Ind. 630, 1927). Permit to carry from the circuit court clerk on two freeholders' signatures; outside pistol placards forbidden (ABA Journal Sept 1925). Dealer rules are still open. |
| UQ-042 | answered | **Answered (EQT-093).** In force in 1927: the 1925 act (Laws 1925 p. 339), which repealed the 1919 act, so any 1923 amendment is moot. Not amended in 1927 (*Forsyth*, 339 Ill. 381, citing Cahill 1927); first amendment 29 June 1931 (s. 2a). Upheld in *Saltis*, 328 Ill. 494 (Apr 1927). |
| UQ-043 | answered | **Answered (EQT-093)** as law: *Borgeson* (1929) and *Malega* (1930) hold that the carrying and display parts of s. 56 were impliedly repealed by the 1919 and 1925 acts. *Davies*, 354 Ill. 168 (1933) later cites s. 56 for pistol display (inconsistency noted). No 1925-27 knife-display prosecution was found. |
| UQ-044 | open (accept as unknown) | **Update (EQT-093):** no Illinois case on knuckle-guard knives 1920-35 (CAP). Accept as unknown: a GM grey area. |
| UQ-054 | partly answered | **Update (EQT-093):** s. 15 rewritten 1923 (damages up to $10,000; Industrial Commission the exclusive remedy for s. 2 occupations; *Zurich*, 331 Ill. 576, 1928). Enforcement by the Department of Factory Inspection (ss. 11-12). Chicago lead and silicosis suits found. Enforcement volume is open. |
| UQ-076 | narrowed | **Update (EQT-093):** 55 combined fire-alarm and police telegraph boxes added in 1926. Police Signal Division of 125 operators. Vollmer (Crime Survey pp. 367-368): no means for the desk sergeant to reach the man on the beat. Box count, call interval and citizen keys are open (REQ-CPD). |
| UQ-078 | partly answered | **Update (EQT-093):** Medical Practice Act of 25 June 1917; barbers' act: $3 examination, $1 annual renewal, a sealed card posted at the chair (BLS Bul. 370; SRC-OCC-NEW-2). Physician and nurse fees are open. |
| UQ-083 | answered | **Answered (EQT-093).** 1926: 109,570 inspections (89,448 scales and measures), 550 fined cases, $74,799 fees (Mayor's message, vol. 103). 1927 staff: Inspector $5,000, chief deputy $3,600, 30 deputies at $1,920-$2,280, 2 taximeter inspectors. |
| UQ-109 | partly answered | **Update (EQT-093):** Illinois first regulated syringe sales by an act of 11 July 1955, called "new" in 1955 Senate hearings (SRC-MED-NEW-3). Strongly inferred: no Illinois restriction in 1927. Harrison Act rules for 1927 are still unconfirmed. |
| UQ-142 | partly answered | **Update (EQT-093):** Landesco (Crime Survey pp. 1062-1063): about 60,000 persons a year printed; prints of first arrests discarded after a year; registration at the officer's discretion; out-of-state exchange poor. Many Illinois departments used the federal Division of Identification (p. 582). Staff total is open. |
| UQ-144 | open | **Update (EQT-093):** no reported opinion states the bond, seal or fee rules. Route: Cahill 1927 ch. 99 (REQ-HATHI-IL). |
| UQ-146 | answered | **Answered (EQT-093).** Form 1403 continued; T.D. 3939 (16 Oct 1926) required the druggist's name to be left blank (SRC-MED-NEW-1). Duplicate stubs and serial use came only with the order of 26 Oct 1928 (SRC-MED-NEW-2). |
| UQ-166 | narrowed | **Update (EQT-093):** ordinance of 18 May 1927 (vol. 104 pp. 256-257): halls up to 900 seats need two interior stairways and one stairway fire escape, 18 in. per 100 persons. Council waivers occurred (900 N. Michigan). Sprinklers and standpipes are open. |
| UQ-178 | answered | **Answered (EQT-093).** Small Loans Act, in force 1 July 1917: licence (Dept of Trade and Commerce) and bond for loans of $300 or less; 3½% a month on unpaid balances (*Snow v. Anderson*, 270 Ill. App. 453; SRC-ECO-NEW-1); written wage assignments. |
| UQ-185 | narrowed | **Update (EQT-093):** the Council Journal for 22 Jul - 3 Nov 1926 is not on archive.org (vols 102/103 skip it). No weapons, dress or pawn amendments in vols 102-103. Route: printed journal (REQ-MC1922). |
| UQ-187 | open | **Update (EQT-093):** patrolmen are a lump sum ($11,460,000) in the 1927 appropriation. *Financial Statistics of Cities* 1927 has no police-employee table. Route: REQ-CPD. |
| UQ-192 | partly answered | **Update (EQT-093):** reported cases 1922-27: *Brown v. Owl Drug* (1924), *Dudley v. Inglaterra* (1925), *Pickett v. Kuchan* (1926; $70; penalty $25-$500). Amendment history is open. |
| UQ-194 | open (accept as unknown) | **Update (EQT-093):** no reported s. 3 prosecution, 1925-35. Accept as unknown: dealer practice varied. |
| UQ-199 | open | **Update (EQT-093):** nothing found in archive.org FTS or Illinois and Indiana case law. Lead: *McCabe v. Atchison*, 235 U.S. 151 (1914), on Pullman access under the Oklahoma separate-coach law (not read). |
| UQ-208 | answered | **Answered (EQT-093).** FB 1550 (Aug 1927): resident game $1, non-resident $10.50; fish 50c and $1.25; none to aliens; under-16s need written consent; issued by village, county or city clerk. |
| UQ-237 | partly answered | **Update (EQT-093):** the city paid Sanborn Map Co. $666.00 for "Posting various volumes of Sanborn Atlases" (requisition 3/14/27; vol. 103 p. 5866, image read). The private subscription price is open. |
| UQ-256 | open | **Update (EQT-093):** no new evidence. Route: CBA *Record* and ISBA *Proceedings* 1924-32. |
| UQ-257 | open | **Update (EQT-093):** case law gives only the store-detective contract rate ($10 a day per detective, SRC-SEC-039). No shadowing or divorce rates were found. |
| UQ-262 | open | **Update (EQT-093):** no earlier source than *Cocot* (1933). Route: Cahill 1927 ch. 38 (REQ-HATHI-IL). |
| UQ-266 | answered | **Answered (EQT-093).** McGill 1928 p. 56 (SRC-DOM-NEW-1): no Illinois street-trades law. A Chicago ordinance barred girls under 18 from street trades and boys under 14 from 8 p.m.-5 a.m. work. No minimum age or badge for boys; under-10 street sellers could be declared dependent. |
| UQ-270 | partly answered | **Update (EQT-093):** 1923 operator salary $15 a week, Loop +$1 (*Smith v. Illinois Bell* record pp. 131-133, image read). Chicago Division operators' wages $10.96 million (1925). The 1927 scale is open. |
| UQ-271 | open | **Update (EQT-093):** no Chicago figure. Tribune want-ad OCR is unusable; page images are the route. |
