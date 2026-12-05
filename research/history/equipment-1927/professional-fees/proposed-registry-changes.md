# Proposed registry changes from professional fees (EQT-069)

> **Applied (EQT-070, 2026-12-05).** Checked and applied with corrections; the text below is EQT-069's proposal as written. Final IDs: SRC-SEC-038 to -047, EQ-SEC-0069 and -0070, PR-SEC-0037 to -0051, REL-SEC-0070 to -0074; SRC-MED-043 to -051, EQ-MED-0079 to -0081, PR-MED-0056 to -0066, REL-MED-0068 to -0073. Corrections include dates (PR-SEC-NEW-1, -13, -14, -15; PR-MED-NEW-6, -7, -8), the felony fee's place (Cook County), special-nurse rates, the Fall River source, and claims not found in the sources (Presbyterian 1928 cost, Fifield '2nd ed.'). Not registered: SRC-SEC-NEW-2, -8, -9; SRC-MED-NEW-8, -11. See [../reviews/EQT-070-integration.md](../reviews/EQT-070-integration.md).

These are proposals only. This workstream did not edit `registry/records/*.json` or any shared register. An integration agent should review them and assign final IDs.

**Provisional IDs.** Provisional IDs (`SRC-SEC-NEW-n`, `SRC-MED-NEW-n`, `EQ-SEC-NEW-n`, `EQ-MED-NEW-n`, `PR-SEC-NEW-n`, `PR-MED-NEW-n`) replace real ones. The next free IDs on 2026-12-05 are:

- security-and-investigation: SRC-SEC-038, EQ-SEC-0069, PR-SEC-0037;
- medical-and-scientific: SRC-MED-043, EQ-MED-0079, PR-MED-0056.

All JSON below was validated against `registry/equipment.schema.json`, with real-format IDs put in temporarily for the check.

**Service records.** The service records use `recordKind: "type"`, `registryClass: "historical"` and new subcategory values (`professional-services`, `hospital-care`). If the registry prefers services in an existing subcategory, `credentials` (SEC) and `hospital-equipment` (MED) are the nearest fits.

## 1. Changes to existing records (other workstreams)

| Record | Field | Current value | Proposed value | Source and locator | Reason |
|---|---|---|---|---|---|
| EQ-SEC-0036 | citations (add) | Licensing sources only | Add SRC-SEC-NEW-3, locator "263 Ill. App. 88", supports "Store detective employed and paid by McGuire & White agency held a special patrolman's appointment made at the agency's request (1920 arrest)." | SRC-SEC-NEW-3 | Shows how agency operatives in Chicago could carry police powers without being city police. |
| EQ-SEC-0063 | unresolvedQuestions | "Fees charged by professional bondsmen in Chicago in 1927; form of the bond document." | Keep. Add to the description: "A bail bond branch of the Municipal Court was established on 1 April 1927 (SRC-SEC-001, pp. 407-409)." | SRC-SEC-001, pp. 407-409 | UQ-241 is still open; the branch date is new context. |
| EQ-MED-0025 | priceObservations (add) | Chauffeur wage only | Add PR-MED-NEW-9 (police surgeons $2,100, chief surgeon $3,900, 1927). | SRC-ECO-007, Police Ambulance Division | Staff wages for the police ambulance service. |
| EQ-OCC-0010 (nurse) | citations (add) | as is | Add SRC-MED-NEW-4, locator "leaves n1571-n1575", supports "Chicago hospitals generally charged $7 for a 12-hour special-nurse duty and $8 for 24 hours (1931)." | SRC-MED-NEW-4 | Partly answers UQ-176. |
| UQ-175 (professional incomes) | note | Lawyers open | Add: "Lawyers' fees, though not incomes, are now documented for Cook County (ISBA schedule of 1920; court awards 1924-28): see professional-fees/README.md." | SRC-SEC-NEW-1, -12 | Partial answer. |
| UQ-176 (private-duty nurses' fees) | status | open | Partly answered: $7 per 12-hour duty, $8 per 24 hours, Chicago 1931. | SRC-MED-NEW-4 | Rate is from 1931, not 1927. |
| UQ-205 (operatives' pay) | status | open | Partly answered by comparators only: Akron spy $110 a month (1920); Chicago store contract billed about $5 per man-day (operative's share unknown). | SRC-SEC-NEW-7, -3 | No Chicago operative wage found. |
| UQ-104 (ambulance fees) | note | open | Add: "Augustana Hospital ambulance $10 (Chicago, 1931)." | SRC-MED-NEW-4 | Single hospital, later date. |
| historical-economics.md §2.11.6 | text | "Still no agency figure" | "Agency figure (Chicago): McGuire & White billed the Boston Store $10 a day for two store detectives under a contract of 1907 continued to 1923; comparators 1912-24 give $6-10 per operative-day plus expenses." | SRC-SEC-NEW-3, -4, -6 | Fills the stated gap. |

## 2. New sources

### 2.1 Investigators and lawyers (security-and-investigation)

```json
[
  {
    "id": "SRC-SEC-NEW-1",
    "authorOrInstitution": "Illinois State Bar Association",
    "title": "Proceedings of the Forty-Fourth Annual Meeting of the Illinois State Bar Association, Chicago, May 27-28, 1920: report of the committee on fee schedule (Schedule of Fees as Guide to New Members of the Bar, with Schedule for Cook County)",
    "publicationDate": "1920",
    "sourceType": "primary-periodical",
    "accessLevel": "pages-read",
    "accessed": "2026-12-05",
    "url": "https://archive.org/details/annualreportill00assogoog",
    "summary": "A recommended minimum fee schedule, one-third above the 1916 schedule. The Cook County schedule (pp. 86-90) is described as the average charge in Cook County for a lawyer of at least five years' experience: legal advice $7.50; simple will $15; deed, mortgage $7.50; lease $10; abstract examination $25 minimum; incorporation $75; probate of will $50 (contested $75); simple estate $145 with will, $135 without; divorce default $100, contested $135 plus per diem; misdemeanour defence $50 plus per diem; habeas corpus $135; Municipal Court retainers $25-35 and per diem $25-75; Circuit or Superior Court retainer and per diem $75; collections 15/8/4 per cent. The state schedule for counties over 100,000 (p. 82) sets felony defence at $135 plus per diem.",
    "reliability": "Official bar-association recommendation; gives recommended minimums, not fees actually charged.",
    "limitations": "1920, seven years before the target year; a guide for new members, not a survey. OCR has digit errors, so the Cook pages were checked against page images (leaves n94, n99-n102). The Cook schedule's felony line appears displaced.",
    "locator": "pp. 82, 86-90 (archive.org leaves n94, n98-n102)",
    "geography": "Illinois; Cook County"
  },
  {
    "id": "SRC-SEC-NEW-2",
    "authorOrInstitution": "Illinois State Bar Association",
    "title": "Proceedings of the Illinois State Bar Association, annual meeting of May 31-June 2, 1916: proposed fee schedule for Cook County",
    "publicationDate": "1916",
    "sourceType": "primary-periodical",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-05",
    "url": "https://archive.org/details/annualreportill00unkngoog",
    "summary": "Proposed Cook County fee schedule prepared with a Chicago Bar Association sub-committee; divorce default $75, contested $100 plus per diem.",
    "reliability": "Official bar-association proposal.",
    "limitations": "1916; proposal only; OCR excerpt.",
    "geography": "Cook County, Illinois"
  },
  {
    "id": "SRC-SEC-NEW-3",
    "authorOrInstitution": "Appellate Court of Illinois, First District (via Caselaw Access Project)",
    "title": "Komorowski v. Boston Store, 263 Ill. App. 88 (1931)",
    "publicationDate": "1931-10-19",
    "sourceType": "primary-government",
    "accessLevel": "full-text-read",
    "accessed": "2026-12-05",
    "url": "https://static.case.law/ill-app/263.zip",
    "summary": "Quotes the Boston Store's written contract with the McGuire & White Detective Agency, dated 3 September 1907, for two store detectives from 8 a.m. to 6 p.m. each working day at $10 a day; evidence that it was continued orally until 1923. The detective was paid wages by the agency and held a special patrolman's appointment made at the agency's request. Arrest of 23 September 1920.",
    "reliability": "Appellate opinion quoting a contract in evidence.",
    "limitations": "Contract dates from 1907; continuation to 1923 rests on testimony. One store's long-term contract, not a schedule of agency rates. Earlier opinions: 243 Ill. App. 251 (1927); 341 Ill. 126 (1930).",
    "locator": "CAP case id 3259508",
    "geography": "Chicago"
  },
  {
    "id": "SRC-SEC-NEW-4",
    "authorOrInstitution": "American Bankers Association",
    "title": "ABA Banking Journal, vol. 15 no. 3 (September 1922), Protective Department report",
    "publicationDate": "1922-09",
    "sourceType": "primary-trade-journal",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-05",
    "url": "https://archive.org/details/sim_american-bankers-association-aba-banking-journal_1922-09_15_3",
    "summary": "Cases outside the association's protective rules were investigated by the William J. Burns International Detective Agency 'at actual cost to the Association, viz.: $8 per day and expenses for each investigator.'",
    "reliability": "Trade association's own report of its contract terms.",
    "limitations": "National contract rate for a large client, at cost; not a retail rate. OCR only; page approximate.",
    "locator": "about p. 132",
    "geography": "United States"
  },
  {
    "id": "SRC-SEC-NEW-5",
    "authorOrInstitution": "Daily Worker (Chicago)",
    "title": "Daily Worker, 23 October 1924",
    "publicationDate": "1924-10-23",
    "sourceType": "primary-newspaper",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-05",
    "url": "https://archive.org/details/per_daily-worker_1924-10-23_2_184",
    "summary": "Prints a purported letter on Thiel Detective Service Co. stationery signed T. J. Cooney, stating 'The rate per day would be ten dollars and expenses' per operative; also alleges a government informant sold information to Thiel at $26 a day.",
    "reliability": "Communist Party paper exposing labour spying; partisan; the letter's authenticity was not tested.",
    "limitations": "Partisan; OCR only; the letter's place of origin was not established.",
    "geography": "Chicago (publication)"
  },
  {
    "id": "SRC-SEC-NEW-6",
    "authorOrInstitution": "Arthur Train",
    "title": "Courts and Criminals (New York: Scribner; copyright 1912, 1922 printing)",
    "publicationDate": "1922",
    "sourceType": "secondary-popular",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-05",
    "url": "https://archive.org/details/courtsandcrimin00traigoog",
    "summary": "A private person could hire a man 'for about $5 a day and expenses'; 'The agencies usually charge from $6 to $8 (and up), and prefer two men to one.' Spy work is probably seventy-five per cent of detective employment; department-store watchers and streetcar spotters.",
    "reliability": "Written by a former New York assistant district attorney; informed but anecdotal.",
    "limitations": "New York; written about 1912.",
    "locator": "pp. 99-100",
    "geography": "New York"
  },
  {
    "id": "SRC-SEC-NEW-7",
    "authorOrInstitution": "Commission of Inquiry, Interchurch World Movement",
    "title": "Public Opinion and the Steel Strike (New York: Harcourt, Brace, 1921)",
    "publicationDate": "1921",
    "sourceType": "secondary-scholarly",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-05",
    "url": "https://archive.org/details/publicopinionste00inte",
    "summary": "Labour-spy agencies: one had a $125,000 annual retainer from a clothing manufacturer; one paid $258,000 income tax for 1918; agencies named include Sherman Service, Corporations Auxiliary, Thiel, Burns and Pinkerton. A confessed Akron spy (1920) was paid $110 a month plus $10-15 expenses; 'Wages are on a $3.00 a day basis'.",
    "reliability": "Investigative report by a church body sympathetic to strikers; documents reproduced.",
    "limitations": "Not Chicago; partisan context; OCR excerpt.",
    "locator": "pp. 3-4, 55-56",
    "geography": "United States (Akron, Pittsburgh district)"
  },
  {
    "id": "SRC-SEC-NEW-8",
    "authorOrInstitution": "Leo Huberman",
    "title": "The Labor Spy Racket (New York: Modern Age Books, 1937)",
    "publicationDate": "1937",
    "sourceType": "secondary-popular",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-05",
    "url": "https://archive.org/details/laborspyracket00huberich",
    "summary": "From La Follette committee evidence: Corporations Auxiliary paid an inside spy $40 a month and billed Chrysler $9.00 a day for him (1934-35); Chrysler paid the agency $72,611.89 in 1935.",
    "reliability": "Popular summary of Senate committee evidence.",
    "limitations": "Later comparator (1930s); Detroit; OCR excerpt.",
    "locator": "about p. 5",
    "geography": "Detroit"
  },
  {
    "id": "SRC-SEC-NEW-9",
    "authorOrInstitution": "J. P. Shalloo",
    "title": "Private Police: With Special Reference to Pennsylvania (Philadelphia: American Academy of Political and Social Science, 1933)",
    "publicationDate": "1933",
    "sourceType": "secondary-scholarly",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-05",
    "url": "https://archive.org/details/IA41547322_0003",
    "summary": "Author's estimate of 'five dollars per day for each operative'; railroad patrolmen about $150 a month, watchmen $90; coal and iron police $150-200 a month plus expenses in the 1920s.",
    "reliability": "Scholarly monograph.",
    "limitations": "Pennsylvania; the $5 figure is an estimate, not a documented rate. Another archive.org copy (privatepolicelwi0000jere) is lending-only.",
    "geography": "Pennsylvania"
  },
  {
    "id": "SRC-SEC-NEW-10",
    "authorOrInstitution": "Reginald Heber Smith (Carnegie Foundation for the Advancement of Teaching)",
    "title": "Justice and the Poor (Bulletin 13, 1919)",
    "publicationDate": "1919",
    "sourceType": "secondary-scholarly",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-05",
    "url": "https://archive.org/details/justiceandpoora00smitgoog",
    "summary": "Minimum cost of an ordinary case in the Chicago Municipal Court $3.50; a jury trial there costs the public at least $75 a day; Chicago Legal Aid Society commissions $716.25 on $18,628.99 collected in 1915; its Women's Committee advocated abolishing fees.",
    "reliability": "Standard national survey of legal aid.",
    "limitations": "1919; Chicago figures from 1915-1917; OCR excerpt; page numbers approximate.",
    "locator": "p. 25 (leaf n47); pp. about 165-168 (leaf n189)",
    "geography": "Chicago and United States"
  },
  {
    "id": "SRC-SEC-NEW-11",
    "authorOrInstitution": "Supreme Court of Illinois (via Caselaw Access Project)",
    "title": "People ex rel. Chicago Bar Ass'n v. Olson, 322 Ill. 210 (1926)",
    "publicationDate": "1926-06-16",
    "sourceType": "primary-government",
    "accessLevel": "full-text-read",
    "accessed": "2026-12-05",
    "url": "https://static.case.law/ill/322.zip",
    "summary": "Disbarment case with Chicago fee details from 1923-24: a client seeking support paid $5 and then $5; an agreed divorce under which the husband would pay '$100 attorney's fee, $25 court costs and $100 at the time of the decree'; a contingent fee of one-half the amount recovered in two small suits.",
    "reliability": "Findings of fact in a Supreme Court disciplinary opinion.",
    "limitations": "Facts about a lawyer found guilty of misconduct; not typical practice.",
    "locator": "CAP case id 5173142",
    "geography": "Chicago"
  },
  {
    "id": "SRC-SEC-NEW-12",
    "authorOrInstitution": "Appellate Court of Illinois and Supreme Court of Illinois (via Caselaw Access Project)",
    "title": "Cook County divorce opinions awarding solicitor's fees, 1924-1929: Kelley v. Kelley, 233 Ill. App. 203 (1924); McCormick v. McCormick, 243 Ill. App. 55 (1926); Knaack v. Knaack, 245 Ill. App. 1 (1927); Walz v. Walz, 325 Ill. 553 (1927); Egan v. Egan, 244 Ill. App. 497 (1927); Scheuer v. Scheuer, 247 Ill. App. 463 (1928); Crysler v. Crysler, 330 Ill. 74 (1928); Smith v. Smith, 334 Ill. 370 (1929)",
    "publicationDate": "1929",
    "sourceType": "primary-government",
    "accessLevel": "full-text-read",
    "accessed": "2026-12-05",
    "url": "https://static.case.law/",
    "summary": "Solicitor's fees awarded to wives in Cook County divorce and separate-maintenance cases: $75 (Kelley), $50 pendente lite (Scheuer, order of October 1926), $100 and $200 (Knaack), $200 (McCormick, Walz), $700 (Crysler), $1,500 (Smith, 1922 decree), $2,500 temporary (Egan).",
    "reliability": "Court orders recited in appellate opinions.",
    "limitations": "Appealed cases skew towards contested and better-off parties; compiled from several opinions.",
    "locator": "CAP volumes ill-app 233, 243, 244, 245, 247; ill 325, 330, 334",
    "geography": "Cook County",
    "publicationDateNote": "Compiled from opinions dated 1924-1929; date given is the latest."
  },
  {
    "id": "SRC-SEC-NEW-13",
    "authorOrInstitution": "Appellate Court of Illinois and Supreme Court of Illinois (via Caselaw Access Project)",
    "title": "People v. Greenberg, 222 Ill. App. 243 (1921); People v. Johnson, 222 Ill. App. 248 (1921); People v. Kyle, 341 Ill. 31 (1930)",
    "publicationDate": "1930",
    "sourceType": "primary-government",
    "accessLevel": "full-text-read",
    "accessed": "2026-12-05",
    "url": "https://static.case.law/ill-app/222.zip",
    "summary": "Municipal Court of Chicago petty-larceny records: costs taxed at $6.50; fines and costs worked off at $1.50 a day.",
    "reliability": "Court records recited in opinions.",
    "limitations": "Few cases; costs vary by case.",
    "geography": "Chicago",
    "publicationDateNote": "Opinions of 1921 and 1930; date given is the latest."
  }
]
```

### 2.2 Doctors and hospitals (medical-and-scientific)

```json
[
  {
    "id": "SRC-MED-NEW-1",
    "authorOrInstitution": "Central Free Dispensary of Rush Medical College",
    "title": "Report of the Central Free Dispensary of Rush Medical College for the year 1929",
    "publicationDate": "1930",
    "sourceType": "secondary-institutional",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-05",
    "url": "https://archive.org/details/centralfreedispe45rush",
    "summary": "Fees 50 cents adults, 35 cents children, 15 cents infants, free to those unable to pay; 107,187 visits in 1927, 15.8 per cent free; part-pay bed patients at Presbyterian Hospital paid from the 'ward rate of $4.00 a day to cover all expenses' down to 50 cents.",
    "reliability": "Institution's own annual report.",
    "limitations": "Report for 1929; OCR excerpt; the year of the ward rate is that of the report.",
    "geography": "Chicago"
  },
  {
    "id": "SRC-MED-NEW-2",
    "authorOrInstitution": "Central Free Dispensary of Rush Medical College",
    "title": "Report of the Central Free Dispensary for 1925-1926",
    "publicationDate": "1927",
    "sourceType": "secondary-institutional",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-05",
    "url": "https://archive.org/details/centralfreedisp192526rush",
    "summary": "107,158 visits in 1926; $79,618.32 received from patients' fees.",
    "reliability": "Institution's own report.",
    "limitations": "Average per visit is derived and may include medicines; OCR excerpt.",
    "geography": "Chicago"
  },
  {
    "id": "SRC-MED-NEW-3",
    "authorOrInstitution": "Presbyterian Hospital of the City of Chicago",
    "title": "Annual Report of the Presbyterian Hospital of the City of Chicago for 1927",
    "publicationDate": "1928",
    "sourceType": "secondary-institutional",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-05",
    "url": "https://archive.org/details/annualreportofpr45pres",
    "summary": "11,402 patients admitted, 35 per cent private rooms and 65 per cent wards; 33 per cent full pay, 52 per cent part pay, 15 per cent free; 125,260 patient-days; average daily cost per patient $7.93 (1928 $7.82); $7,500 endows a bed in perpetuity, $300 a year names a ward bed.",
    "reliability": "Institution's own report.",
    "limitations": "Cost to the hospital, not charge to patient; OCR excerpt.",
    "geography": "Chicago"
  },
  {
    "id": "SRC-MED-NEW-4",
    "authorOrInstitution": "T. W. Fifield (ed.)",
    "title": "American Physicians and Surgeons, 2nd ed. (Minneapolis: Midwest Company, 1931), hospital directory, Illinois",
    "publicationDate": "1931",
    "sourceType": "primary-directory",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-05",
    "url": "https://archive.org/details/americanphysicia00fifi",
    "summary": "Chicago hospital daily rates: Billings ward $5, private $8-14; Alexian Brothers ward $2-3, private $5-8; American ward $3, private from $6; Augustana ward $3, private $6-9, ambulance $10; Chicago Lying-in maternity ward $4, private $7-14; Mount Sinai ward $3.50-4; Presbyterian ward $4-5.50, private $6-15; Wesley Memorial ward $4, private $6-20; Mother Cabrini ward $20-23 a week; Fresh Air Hospital $22 a week; special nurses generally $7 per 12-hour duty, $8 per 24 hours. Some entries state exclusion of Black patients.",
    "reliability": "Directory compiled from hospital returns.",
    "limitations": "1930-31, a few years after 1927; OCR excerpt; rates as reported by hospitals.",
    "locator": "leaves n1571-n1575 (printed pp. about 1565-1569)",
    "geography": "Chicago"
  },
  {
    "id": "SRC-MED-NEW-5",
    "authorOrInstitution": "National Industrial Conference Board",
    "title": "The Cost of Living among Wage-Earners: Cincinnati, Ohio, May 1920 (Special Report 10)",
    "publicationDate": "1920",
    "sourceType": "secondary-institutional",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-05",
    "url": "https://archive.org/details/cu31924032474672",
    "summary": "'Many physicians in private practice charge $2 for office consultations and $3 for a house visit'; company doctors usually $2 for home visits to employees.",
    "reliability": "Same research body that supplies the registry's reference wage.",
    "limitations": "Cincinnati; 1920; OCR excerpt; no hOCR page index.",
    "locator": "p. 8",
    "geography": "Cincinnati"
  },
  {
    "id": "SRC-MED-NEW-6",
    "authorOrInstitution": "National Industrial Conference Board",
    "title": "The Cost of Living among Wage-Earners (Fall River and Lawrence, Massachusetts; North Hudson, New Jersey), 1919, bound compilation",
    "publicationDate": "1919",
    "sourceType": "secondary-institutional",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-05",
    "url": "https://archive.org/details/cu31924013927086",
    "summary": "Physicians $2 office and $3 house visit (Fall River, Lawrence); $2 and $2 (North Hudson).",
    "reliability": "NICB survey.",
    "limitations": "Eastern mill towns; 1919; OCR excerpt.",
    "geography": "Massachusetts; New Jersey"
  },
  {
    "id": "SRC-MED-NEW-7",
    "authorOrInstitution": "Appellate Court of Illinois and Supreme Court of Illinois (via Caselaw Access Project)",
    "title": "Fitzgerald v. Davis, 237 Ill. App. 488 (1925); Gibbons v. Balaban & Katz Corp., 242 Ill. App. 524 (1926); Chicago Board of Underwriters v. Industrial Commission, 332 Ill. 611 (1928)",
    "publicationDate": "1928",
    "sourceType": "primary-government",
    "accessLevel": "full-text-read",
    "accessed": "2026-12-05",
    "url": "https://static.case.law/",
    "summary": "Chicago injury cases: about ten physician visits over three weeks cost about $25 (1922); a broken leg (1924) brought a physician's bill of $350 held reasonable and $870.50 for nurses, hospital and other costs; a fatal injury (1925) a hospital bill of $7.50 and physician's bill of $25.",
    "reliability": "Evidence recited in opinions.",
    "limitations": "Personal-injury claims may inflate bills; few cases.",
    "locator": "CAP volumes ill-app 237, 242; ill 332",
    "geography": "Chicago",
    "publicationDateNote": "Opinions of 1925-1928; date given is the latest."
  },
  {
    "id": "SRC-MED-NEW-8",
    "authorOrInstitution": "Catholic Hospital Association",
    "title": "Hospital Progress, vol. 7 no. 6 (June 1926)",
    "publicationDate": "1926-06",
    "sourceType": "primary-trade-journal",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-05",
    "url": "https://archive.org/details/sim_health-progress_1926-06_7_6",
    "summary": "Average cost of a ward patient about $5 a day; Cook County Hospital about 2,700 beds.",
    "reliability": "Trade journal.",
    "limitations": "National averages; OCR excerpt.",
    "geography": "United States; Chicago"
  },
  {
    "id": "SRC-MED-NEW-9",
    "authorOrInstitution": "Iowa State Medical Society",
    "title": "Journal of the Iowa State Medical Society, vol. 10 (1920)",
    "publicationDate": "1920",
    "sourceType": "primary-trade-journal",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-05",
    "url": "https://archive.org/details/journalofiowasta10unse",
    "summary": "Fee schedule for northern Polk, Dallas, Boone and Story counties: office call minimum $1; day call $2; night call $3; mileage $1 (day) and $1.50 (night) a mile; obstetrics $25 plus mileage; consultation $15 and up; detention $2 an hour after four hours.",
    "reliability": "County societies' agreed schedule.",
    "limitations": "Rural Iowa; 1920; OCR excerpt.",
    "geography": "Iowa"
  },
  {
    "id": "SRC-MED-NEW-10",
    "authorOrInstitution": "Illinois State Medical Society",
    "title": "Illinois Medical Journal, vol. 40 (December 1921): Randolph County Medical Society minutes",
    "publicationDate": "1921-12",
    "sourceType": "primary-trade-journal",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-05",
    "url": "https://archive.org/details/illinoismedicalj40unse",
    "summary": "The county fee bill's printed price of $2.00 for a call was kept, with $1.50 to $2.00 allowed as a local minimum by mutual agreement.",
    "reliability": "Society minutes.",
    "limitations": "Downstate rural county; 1921; OCR excerpt.",
    "locator": "p. 502",
    "geography": "Randolph County, Illinois"
  },
  {
    "id": "SRC-MED-NEW-11",
    "authorOrInstitution": "Appellate Court of Illinois (via Caselaw Access Project)",
    "title": "Owens v. Guerney, 241 Ill. App. 477 (1926); Hoobler v. Voelpel, 246 Ill. App. 69 (1927)",
    "publicationDate": "1927",
    "sourceType": "primary-government",
    "accessLevel": "full-text-read",
    "accessed": "2026-12-05",
    "url": "https://static.case.law/",
    "summary": "Peoria injury cases: surgeon $250-500, first aid $3, radiographs $50, hospital $104.75; doctor $75, hospital $103.",
    "reliability": "Evidence recited in opinions.",
    "limitations": "Peoria, not Chicago; personal-injury claims.",
    "geography": "Peoria, Illinois",
    "publicationDateNote": "Opinions of 1926-1927; date given is the latest."
  }
]
```

## 3. New service records

### 3.1 security-and-investigation

```json
[
  {
    "id": "EQ-SEC-NEW-1",
    "recordKind": "type",
    "registryClass": "historical",
    "temporalClass": "primary",
    "canonicalName": "Private detective agency services",
    "category": "security-and-investigation",
    "subcategory": "professional-services",
    "description": "Hire of operatives from a private detective agency, billed by the day per operative plus expenses. Documented Chicago example: the McGuire & White agency supplied the Boston Store with two store detectives, 8 a.m. to 6 p.m., at $10 a day for the pair, under a contract of 1907 continued to 1923. Comparators (1912-1924) put agency billing at $6-10 per operative-day plus expenses, with two operatives preferred for shadowing. Operatives were agency employees; store detectives might also hold special-patrolman appointments. Licensing is in EQ-SEC-0036.",
    "introduction": {
      "date": null,
      "note": "Agencies long established; Chicago licensing from 1920."
    },
    "availability": {
      "classification": "commercially-available",
      "existedIn1927": "yes",
      "chicagoAvailability": "documented",
      "basis": "Chicago contract rate from SRC-SEC-NEW-3; agency rates elsewhere from SRC-SEC-NEW-4, -5, -6."
    },
    "confidence": "independently-corroborated",
    "citations": [
      {
        "sourceId": "SRC-SEC-NEW-3",
        "locator": "263 Ill. App. 88",
        "supports": "Chicago store-detective contract, $10 a day for two."
      },
      {
        "sourceId": "SRC-SEC-NEW-4",
        "locator": "about p. 132",
        "supports": "Burns agency $8 a day and expenses per investigator (1922)."
      },
      {
        "sourceId": "SRC-SEC-NEW-6",
        "locator": "pp. 99-100",
        "supports": "$5 a day private hire; agencies $6-8 and up; two men preferred."
      }
    ],
    "unresolvedQuestions": [
      "Rates charged by Chicago agencies to private clients in 1927 (divorce evidence, shadowing, retainers).",
      "Pay of agency operatives in Chicago (UQ-205)."
    ],
    "reviewStatus": "unreviewed",
    "acquisitionChannels": [
      "subscription-or-service"
    ],
    "gameDesignNotes": "Proposal only (follows owner-approved direction in design/equipment-and-possessions.md: money as means and obligations, significant purchases read against labour time; no mechanics)."
  },
  {
    "id": "EQ-SEC-NEW-2",
    "recordKind": "type",
    "registryClass": "historical",
    "temporalClass": "primary",
    "canonicalName": "Attorney's services",
    "category": "security-and-investigation",
    "subcategory": "professional-services",
    "description": "Legal services by a Chicago lawyer. The Illinois State Bar Association's 1920 Cook County schedule recommended minimums: advice $7.50, simple will $15, deed or mortgage $7.50, default divorce $100, contested divorce $135 plus per diem, misdemeanour defence $50 plus per diem, Municipal Court retainers $25-35, collections on a 15/8/4 per cent scale. Cook County courts awarded wives' solicitors $50-200 in ordinary divorce cases (1924-1928). Poor defendants in the Municipal Court used 'regular' court lawyers for about a couple of dollars; there was no public defender in that court in the late 1920s.",
    "introduction": {
      "date": null,
      "note": "Fee schedules from at least 1916; 1920 schedule current until later revision (none found to 1933)."
    },
    "availability": {
      "classification": "commercially-available",
      "existedIn1927": "yes",
      "chicagoAvailability": "documented",
      "basis": "SRC-SEC-NEW-1 (Cook County schedule), SRC-SEC-NEW-11 and -12 (fees in court records), SRC-SEC-001 (Municipal Court)."
    },
    "confidence": "independently-corroborated",
    "citations": [
      {
        "sourceId": "SRC-SEC-NEW-1",
        "locator": "pp. 86-90",
        "supports": "Cook County fee schedule, 1920."
      },
      {
        "sourceId": "SRC-SEC-NEW-12",
        "locator": "see source locator",
        "supports": "Divorce solicitor's fees awarded 1924-1929."
      },
      {
        "sourceId": "SRC-SEC-NEW-11",
        "locator": "322 Ill. 210",
        "supports": "1924 agreed divorce: $100 fee, $25 costs."
      },
      {
        "sourceId": "SRC-SEC-001",
        "locator": "pp. 407-409",
        "supports": "Regular lawyers in branch courts; public defender recommended."
      }
    ],
    "unresolvedQuestions": [
      "Any 1927 bar fee schedule for Cook County.",
      "Date the Cook County Public Defender's office began.",
      "Chicago Legal Aid Bureau fees in the 1920s.",
      "Professional bondsmen's fees (UQ-241)."
    ],
    "reviewStatus": "unreviewed",
    "acquisitionChannels": [
      "subscription-or-service"
    ],
    "gameDesignNotes": "Proposal only (follows owner-approved direction in design/equipment-and-possessions.md: money as means and obligations, significant purchases read against labour time; no mechanics)."
  }
]
```

### 3.2 medical-and-scientific

```json
[
  {
    "id": "EQ-MED-NEW-1",
    "recordKind": "type",
    "registryClass": "historical",
    "temporalClass": "primary",
    "canonicalName": "Physician's office call and house call",
    "category": "medical-and-scientific",
    "subcategory": "professional-services",
    "description": "A private physician's charge for an office consultation or home visit. No 1927 Chicago fee bill was found. Comparators: $2 office and $3 house visit (NICB, Cincinnati 1920; Fall River and Lawrence 1919); $2 a call in a downstate Illinois county fee bill (1921); rural Iowa $1 office, $2 day call, $3 night call plus mileage (1920). A Chicago injury case of 1922 shows about ten visits for about $25. CCMC (1928-31) found call fees stable within a locality and the sliding scale largely gone for general practitioners. Obstetric and surgical charges were much larger (confinement average $95.01 nationally; a Chicago surgical bill of $350 in 1924).",
    "introduction": {
      "date": null,
      "note": "Long-established."
    },
    "availability": {
      "classification": "commercially-available",
      "existedIn1927": "yes",
      "chicagoAvailability": "inferred",
      "basis": "Chicago level inferred from comparators and one Chicago court record (SRC-MED-NEW-7)."
    },
    "confidence": "strongly-inferred",
    "citations": [
      {
        "sourceId": "SRC-MED-NEW-5",
        "locator": "p. 8",
        "supports": "$2 office, $3 house visit (Cincinnati, 1920)."
      },
      {
        "sourceId": "SRC-MED-NEW-10",
        "locator": "p. 502",
        "supports": "$2.00 a call (Randolph County, Illinois, 1921)."
      },
      {
        "sourceId": "SRC-MED-NEW-7",
        "locator": "237 Ill. App. 488",
        "supports": "About ten visits, about $25 (Chicago, 1922)."
      },
      {
        "sourceId": "SRC-CHP-002",
        "locator": "p. 106 and passim",
        "supports": "Stability of call fees; average case charges."
      }
    ],
    "unresolvedQuestions": [
      "Chicago Medical Society or district fee bill in force in 1927.",
      "Lodge and company practice terms in Chicago."
    ],
    "reviewStatus": "unreviewed",
    "acquisitionChannels": [
      "subscription-or-service"
    ],
    "gameDesignNotes": "Proposal only (follows owner-approved direction in design/equipment-and-possessions.md: money as means and obligations, significant purchases read against labour time; no mechanics)."
  },
  {
    "id": "EQ-MED-NEW-2",
    "recordKind": "type",
    "registryClass": "historical",
    "temporalClass": "primary",
    "canonicalName": "Hospital ward bed and private room",
    "category": "medical-and-scientific",
    "subcategory": "hospital-care",
    "description": "Daily charge for a hospital bed in Chicago. Ward rates were about $2-5 a day and private rooms $5-20 around 1929-31 (Presbyterian ward $4.00 'to cover all expenses'). Most patients at Presbyterian in 1927 paid part or nothing (33 per cent full pay, 52 per cent part pay, 15 per cent free). Cook County Hospital was free. Special nurses were extra at $7 per 12-hour duty. Several hospitals stated exclusion of Black patients.",
    "introduction": {
      "date": null,
      "note": "Long-established."
    },
    "availability": {
      "classification": "institutional",
      "existedIn1927": "yes",
      "chicagoAvailability": "documented",
      "basis": "SRC-MED-NEW-1, -3, -4; rates are from 1929-31, so 1927 levels are inferred as similar."
    },
    "confidence": "strongly-inferred",
    "citations": [
      {
        "sourceId": "SRC-MED-NEW-4",
        "locator": "leaves n1571-n1575",
        "supports": "Chicago hospital rates, about 1930-31."
      },
      {
        "sourceId": "SRC-MED-NEW-1",
        "locator": null,
        "supports": "Presbyterian ward rate $4.00 a day; part-pay to 50 cents."
      },
      {
        "sourceId": "SRC-MED-NEW-3",
        "locator": null,
        "supports": "1927 pay mix and cost per patient-day."
      }
    ],
    "unresolvedQuestions": [
      "Chicago ward and private-room rates printed for 1927 itself."
    ],
    "reviewStatus": "unreviewed",
    "acquisitionChannels": [
      "subscription-or-service"
    ],
    "gameDesignNotes": "Proposal only (follows owner-approved direction in design/equipment-and-possessions.md: money as means and obligations, significant purchases read against labour time; no mechanics)."
  },
  {
    "id": "EQ-MED-NEW-3",
    "recordKind": "type",
    "registryClass": "historical",
    "temporalClass": "primary",
    "canonicalName": "Dispensary visit",
    "category": "medical-and-scientific",
    "subcategory": "professional-services",
    "description": "Out-patient visit at a Chicago free or low-fee dispensary. The Central Free Dispensary (Rush Medical College) charged 50 cents for adults, 35 cents for children and 15 cents for infants, free to those unable to pay; it recorded 107,187 visits in 1927, 15.8 per cent free.",
    "introduction": {
      "date": null,
      "note": "Long-established."
    },
    "availability": {
      "classification": "institutional",
      "existedIn1927": "yes",
      "chicagoAvailability": "documented",
      "basis": "SRC-MED-NEW-1, -2."
    },
    "confidence": "directly-documented",
    "citations": [
      {
        "sourceId": "SRC-MED-NEW-1",
        "locator": null,
        "supports": "Fee scale and 1927 visits."
      },
      {
        "sourceId": "SRC-MED-NEW-2",
        "locator": null,
        "supports": "1926 visits and fee income."
      },
      {
        "sourceId": "SRC-ECO-009",
        "locator": null,
        "supports": "Unskilled families' budgets assume free dispensaries."
      }
    ],
    "unresolvedQuestions": [
      "Fees at other Chicago dispensaries (Michael Reese, Northwestern, Cook County)."
    ],
    "reviewStatus": "unreviewed",
    "acquisitionChannels": [
      "subscription-or-service"
    ],
    "gameDesignNotes": "Proposal only (follows owner-approved direction in design/equipment-and-possessions.md: money as means and obligations, significant purchases read against labour time; no mechanics)."
  }
]
```

## 4. New price observations

Fees use `priceType: "fee"`; pay to employees uses `wage`. PR-MED-NEW-9 attaches to the existing ambulance record EQ-MED-0025, which already carries a Contagious Disease Hospital chauffeur wage.

### 4.1 security-and-investigation

```json
[
  {
    "id": "PR-SEC-NEW-1",
    "equipmentId": "EQ-SEC-NEW-1",
    "itemAsListed": "Two store detectives, 8 a.m. to 6 p.m., $10 a day for each working day",
    "amount": 10.0,
    "currency": "USD",
    "unit": "per day (two detectives)",
    "priceType": "fee",
    "date": "1907-09-03",
    "place": "Chicago",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-SEC-NEW-3",
    "locator": "263 Ill. App. 88",
    "notes": "Contract of 1907 continued orally until 1923 (testimony). About $5 per detective-day, 20.4 hours of NICB unskilled pay for the pair.",
    "seller": "McGuire & White Detective Agency"
  },
  {
    "id": "PR-SEC-NEW-2",
    "equipmentId": "EQ-SEC-NEW-1",
    "itemAsListed": "$8 per day and expenses for each investigator",
    "amount": 8.0,
    "currency": "USD",
    "unit": "per day per investigator, plus expenses",
    "priceType": "fee",
    "date": "1922-09",
    "place": "United States",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-SEC-NEW-4",
    "locator": "about p. 132",
    "notes": "Comparator. At-cost contract rate to the American Bankers Association.",
    "seller": "William J. Burns International Detective Agency"
  },
  {
    "id": "PR-SEC-NEW-3",
    "equipmentId": "EQ-SEC-NEW-1",
    "itemAsListed": "The rate per day would be ten dollars and expenses",
    "amount": 10.0,
    "currency": "USD",
    "unit": "per day per operative, plus expenses",
    "priceType": "fee",
    "date": "1924-10-23",
    "place": "United States (letter printed in Chicago)",
    "observationType": "documented",
    "confidence": "weakly-inferred",
    "sourceId": "SRC-SEC-NEW-5",
    "locator": null,
    "notes": "Comparator; partisan source; authenticity of the letter untested.",
    "seller": "Thiel Detective Service Co."
  },
  {
    "id": "PR-SEC-NEW-4",
    "equipmentId": "EQ-SEC-NEW-1",
    "itemAsListed": "Agencies usually charge from $6 to $8 (and up)",
    "amount": 6.0,
    "currency": "USD",
    "unit": "per day per man, plus expenses",
    "priceType": "fee",
    "date": "1912",
    "place": "New York",
    "observationType": "documented",
    "confidence": "strongly-inferred",
    "sourceId": "SRC-SEC-NEW-6",
    "locator": "pp. 99-100",
    "notes": "Comparator. Private hire of a single man about $5 a day and expenses.",
    "amountHigh": 8.0
  },
  {
    "id": "PR-SEC-NEW-5",
    "equipmentId": "EQ-SEC-NEW-1",
    "itemAsListed": "Labour spy salary $110 a month, expenses $10-15",
    "amount": 110.0,
    "currency": "USD",
    "unit": "per month",
    "priceType": "wage",
    "date": "1920",
    "place": "Akron, Ohio",
    "observationType": "documented",
    "confidence": "strongly-inferred",
    "sourceId": "SRC-SEC-NEW-7",
    "locator": "pp. 55-56",
    "notes": "Comparator. Pay to the operative, not the agency charge."
  },
  {
    "id": "PR-SEC-NEW-6",
    "equipmentId": "EQ-SEC-NEW-2",
    "itemAsListed": "Legal advice",
    "amount": 7.5,
    "currency": "USD",
    "unit": "per consultation",
    "priceType": "fee",
    "date": "1920-05-27",
    "place": "Cook County",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-SEC-NEW-1",
    "locator": "pp. 86-90",
    "notes": "Recommended minimum. 15.3 hours of NICB pay."
  },
  {
    "id": "PR-SEC-NEW-7",
    "equipmentId": "EQ-SEC-NEW-2",
    "itemAsListed": "Will or codicil, simplest form",
    "amount": 15.0,
    "currency": "USD",
    "unit": "per instrument",
    "priceType": "fee",
    "date": "1920-05-27",
    "place": "Cook County",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-SEC-NEW-1",
    "locator": "pp. 86-90",
    "notes": "Recommended minimum. 30.6 hours of NICB pay."
  },
  {
    "id": "PR-SEC-NEW-8",
    "equipmentId": "EQ-SEC-NEW-2",
    "itemAsListed": "Divorce or separate maintenance, default",
    "amount": 100.0,
    "currency": "USD",
    "unit": "per case",
    "priceType": "fee",
    "date": "1920-05-27",
    "place": "Cook County",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-SEC-NEW-1",
    "locator": "pp. 86-90",
    "notes": "Recommended minimum; contested $135 plus per diem; 1916 proposal $75. About 4.1 weeks NICB pay, 3.2 weeks Illinois factory pay."
  },
  {
    "id": "PR-SEC-NEW-9",
    "equipmentId": "EQ-SEC-NEW-2",
    "itemAsListed": "Defence in misdemeanour cases",
    "amount": 50.0,
    "currency": "USD",
    "unit": "per case plus per diem",
    "priceType": "fee",
    "date": "1920-05-27",
    "place": "Cook County",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-SEC-NEW-1",
    "locator": "pp. 86-90",
    "notes": "Recommended minimum."
  },
  {
    "id": "PR-SEC-NEW-10",
    "equipmentId": "EQ-SEC-NEW-2",
    "itemAsListed": "Defence in felony cases (counties over 100,000)",
    "amount": 135.0,
    "currency": "USD",
    "unit": "per case plus per diem",
    "priceType": "fee",
    "date": "1920-05-27",
    "place": "Illinois (third-class counties)",
    "observationType": "documented",
    "confidence": "strongly-inferred",
    "sourceId": "SRC-SEC-NEW-1",
    "locator": "p. 82",
    "notes": "State schedule; the Cook schedule's felony line was not legible as such."
  },
  {
    "id": "PR-SEC-NEW-11",
    "equipmentId": "EQ-SEC-NEW-2",
    "itemAsListed": "Examining abstract of title, minimum",
    "amount": 25.0,
    "currency": "USD",
    "unit": "per abstract",
    "priceType": "fee",
    "date": "1920-05-27",
    "place": "Cook County",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-SEC-NEW-1",
    "locator": "pp. 86-90",
    "notes": "Recommended minimum."
  },
  {
    "id": "PR-SEC-NEW-12",
    "equipmentId": "EQ-SEC-NEW-2",
    "itemAsListed": "Municipal Court of Chicago, fourth-class case: retainer",
    "amount": 25.0,
    "currency": "USD",
    "unit": "per case",
    "priceType": "fee",
    "date": "1920-05-27",
    "place": "Chicago",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-SEC-NEW-1",
    "locator": "pp. 86-90",
    "notes": "Per diem also $25; first-class retainer $35, per diem $75."
  },
  {
    "id": "PR-SEC-NEW-13",
    "equipmentId": "EQ-SEC-NEW-2",
    "itemAsListed": "$100 attorney's fee, $25 court costs (agreed divorce)",
    "amount": 100.0,
    "currency": "USD",
    "unit": "per case",
    "priceType": "fee",
    "date": "1924-07",
    "place": "Chicago",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-SEC-NEW-11",
    "locator": "322 Ill. 210",
    "notes": "Fee paid by the husband under the agreement; court costs $25 additional."
  },
  {
    "id": "PR-SEC-NEW-14",
    "equipmentId": "EQ-SEC-NEW-2",
    "itemAsListed": "Solicitor's fees awarded in Cook County divorce cases",
    "amount": 50.0,
    "currency": "USD",
    "unit": "per case",
    "priceType": "fee",
    "date": "1927",
    "place": "Cook County",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-SEC-NEW-12",
    "locator": "see source",
    "notes": "Range of ordinary awards in opinions of 1924-1928 (date given as midpoint year); wealthy parties $700-2,500.",
    "amountHigh": 200.0
  },
  {
    "id": "PR-SEC-NEW-15",
    "equipmentId": "EQ-SEC-NEW-2",
    "itemAsListed": "Costs taxed at $6.50 (Municipal Court petty larceny)",
    "amount": 6.5,
    "currency": "USD",
    "unit": "per case",
    "priceType": "fee",
    "date": "1921",
    "place": "Chicago",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-SEC-NEW-13",
    "locator": "222 Ill. App. 243",
    "notes": "Court costs, not a lawyer's fee; recorded here because they fell on the defendant."
  }
]
```

### 4.2 medical-and-scientific

```json
[
  {
    "id": "PR-MED-NEW-1",
    "equipmentId": "EQ-MED-NEW-3",
    "itemAsListed": "Dispensary fee, adults (children 35 cents, infants 15 cents)",
    "amount": 0.5,
    "currency": "USD",
    "unit": "per visit",
    "priceType": "fee",
    "date": "1929",
    "place": "Chicago",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-MED-NEW-1",
    "locator": null,
    "notes": "Fee scale stated in the report for 1929; the 1926 fee income implies the same scale. Free to those unable to pay; 15.8 per cent of 1927 visits free. One hour of NICB pay.",
    "seller": "Central Free Dispensary"
  },
  {
    "id": "PR-MED-NEW-2",
    "equipmentId": "EQ-MED-NEW-2",
    "itemAsListed": "Ward rate of $4.00 a day to cover all expenses",
    "amount": 4.0,
    "currency": "USD",
    "unit": "per day",
    "priceType": "fee",
    "date": "1929",
    "place": "Chicago",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-MED-NEW-1",
    "locator": null,
    "notes": "Part-pay patients paid down to 50 cents. 8.2 hours of NICB pay.",
    "seller": "Presbyterian Hospital"
  },
  {
    "id": "PR-MED-NEW-3",
    "equipmentId": "EQ-MED-NEW-2",
    "itemAsListed": "Ward $4-5.50; private $6-15 (Presbyterian)",
    "amount": 6.0,
    "currency": "USD",
    "unit": "per day (private room)",
    "priceType": "fee",
    "date": "1931",
    "place": "Chicago",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-MED-NEW-4",
    "locator": "leaves n1571-n1575",
    "notes": "Other Chicago hospitals: wards $2-5, private rooms $5-20.",
    "amountHigh": 15.0,
    "seller": "Presbyterian Hospital"
  },
  {
    "id": "PR-MED-NEW-4",
    "equipmentId": "EQ-MED-NEW-2",
    "itemAsListed": "Special nurses $7 per 12-hour duty, $8 for 24-hour duty",
    "amount": 7.0,
    "currency": "USD",
    "unit": "per 12-hour duty",
    "priceType": "fee",
    "date": "1931",
    "place": "Chicago",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-MED-NEW-4",
    "locator": "leaves n1571-n1575",
    "notes": "Bears on UQ-176 (private-duty nurses).",
    "amountHigh": 8.0
  },
  {
    "id": "PR-MED-NEW-5",
    "equipmentId": "EQ-MED-NEW-1",
    "itemAsListed": "$2 for office consultations and $3 for a house visit",
    "amount": 2.0,
    "currency": "USD",
    "unit": "per visit",
    "priceType": "fee",
    "date": "1920-05",
    "place": "Cincinnati",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-MED-NEW-5",
    "locator": "p. 8",
    "notes": "Comparator. Low figure office call, high figure house visit.",
    "amountHigh": 3.0
  },
  {
    "id": "PR-MED-NEW-6",
    "equipmentId": "EQ-MED-NEW-1",
    "itemAsListed": "Fee bill: $2.00 for a call",
    "amount": 2.0,
    "currency": "USD",
    "unit": "per call",
    "priceType": "fee",
    "date": "1921-12",
    "place": "Randolph County, Illinois",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-MED-NEW-10",
    "locator": "p. 502",
    "notes": "Comparator; $1.50-2.00 local minimum by agreement."
  },
  {
    "id": "PR-MED-NEW-7",
    "equipmentId": "EQ-MED-NEW-1",
    "itemAsListed": "About ten physician visits over three weeks, about $25",
    "amount": 25.0,
    "currency": "USD",
    "unit": "per course of treatment",
    "priceType": "fee",
    "date": "1922",
    "place": "Chicago",
    "observationType": "documented",
    "confidence": "strongly-inferred",
    "sourceId": "SRC-MED-NEW-7",
    "locator": "237 Ill. App. 488",
    "notes": "Derived about $2.50 a visit."
  },
  {
    "id": "PR-MED-NEW-8",
    "equipmentId": "EQ-MED-NEW-1",
    "itemAsListed": "Physician's bill for broken leg, held reasonable",
    "amount": 350.0,
    "currency": "USD",
    "unit": "per case",
    "priceType": "fee",
    "date": "1924",
    "place": "Chicago",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-MED-NEW-7",
    "locator": "242 Ill. App. 524",
    "notes": "Nurses, hospital and other costs a further $870.50. 14.5 weeks of NICB pay."
  },
  {
    "id": "PR-MED-NEW-9",
    "equipmentId": "EQ-MED-0025",
    "itemAsListed": "Police Surgeon, 18 at $2,100.00 (Police Ambulance Division)",
    "amount": 2100.0,
    "currency": "USD",
    "unit": "per year",
    "priceType": "wage",
    "date": "1927-01-19",
    "place": "Chicago",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-ECO-007",
    "locator": "Police Ambulance Division, about p. 5192 area",
    "notes": "Chief Surgeon $3,900. OCR.",
    "seller": "City of Chicago"
  },
  {
    "id": "PR-MED-NEW-10",
    "equipmentId": "EQ-MED-NEW-2",
    "itemAsListed": "Resident Physician, 6 at $1,800.00; Interne (maintenance - no salary)",
    "amount": 1800.0,
    "currency": "USD",
    "unit": "per year",
    "priceType": "wage",
    "date": "1927-01-19",
    "place": "Chicago",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-ECO-007",
    "locator": "p. 5218; reprinted about p. 5452 (9 February 1927)",
    "notes": "Municipal Contagious Disease Hospital. Hospital Farm Colony interns 4 at $300 with full maintenance. OCR.",
    "seller": "City of Chicago"
  }
]
```

## 5. Not proposed

- Snippet-only hits (Los Angeles 1920, Nassau County 1921, *Detective Story Magazine* 1920) were not read beyond the search result, so no observations are proposed from them.
- The "$25 a day and expenses" sources support the misconception entry only (`register-candidates.md`).
- CCMC averages (SRC-CHP-002) are national; they are cited in the new records but no price observation is proposed. The medical workstream may add a confinement observation of $95.01 if it wants one.
