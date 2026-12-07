# Proposed registry changes: professional fees, second pass (EQT-080, batch EQB-008)

These are proposals only. This task did not edit `registry/records/*.json`, the shared registers or `character-profiles.json`. An integrator assigns final IDs.

Provisional IDs: `SRC-SEC-NEW-n`, `SRC-MED-NEW-n`, `PR-SEC-NEW-n`, `PR-MED-NEW-n`, `REL-SEC-NEW-n`. The objects below were checked against `registry/equipment.schema.json` by `/tmp/claude-0/s/441526763285/scratchpad/EQT-080/validate.py`, which put real-format IDs in place of the provisional ones (see "Validation" at the end).

Targets: `registry/records/security-and-investigation.json` (sources, prices, relationships, edits to EQ-SEC-0036, -0063, -0069, -0070) and `registry/records/medical-and-scientific.json` (sources, prices, edits to EQ-MED-0011 and EQ-MED-0079). No new equipment records and no availability observations are proposed.

Duplicate check: none of the URLs below is used by an existing source in any records file (checked 2026-12-06). SRC-SEC-044 (Smith, *Justice and the Poor*) is a different work from Smith and Bradway's BLS Bulletin 398.

## 1. security-and-investigation.json: new sources (12)

```json
[
  {
    "id": "SRC-SEC-NEW-1",
    "authorOrInstitution": "Appellate Court of Illinois, First District (via Caselaw Access Project)",
    "title": "Cocot v. Board of Commissioners of Cook County, 273 Ill. App. 75 (1933)",
    "publicationDate": "1933-12-13",
    "sourceType": "primary-government",
    "accessLevel": "full-text-read",
    "accessed": "2026-12-06",
    "url": "https://static.case.law/ill-app/273/cases/0075-01.json",
    "summary": "Taxpayer's bill against the Cook County board. On 28 February 1931 the board appropriated $26,420 for 'the public defender division of the criminal court of Cook county' ($17,050 spent when the bill was filed). The county answered that from 1 October 1930 to 30 September 1931 the office defended 55 homicide cases, saving about $13,750 in assigned-counsel fees. The court held the board 'without power to create the department' before the Act of 6 July 1933 'in relation to the office of public defender in counties containing more than 500,000 inhabitants'. The opinion quotes the capital-case assigned-counsel statute (Cahill ch. 38 para. 754): appointed counsel for an indigent capital defendant 'not to exceed fifteen dollars ($15.00) per day' for up to five days' preparation, 'not to exceed twenty-five ($25.00) per day' for each trial day, total 'not [to] exceed the sum of two hundred fifty dollars ($250.00) for any defendant', paid by the county; a further maximum of $250 for a writ of error in a death sentence.",
    "reliability": "Appellate opinion reciting the county's resolution, its answer and the statutes; strong for dates and amounts.",
    "limitations": "The county's savings figures are its own pleading. The opinion does not say when the assigned-counsel fee provision was enacted, so it is not shown to have been in force in 1927.",
    "locator": "CAP case id 5627992",
    "geography": "Cook County, Illinois"
  },
  {
    "id": "SRC-SEC-NEW-2",
    "authorOrInstitution": "Goldman (Journal of the American Judicature Society), quoting Benjamin C. Bachrach",
    "title": "Public Defender Plan, Journal of the American Judicature Society 23, no. 2 (August 1939)",
    "publicationDate": "1939-08",
    "sourceType": "primary-periodical",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/sim_judicature_1939-08_23_2",
    "summary": "Quotes Cook County's first public defender: 'Since the Public Defender's office began operating on October 1, 1930, all of such cases [capital cases] have been tried by the public defender, and up to September 21, 1938, there have been 590. Thus, $147,500.00 was saved.' Appropriations for the office from 1 October 1930 to 1 December 1938 were about $156,720; 12,753 cases had been disposed of by 1 September 1938.",
    "reliability": "Statement by the office's head, printed in a bar reform journal; agrees with the county's answer in Cocot (1 October 1930).",
    "limitations": "OCR text of the issue read through archive.org; advocacy piece for public defenders. The author's first name was not read.",
    "locator": "Vol. 23, no. 2, 'Public Defender Plan'",
    "geography": "Cook County, Illinois"
  },
  {
    "id": "SRC-SEC-NEW-3",
    "authorOrInstitution": "American Bar Association Journal",
    "title": "Article on public defender systems, American Bar Association Journal 39, no. 10 (October 1953)",
    "publicationDate": "1953-10",
    "sourceType": "secondary-institutional",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/sim_aba-journal_1953-10_39_10",
    "summary": "'In 1930, Chicago created a public defender. Benjamin Bachrach, a well-known Chicago criminal lawyer, was appointed the first public defender of Cook County (Chicago), at a salary of $7500 a year. Five assistants were also appointed, three at $3600 a year, one at $3000 and one at $2400.' Names his successor, Francis I. McCurrie, and says there were by 1953 also public defenders in the Municipal Court and the Boys' Court.",
    "reliability": "Retrospective account 23 years after the event; consistent with Cocot and the 1939 Judicature article on the year.",
    "limitations": "OCR text; column breaks garble some words. The article's title and author were not recorded from the OCR. The salaries are read as those set at the 1930 appointment, which the wording implies but no 1930 source confirms.",
    "locator": "October 1953 issue, section 'The Need for a Public Defender System' and preceding paragraph",
    "geography": "Cook County, Illinois"
  },
  {
    "id": "SRC-SEC-NEW-4",
    "authorOrInstitution": "Reginald Heber Smith and John S. Bradway, U.S. Bureau of Labor Statistics",
    "title": "Growth of Legal-Aid Work in the United States (BLS Bulletin 398)",
    "publicationDate": "1926-01",
    "sourceType": "primary-government",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://fraser.stlouisfed.org/files/docs/publications/bls/bls_0398_1926.pdf",
    "summary": "Survey of legal aid to about 1925. Fee table by city (Boston 50 cents or $1 registration plus 10 per cent; Buffalo 25 cents; Cleveland 25 or 50 cents; Minneapolis 25 cents plus 10 per cent); Chicago is not in the table. 'Of the various societies and bureaus as to which definite information is available 10 charge registration fees and 37 do not; 8 charge a commission ... and 37 do not. All of the public bureaus, except St. Louis, are free. Nearly all of the offices which are conducted as departments of organized charity societies (as the united, federated, or associated charities) charge no fees.' The Chicago organisation had, 'primarily for financial reasons', become part of the United Charities of Chicago before 1921. Notes a Jewish Social Service Bureau legal department in Chicago and that the Yellow Cab Co. of Chicago had its legal staff give legal aid to employees. On defence of the poor, the Chicago Bar Association's committee acted as an informal voluntary defender with Northwestern University law students assisting; no Chicago records were available.",
    "reliability": "Federal survey written by the leading legal aid authorities of the day.",
    "limitations": "Text layer of a scanned PDF (pdftotext). It does not state Chicago's fee practice directly; that Chicago charged nothing by about 1925 is inferred from the United Charities affiliation and the general statement.",
    "locator": "Printed pp. 50, 59, 65, 78-81 (PDF pp. 56, 59, 71, 84-87)",
    "geography": "United States; Chicago entries"
  },
  {
    "id": "SRC-SEC-NEW-5",
    "authorOrInstitution": "Appellate Court of Illinois, Second District (via Caselaw Access Project)",
    "title": "McQueeny v. County of Whiteside, 286 Ill. App. 345 (1936)",
    "publicationDate": "1936-04-13",
    "sourceType": "primary-government",
    "accessLevel": "full-text-read",
    "accessed": "2026-12-06",
    "url": "https://static.case.law/ill-app/286/cases/0345-01.json",
    "summary": "A detective agency hired by Whiteside County (downstate Illinois) in 1930-32 to gather Prohibition evidence was told 'the rate of $10 per day for each investigator, with necessary expenses, was satisfactory'. It billed $8,260 'for investigations at $10 per day' (826 investigator-days) and $5,945.76 for expenses, $14,205.76 in all. The court cites the 1929 Illinois act on detectives and investigators: no county may employ a detective 'on a compensation basis other than that of time, and in no event shall compensation ... be contingent on the success of the investigation or prosecution'.",
    "reliability": "Appellate opinion stating the agreed rate and the agency's claim.",
    "limitations": "A public client in a rural county, not a private Chicago client. The agency is not named in the opinion text read here beyond the plaintiff's name.",
    "locator": "CAP case id 5617238",
    "geography": "Whiteside County, Illinois"
  },
  {
    "id": "SRC-SEC-NEW-6",
    "authorOrInstitution": "Supreme Court of Illinois (via Caselaw Access Project)",
    "title": "People v. Jerry, 377 Ill. 493 (1941)",
    "publicationDate": "1941-09-17",
    "sourceType": "primary-government",
    "accessLevel": "full-text-read",
    "accessed": "2026-12-06",
    "url": "https://static.case.law/ill/377/cases/0493-01.json",
    "summary": "Upholds the state detective act against a Chicago night watch-service man fined $25 and costs for working without a certificate of registration (July 1940). He had a route of customers who each paid 'a monthly stipend ... of approximately three dollars'. Before the act such men applied to the Chicago police department for appointment, with a badge, as special policemen; after it the department refused further appointments.",
    "reliability": "Supreme Court opinion on agreed facts.",
    "limitations": "Events of 1940, after the act; evidence for the pre-act special-policeman route only by the court's description.",
    "locator": "CAP case id 2545930",
    "geography": "Chicago"
  },
  {
    "id": "SRC-SEC-NEW-7",
    "authorOrInstitution": "Margaret C. Norton, Illinois State Archives",
    "title": "History of State Departments, Illinois Government, 1787-1943 (vol. 2)",
    "publicationDate": "1953",
    "publicationDateNote": "Undated compilation; the copy read cites session laws up to 1953, so it was compiled about then. archive.org metadata gives no reliable date.",
    "sourceType": "secondary-reference",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/historyofstatede02nort",
    "summary": "Bibliography of Illinois statutes by department. 'Detectives Licensed by REGISTRATION AND EDUCATION, DEPARTMENT OF, 1933-- ... An act to provide for licensing and regulating detectives and detective agencies. Ap. June 26, 1933. L. 1933, p. 469. Amended L. 1937, p. 491.' 'Bail Bonds, Acts Regulating Business of 1931. An act regulating the business of giving bail in criminal and quasi-criminal cases and providing for the licensing of persons, firms or corporations who engage in that business ... Ap. June 29, 1931. L. 1931, p. 437; amended L. 1933, p. 467.'",
    "reliability": "Compiled by the Illinois State Archivist from the session laws; gives page citations.",
    "limitations": "OCR text. A second copy (historyofstatede21nort) reads 'June 25' for the detective act; 26 June is taken as correct because it also appears in later citations seen only as search snippets.",
    "locator": "Entries 'Detectives' and 'Bail Bonds'",
    "geography": "Illinois"
  },
  {
    "id": "SRC-SEC-NEW-8",
    "authorOrInstitution": "Appellate Court of Illinois (via Caselaw Access Project)",
    "title": "Luthmers v. Hazel, 212 Ill. App. 199 (1918)",
    "publicationDate": "1918-11-01",
    "sourceType": "primary-government",
    "accessLevel": "full-text-read",
    "accessed": "2026-12-06",
    "url": "https://static.case.law/ill-app/212/cases/0199-01.json",
    "summary": "Malicious-prosecution suit over forgery charges brought in Chicago in 1915-16. 'Appellee's bail was fixed at $1,500, which made it necessary for him to employ bondsmen, costing him $75.' Re-arrested and held two days in jail, 'His bail was fixed at $5,000 on each indictment, and that time it cost him $225 for bondsmen.' He 'paid out for bondsmen, attorney fees and other expenses in his defense the sum of $2,600'.",
    "reliability": "Facts recited by the appellate court from the trial record.",
    "limitations": "Events of 1915-16, a decade before 1927. The number of indictments in the second arrest is not stated in the passage read, so the percentage for $225 is uncertain (4.5% if one $5,000 bond, 2.25% if two).",
    "locator": "CAP case id 5807453",
    "geography": "Chicago"
  },
  {
    "id": "SRC-SEC-NEW-9",
    "authorOrInstitution": "Columbia Law Review (unsigned 'Current Legislation' note)",
    "title": "Criminal Bail Bonds, Columbia Law Review 21 (1921), pp. 592-595",
    "publicationDate": "1921",
    "sourceType": "primary-periodical",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/jstor-1111155",
    "summary": "On New York hearings before Magistrate Simpson: 'responsible surety companies receiving regularly two per cent premium upon bail bonds', with agents and 'satellites' beyond the companies' control; a woman was 'charged forty dollars by a professional bondsman for a three hundred dollar bond'; 'Charges of five per cent seem not to have been unusual.' Proposes a 2 per cent cap and a total over 3 per cent prima facie excessive. Cites Chamberlin (Chicago Crime Commission, 1920): in Chicago in 1919, 426 bonds forfeited, over $1,400,000, of which $20,000 was collected; a Chicago professional bondsman with $3,375 of scheduled property stood surety on $269,500 of bonds in six months.",
    "reliability": "Law review note citing hearing testimony and the Journal of Criminal Law.",
    "limitations": "Charge figures are New York; the Chicago figures concern forfeitures, not fees. JSTOR Early Journal Content OCR.",
    "locator": "pp. 592-595 and notes",
    "geography": "New York City; Chicago"
  },
  {
    "id": "SRC-SEC-NEW-10",
    "authorOrInstitution": "The National Underwriter",
    "title": "Report on the new Illinois bail bond laws, The National Underwriter, 9 July 1931",
    "publicationDate": "1931-07-09",
    "sourceType": "primary-trade-journal",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/sim_property-casualty-360_1931-07-09_28",
    "summary": "Under the new Illinois laws 'every corporation and personal bondsman must deposit $5,000 with the director of trade and commerce; every time a bail bond is executed, an affidavit must be filed setting up what collateral has been given; maximum rate of 10 percent for the first $100 and 5 percent for each additional $100 is authorized; (the Towner rate is 2 percent); each corporation and bondsman must pay a $25 license fee'. Remission of forfeitures within 15 months is now allowed. Only a few surety companies were writing bail in Illinois.",
    "reliability": "Insurance trade weekly reporting the statute when signed.",
    "limitations": "OCR text; reports the 1931 statute, not 1927 practice. The 2 per cent 'Towner rate' is the surety companies' manual rate.",
    "locator": "Issue of 9 July 1931, Illinois bail bond item",
    "geography": "Illinois"
  },
  {
    "id": "SRC-SEC-NEW-11",
    "authorOrInstitution": "The Eastern Underwriter",
    "title": "Bail Bond Bureau formed, The Eastern Underwriter, 8 August 1930",
    "publicationDate": "1930-08-08",
    "sourceType": "primary-trade-journal",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/sim_insurance-eastern-underwriter_1930-08-08_31_32",
    "summary": "A Bail Bond Bureau of surety companies formed in New York (manager from National Surety): 'Bail bonds will be written at $20 a thousand. Statutory bonds will be written at $30 a thousand.' Member companies include American Surety, Fidelity & Deposit and National Surety.",
    "reliability": "Insurance trade weekly.",
    "limitations": "New York, 1930; a comparator for corporate surety rates only.",
    "locator": "Issue of 8 August 1930, 'Will Put An End To Bad Situation In Courts'",
    "geography": "New York City"
  },
  {
    "id": "SRC-SEC-NEW-12",
    "authorOrInstitution": "Supreme Court and Appellate Court of Illinois (via Caselaw Access Project)",
    "title": "People v. Adams, 351 Ill. 79 (1932); People v. Kelly, 285 Ill. App. 57 (1936)",
    "publicationDate": "1936-04-20",
    "publicationDateNote": "Opinions of 23 December 1932 and 20 April 1936; the date given is the later.",
    "sourceType": "primary-government",
    "accessLevel": "full-text-read",
    "accessed": "2026-12-06",
    "url": "https://static.case.law/ill/351/cases/0079-01.json",
    "summary": "Both apply the 1931 act regulating the business of giving bail. Kelly quotes it: a person counts as being in the business if he gives bail for a consideration and has acted as surety in more than two other unrelated cases within the preceding month, and must be licensed; the court may refuse a bond secured with feloniously obtained property.",
    "reliability": "Appellate opinions quoting the statute.",
    "limitations": "Post-1931; they show the act existed and how it worked, not 1927 practice. Kelly is at https://static.case.law/ill-app/285/cases/0057-01.json.",
    "locator": "CAP case ids 5297725, 3352702",
    "geography": "Illinois"
  }
]
```

## 2. security-and-investigation.json: new price observations (12)

```json
[
  {
    "id": "PR-SEC-NEW-1",
    "equipmentId": "EQ-SEC-0063",
    "itemAsListed": "Bondsmen for bail fixed at $1,500 (forgery indictment, Criminal Court of Cook County)",
    "amount": 75,
    "currency": "USD",
    "unit": "per bond (5 per cent of $1,500 bail)",
    "priceType": "fee",
    "date": "1915",
    "place": "Chicago",
    "seller": "Professional bondsmen (unnamed)",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-SEC-NEW-8",
    "locator": "212 Ill. App. 199",
    "notes": "The only Chicago bondsman's charge found. A decade before 1927 and before the 1931 rate cap."
  },
  {
    "id": "PR-SEC-NEW-2",
    "equipmentId": "EQ-SEC-0063",
    "itemAsListed": "Bondsmen for bail of $5,000 on each indictment (second arrest)",
    "amount": 225,
    "currency": "USD",
    "unit": "per arrest (one or two $5,000 bonds)",
    "priceType": "fee",
    "date": "1916-01",
    "place": "Chicago",
    "seller": "Professional bondsmen (unnamed)",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-SEC-NEW-8",
    "locator": "212 Ill. App. 199",
    "notes": "Bail for the January 1916 term. 4.5 per cent if one $5,000 bond, 2.25 per cent if two; the number of indictments is not stated in the passage read."
  },
  {
    "id": "PR-SEC-NEW-3",
    "equipmentId": "EQ-SEC-0063",
    "itemAsListed": "Surety companies' regular premium on bail bonds",
    "amount": 2,
    "currency": "USD",
    "unit": "per cent of bail (premium)",
    "priceType": "fee",
    "date": "1921",
    "place": "New York City",
    "seller": "Surety companies",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-SEC-NEW-9",
    "locator": "Columbia Law Review 21, p. 592",
    "notes": "Comparator. The 1931 Illinois report calls the 2 per cent manual rate the 'Towner rate' (SRC-SEC-NEW-10)."
  },
  {
    "id": "PR-SEC-NEW-4",
    "equipmentId": "EQ-SEC-0063",
    "itemAsListed": "Professional bondsman's charge for a $300 bond (Magistrate's Court)",
    "amount": 40,
    "currency": "USD",
    "unit": "per bond (about 13 per cent of $300 bail)",
    "priceType": "fee",
    "date": "1921",
    "place": "New York City",
    "seller": "Professional bondsman",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-SEC-NEW-9",
    "locator": "Columbia Law Review 21, p. 593 n.",
    "notes": "Comparator, cited as an extortionate case; the note says charges of 5 per cent 'seem not to have been unusual'."
  },
  {
    "id": "PR-SEC-NEW-5",
    "equipmentId": "EQ-SEC-0063",
    "itemAsListed": "Bail Bond Bureau rate for bail bonds",
    "amount": 20,
    "currency": "USD",
    "unit": "per $1,000 of bail",
    "priceType": "fee",
    "date": "1930-08-08",
    "place": "New York City",
    "seller": "Bail Bond Bureau of surety companies",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-SEC-NEW-11",
    "locator": "Eastern Underwriter, 8 August 1930",
    "notes": "Comparator. Statutory bonds $30 per $1,000."
  },
  {
    "id": "PR-SEC-NEW-6",
    "equipmentId": "EQ-SEC-0063",
    "itemAsListed": "Maximum bail bond rate under the 1931 Illinois act: 10 per cent of the first $100, 5 per cent of each additional $100",
    "amount": 5,
    "amountHigh": 10,
    "currency": "USD",
    "unit": "per cent of bail (statutory maximum: 10 on the first $100, 5 on each further $100)",
    "priceType": "fee",
    "date": "1931-07",
    "place": "Illinois",
    "seller": null,
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-SEC-NEW-10",
    "locator": "National Underwriter, 9 July 1931",
    "notes": "A cap, not a market price; enacted after 1927 (approved 29 June 1931, SRC-SEC-NEW-7). On $1,000 bail the cap works out at $55."
  },
  {
    "id": "PR-SEC-NEW-7",
    "equipmentId": "EQ-SEC-0063",
    "itemAsListed": "Bondsman's licence fee under the 1931 act",
    "amount": 25,
    "currency": "USD",
    "unit": "per licence",
    "priceType": "license",
    "date": "1931-07",
    "place": "Illinois",
    "seller": "Director of Trade and Commerce",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-SEC-NEW-10",
    "locator": "National Underwriter, 9 July 1931",
    "notes": "With a $5,000 deposit. No such licence existed in 1927."
  },
  {
    "id": "PR-SEC-NEW-8",
    "equipmentId": "EQ-SEC-0069",
    "itemAsListed": "Agency investigators for Prohibition evidence: '$10 per day for each investigator, with necessary expenses'",
    "amount": 10,
    "currency": "USD",
    "unit": "per investigator per day, plus expenses",
    "priceType": "fee",
    "date": "1930",
    "place": "Whiteside County, Illinois",
    "seller": "Detective agency (plaintiff McQueeny)",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-SEC-NEW-5",
    "locator": "286 Ill. App. 345",
    "notes": "Illinois comparator, public client. 826 investigator-days billed ($8,260) and $5,945.76 expenses, about $7.20 of expenses per investigator-day (derived). Same $10 rate as the Chicago store contract (PR-SEC-0037 series) and Thiel's 1924 figure."
  },
  {
    "id": "PR-SEC-NEW-9",
    "equipmentId": "EQ-SEC-0070",
    "itemAsListed": "Appointed counsel for an indigent capital defendant: up to $15 a day for up to five days' preparation, up to $25 for each trial day",
    "amount": 15,
    "amountHigh": 25,
    "currency": "USD",
    "unit": "per day (statutory maximum, paid by the county)",
    "priceType": "fee",
    "date": "1933",
    "place": "Illinois",
    "seller": "Court-appointed attorney",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-SEC-NEW-1",
    "locator": "273 Ill. App. 75, quoting Cahill ch. 38 para. 754",
    "notes": "Text as in force when quoted in 1933; the year of enactment was not found, so use for 1927 needs care."
  },
  {
    "id": "PR-SEC-NEW-10",
    "equipmentId": "EQ-SEC-0070",
    "itemAsListed": "Appointed counsel in a capital case, total for any defendant",
    "amount": 250,
    "currency": "USD",
    "unit": "per defendant (statutory maximum)",
    "priceType": "fee",
    "date": "1933",
    "place": "Illinois",
    "seller": "Court-appointed attorney",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-SEC-NEW-1",
    "locator": "273 Ill. App. 75",
    "notes": "Cook County's answer valued each homicide defence taken over by the public defender at $250 (55 cases, about $13,750, in 1930-31). A further maximum of $250 applied to a death-sentence writ of error."
  },
  {
    "id": "PR-SEC-NEW-11",
    "equipmentId": "EQ-SEC-0070",
    "itemAsListed": "Public defender of Cook County (Benjamin C. Bachrach), salary",
    "amount": 7500,
    "currency": "USD",
    "unit": "per year",
    "priceType": "wage",
    "date": "1930",
    "place": "Cook County, Illinois",
    "seller": null,
    "observationType": "documented",
    "confidence": "strongly-inferred",
    "sourceId": "SRC-SEC-NEW-3",
    "locator": "ABA Journal, October 1953",
    "notes": "Read as the salary set at the 1930 appointment; reported 23 years later. Not a 1927 figure: the office did not exist then."
  },
  {
    "id": "PR-SEC-NEW-12",
    "equipmentId": "EQ-SEC-0070",
    "itemAsListed": "Assistant public defenders, five: three at $3,600, one at $3,000, one at $2,400",
    "amount": 2400,
    "amountHigh": 3600,
    "currency": "USD",
    "unit": "per year",
    "priceType": "wage",
    "date": "1930",
    "place": "Cook County, Illinois",
    "seller": null,
    "observationType": "documented",
    "confidence": "strongly-inferred",
    "sourceId": "SRC-SEC-NEW-3",
    "locator": "ABA Journal, October 1953",
    "notes": "As PR-SEC-NEW-11. Salaried criminal lawyers' pay in 1930, useful as a scale for a young lawyer."
  }
]
```

## 3. security-and-investigation.json: new relationships (3)

```json
[
  {
    "id": "REL-SEC-NEW-1",
    "from": "EQ-SEC-0063",
    "to": null,
    "toText": "Corporate surety company bail bond, written at a premium (about 2 per cent)",
    "type": "alternative-to",
    "basis": "documented",
    "confidence": "directly-documented",
    "sourceIds": ["SRC-SEC-NEW-9", "SRC-SEC-NEW-10", "SRC-SEC-NEW-11"],
    "note": "EQT-080: surety companies wrote bail at a manual rate of about 2 per cent; professional bondsmen and companies' agents charged more. Only a few companies wrote bail in Illinois in 1931."
  },
  {
    "id": "REL-SEC-NEW-2",
    "from": "EQ-SEC-0070",
    "to": null,
    "toText": "Office of the Public Defender of Cook County (from 1 October 1930; statutory from 6 July 1933). Not available in 1927.",
    "type": "alternative-to",
    "basis": "documented",
    "confidence": "independently-corroborated",
    "sourceIds": ["SRC-SEC-NEW-1", "SRC-SEC-NEW-2", "SRC-SEC-NEW-3"],
    "note": "EQT-080: recorded so the date is attached to the attorney record. In 1927 an indigent felony defendant had court-appointed counsel, and in the Municipal Court usually a 'regular' (SRC-SEC-001)."
  },
  {
    "id": "REL-SEC-NEW-3",
    "from": "EQ-SEC-0070",
    "to": null,
    "toText": "Legal Aid Bureau of the United Charities of Chicago (civil matters for the poor)",
    "type": "alternative-to",
    "basis": "inferred",
    "confidence": "strongly-inferred",
    "sourceIds": ["SRC-SEC-NEW-4", "SRC-SEC-044"],
    "note": "EQT-080: part of the United Charities before 1921; offices run by charity societies 'charge no fees' (1926). That the Chicago bureau itself charged nothing in 1927 is inferred, not stated."
  }
]
```

## 4. medical-and-scientific.json: new sources (2)

```json
[
  {
    "id": "SRC-MED-NEW-1",
    "authorOrInstitution": "Supreme Court of Illinois (via Caselaw Access Project)",
    "title": "Burns v. Industrial Commission, 356 Ill. 602 (1934)",
    "publicationDate": "1934-06-15",
    "sourceType": "primary-government",
    "accessLevel": "full-text-read",
    "accessed": "2026-12-06",
    "url": "https://static.case.law/ill/356/cases/0602-01.json",
    "summary": "Workmen's compensation death claim, Peoria. The attending physician, Dr J. P. Jennings, saw the patient daily from July 1930 and two or three times a day from 18 July until his death on 9 August 1930; he testified 'that the usual charges were three dollars for a day call and five dollars for a night call, and that he estimated his bill ought to be about $225'. The award included $225 for medical and hospital services.",
    "reliability": "Sworn testimony recited by the Supreme Court.",
    "limitations": "Peoria, not Chicago; 1930. One physician's statement of 'usual' charges.",
    "locator": "CAP case id 5805367",
    "geography": "Peoria, Illinois"
  },
  {
    "id": "SRC-MED-NEW-2",
    "authorOrInstitution": "Illinois State Medical Society (Illinois Medical Journal)",
    "title": "Illinois Medical Journal 51, no. 4 (April 1927): discussion citing the Central Illinois Radiological Society fee bill",
    "publicationDate": "1927-04",
    "sourceType": "primary-trade-journal",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/sim_illinois-medical-journal_1927-04_51_4",
    "summary": "A downstate radiologist: the Central Illinois Radiological Society 'has adopted a fee schedule that applies to all x-ray laboratories outside of Chicago', probably 'not strictly enforced'. 'In the fee bill of the Central Illinois Radiological Society, $5.00 is the charge for x-ray of the foot, ankle, wrist or hand ... For a gastro-intestinal examination the charge is listed at $25.00.' 'The present cost of Coolidge tubes runs from $125.00 to $260.00 a piece with no guarantees.'",
    "reliability": "Statement by a practising radiologist in the state society's journal, 1927.",
    "limitations": "OCR text; expressly excludes Chicago. The speaker's name was not recorded.",
    "locator": "April 1927 issue, discussion on costs of diagnosis",
    "geography": "Illinois outside Chicago"
  }
]
```

## 5. medical-and-scientific.json: new price observations (5)

```json
[
  {
    "id": "PR-MED-NEW-1",
    "equipmentId": "EQ-MED-0079",
    "itemAsListed": "Physician's day call ('usual charges')",
    "amount": 3,
    "currency": "USD",
    "unit": "per call",
    "priceType": "fee",
    "date": "1930-08",
    "place": "Peoria, Illinois",
    "seller": "General practitioner",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-MED-NEW-1",
    "locator": "356 Ill. 602",
    "notes": "Downstate Illinois comparator. Matches the $3 house call of the existing comparators."
  },
  {
    "id": "PR-MED-NEW-2",
    "equipmentId": "EQ-MED-0079",
    "itemAsListed": "Physician's night call ('usual charges')",
    "amount": 5,
    "currency": "USD",
    "unit": "per call",
    "priceType": "fee",
    "date": "1930-08",
    "place": "Peoria, Illinois",
    "seller": "General practitioner",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-MED-NEW-1",
    "locator": "356 Ill. 602",
    "notes": "Downstate Illinois comparator. A terminal illness of about five weeks with daily, then two or three daily, calls came to about $225."
  },
  {
    "id": "PR-MED-NEW-3",
    "equipmentId": "EQ-MED-0011",
    "itemAsListed": "X-ray of the foot, ankle, wrist or hand (Central Illinois Radiological Society fee bill)",
    "amount": 5,
    "currency": "USD",
    "unit": "per examination",
    "priceType": "fee",
    "date": "1927-04",
    "place": "Illinois outside Chicago",
    "seller": "X-ray laboratories",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-MED-NEW-2",
    "locator": "Illinois Medical Journal, April 1927",
    "notes": "Society fee bill, said not to be strictly enforced; expressly not Chicago."
  },
  {
    "id": "PR-MED-NEW-4",
    "equipmentId": "EQ-MED-0011",
    "itemAsListed": "Gastro-intestinal x-ray examination (Central Illinois Radiological Society fee bill)",
    "amount": 25,
    "currency": "USD",
    "unit": "per examination",
    "priceType": "fee",
    "date": "1927-04",
    "place": "Illinois outside Chicago",
    "seller": "X-ray laboratories",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-MED-NEW-2",
    "locator": "Illinois Medical Journal, April 1927",
    "notes": "As PR-MED-NEW-3."
  },
  {
    "id": "PR-MED-NEW-5",
    "equipmentId": "EQ-MED-0011",
    "itemAsListed": "Coolidge x-ray tubes",
    "amount": 125,
    "amountHigh": 260,
    "currency": "USD",
    "unit": "each, no guarantee",
    "priceType": "consumable",
    "date": "1927-04",
    "place": "Illinois",
    "seller": null,
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-MED-NEW-2",
    "locator": "Illinois Medical Journal, April 1927",
    "notes": "Tubes wore out and were replaced; the radiologist gives this as a reason for high x-ray fees."
  }
]
```

## 6. Edits to existing records

### EQ-SEC-0036 Private detective agency credentials and municipal licence

| Field | Old value | New value | Reason |
|---|---|---|---|
| legalConsiderations | "No state licence in 1927. Municipal licensing power existed from 1919; the 1915 ordinance was void. Wearing a police-like star was an offence (EQ-SEC-0035)." | "No state licence in 1927. The state act 'to provide for licensing and regulating detectives and detective agencies' was approved 26 June 1933 (L. 1933, p. 469), administered by the Department of Registration and Education, and amended in 1937 (L. 1937, p. 491). Before it, Chicago watch-service men took appointments as special policemen from the police department; after it the department stopped making them. Municipal licensing power existed from 1919; the 1915 ordinance was void. Wearing a police-like star was an offence (EQ-SEC-0035)." | The state act dates from 1933, not 1937 (SRC-SEC-NEW-7, -6). IDFPR's "began regulating ... in 1937" (SRC-SEC-006) matches the amendment, not the first act. Either way there was no state licence in 1927. |
| misconceptions | ["A 1920s private eye did not hold a 'state PI licence' in Illinois; that began in 1937."] | ["A 1920s private eye did not hold a 'state PI licence' in Illinois; the state act dates from 1933 (amended 1937)."] | As above. |
| citations | (existing 9 entries) | append {"sourceId": "SRC-SEC-NEW-7", "locator": "entry 'Detectives'", "supports": "State detective licensing act approved 26 June 1933, amended 1937."} and {"sourceId": "SRC-SEC-NEW-6", "locator": "377 Ill. 493", "supports": "Pre-act special-policeman appointments; certificate of registration required after the act."} | New evidence. |

### EQ-SEC-0063 Bail bond and the professional bondsman

| Field | Old value | New value | Reason |
|---|---|---|---|
| legalConsiderations | "State criminal procedure; forfeiture judgments were collectable from sureties." | "State criminal procedure; forfeiture judgments were collectable from sureties, though in 1919 only $20,000 of over $1,400,000 forfeited in Chicago was collected. No statute licensed bondsmen or capped their charges in 1927. The act regulating the business of giving bail was approved 29 June 1931 (L. 1931, p. 437): a $5,000 deposit, a collateral affidavit with each bond, a $25 licence, and a maximum of 10 per cent of the first $100 and 5 per cent of each further $100; anyone giving bail for a fee in more than two unrelated cases a month was in the business." | SRC-SEC-NEW-7, -9, -10, -12. |
| anachronismWarnings | null | ["Do not show a state bondsman's licence or a statutory bail rate in 1927 Illinois; both date from the 1931 act."] | As above. |
| unresolvedQuestions | ["Fees charged by professional bondsmen in Chicago in 1927; form of the bond document."] | ["Bondsmen's charges in Chicago in 1927 itself; the nearest Chicago figures are $75 on $1,500 bail (5 per cent) in 1915 and $225 in 1916 (UQ-241). Beeley, The Bail System in Chicago (1927), not read, is the best lead.", "Form of the bond document."] | Partly answered. |
| citations | (existing 2 entries) | append {"sourceId": "SRC-SEC-NEW-8", "locator": "212 Ill. App. 199", "supports": "Chicago bondsmen's charges of $75 and $225, 1915-16."}, {"sourceId": "SRC-SEC-NEW-9", "locator": "pp. 592-595", "supports": "Surety premium 2 per cent; 5 per cent charges common (New York); Chicago forfeitures 1919."}, {"sourceId": "SRC-SEC-NEW-10", "locator": "9 July 1931", "supports": "Terms of the 1931 Illinois act."}, {"sourceId": "SRC-SEC-NEW-7", "locator": "entry 'Bail Bonds'", "supports": "Act approved 29 June 1931."}, {"sourceId": "SRC-SEC-NEW-12", "locator": "351 Ill. 79; 285 Ill. App. 57", "supports": "Operation of the 1931 act."} | New evidence. |

### EQ-SEC-0069 Private detective agency services

| Field | Old value | New value | Reason |
|---|---|---|---|
| legalConsiderations | "Agencies needed the city licence from 1920 (EQ-SEC-0036). A store detective with a special patrolman's appointment had, technically, a policeman's powers at his fixed place, but was not a regular police officer (SRC-SEC-039)." | (old value) + " From 1929 an Illinois act allowed counties to hire detectives only on a time basis, never on a fee contingent on success (cited in SRC-SEC-NEW-5)." | SRC-SEC-NEW-5. |
| unresolvedQuestions | ["Rates charged by Chicago agencies to private clients in 1927 (divorce evidence, shadowing, retainers) (UQ-257).", "Pay of agency operatives in Chicago (UQ-205)."] | ["Rates charged by Chicago agencies to private clients in 1927 (divorce evidence, shadowing, retainers) (UQ-257); an Illinois county paid $10 per investigator-day plus expenses in 1930-32.", "Pay of agency operatives in Chicago (UQ-205)."] | Comparator added; question still open. |
| citations | (existing 4 entries) | append {"sourceId": "SRC-SEC-NEW-5", "locator": "286 Ill. App. 345", "supports": "$10 per investigator per day plus expenses, Illinois county client, 1930-32; 1929 time-basis rule."} | New evidence. |

### EQ-SEC-0070 Attorney's services

| Field | Old value | New value | Reason |
|---|---|---|---|
| legalConsiderations | "In divorce and separate maintenance the court could order the husband to pay the wife's solicitor's fees." | (old value) + " There was no public defender in 1927. The Cook County office began on 1 October 1930 under a county board appropriation, which the Appellate Court held unauthorised; the General Assembly provided for the office by the Act of 6 July 1933. Indigent capital defendants were given appointed counsel paid by the county (by 1933, up to $15 a day for five days' preparation and $25 a trial day, $250 in all)." | SRC-SEC-NEW-1, -2, -3. |
| anachronismWarnings | null | ["No Cook County Public Defender before 1 October 1930."] | As above. |
| unresolvedQuestions | ["Any 1927 bar fee schedule for Cook County (UQ-256).", "Date the Cook County Public Defender's office began (UQ-254).", "Chicago legal aid fees in the 1920s (UQ-258).", "Professional bondsmen's fees (UQ-241)."] | ["Any 1927 bar fee schedule for Cook County (UQ-256).", "Chicago legal aid fees in the 1920s; offices run by charity societies generally charged none by 1925, Chicago's own practice not stated (UQ-258).", "Professional bondsmen's fees in 1927 (UQ-241).", "Year the capital-case assigned-counsel fee limits were enacted (new question)."] | UQ-254 answered; UQ-258 partly. |
| citations | (existing 6 entries) | append {"sourceId": "SRC-SEC-NEW-1", "locator": "273 Ill. App. 75", "supports": "Public defender division funded from 1930-31; held unauthorised; 1933 act; assigned-counsel fees."}, {"sourceId": "SRC-SEC-NEW-2", "locator": "August 1939", "supports": "Office began operating 1 October 1930."}, {"sourceId": "SRC-SEC-NEW-3", "locator": "October 1953", "supports": "First public defender and staff salaries."}, {"sourceId": "SRC-SEC-NEW-4", "locator": "pp. 50, 59, 65, 78-81", "supports": "Legal aid fee practice by about 1925; Chicago bureau within the United Charities."} | New evidence. |

### EQ-MED-0079 Physician's office call and house call

| Field | Old value | New value | Reason |
|---|---|---|---|
| unresolvedQuestions | ["Chicago Medical Society or branch society fee bill in force in 1927 (UQ-255).", "Lodge and company practice terms in Chicago (UQ-261)."] | ["Chicago Medical Society or branch society fee bill in force in 1927 (UQ-255); the nearest Illinois figures are downstate (Peoria 1930: $3 day call, $5 night call).", "Lodge and company practice terms in Chicago (UQ-261)."] | Comparator added; still open. |
| citations | (existing 6 entries) | append {"sourceId": "SRC-MED-NEW-1", "locator": "356 Ill. 602", "supports": "Usual charges of $3 for a day call and $5 for a night call, Peoria, 1930."} | New evidence. |

### EQ-MED-0011 Diagnostic X-ray apparatus

| Field | Old value | New value | Reason |
|---|---|---|---|
| citations | (existing entries) | append {"sourceId": "SRC-MED-NEW-2", "locator": "April 1927", "supports": "Downstate x-ray fee bill ($5 extremity, $25 gastro-intestinal) and Coolidge tube prices ($125-260)."} | New evidence. |

## Validation

`/tmp/claude-0/s/441526763285/scratchpad/EQT-080/validate.py` reads every JSON block in this file, replaces provisional IDs with real-format IDs (SRC-SEC-901 and so on), checks each object against the matching `$defs` entry of `registry/equipment.schema.json` with `jsonschema`, checks that each `equipmentId`, `from` and `sourceIds` entry resolves to an existing or proposed ID, and then appends the objects to temporary copies of the two records files and runs `aevor-equipment validate --root` on the copy. Result recorded on 2026-12-06: see the line below.

Result (2026-12-06): 34 objects (12 + 12 + 3 + 2 + 5); no schema errors and no unresolved references; with the edits to EQ-SEC-0036, -0063, -0069, -0070, EQ-MED-0011 and -0079 applied, `aevor-equipment validate` reported "15 workstream files, 0 errors, 39 warnings", the same 39 warnings as the unmodified registry, so none is new.
