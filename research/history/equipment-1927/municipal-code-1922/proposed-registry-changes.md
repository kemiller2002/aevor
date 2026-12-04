# Proposed registry changes (EQT-050)

> **Source IDs (EQT-055, 2026-12-04):** the provisional source IDs in this file have been replaced by the final registry IDs assigned during integration. Outcomes for each proposal are in [../reviews/integration-log.md](../reviews/integration-log.md).

These are proposals only. No registry file was edited.

- **Current values** are quoted from `registry/records/*.json` as read on 2026-12-04. Some are abbreviated.
- **Source IDs** are listed in [sources.md](sources.md). Provisional "TBD" IDs have been replaced by final registry IDs (EQT-055).
- **Status words** follow the README §1 legend: verified, strongly-inferred, changed, not found.

## Changes to existing records

### PRC-01: EQ-ARM-0001 (handgun law)
- **Field:** `availability.basis`
- **Current value:** "...Chicago ordinance (SRC-ARM-011) restricted carrying, sale and purchase..." The ordinance cited is the 1914 text. Its survival into 1927 was unverified (UQ-001).
- **Proposed value:** Add: "The 1914 ordinance was carried into the Chicago Municipal Code of 1922 as ss. 1255-1264: dealer licence from the Mayor at $100 a year (s. 1256), daily sales report to police (s. 1257), sales only to dealers or permit holders (s. 1259), purchase permit from the superintendent of police at $2, refused to persons convicted of any crime and to minors (s. 1260), window display ban (s. 1261), dealer's register (s. 1263). Concealed carry: s. 1248, $200. No amendment found 1923-28 (strongly-inferred in force 1927)."
- **Sources:** SRC-SEC-008 (Moss pp. 115-121); SRC-ARM-029 (*Biffer*); SRC-ARM-014 and SRC-ARM-015 (journals and indexes 1922-28, no amendment found); SRC-ARM-031 (21 March 1923, cross-reference to s. 1255).
- **Reason:** answers UQ-001 for handguns. Classification "restricted" is unchanged.

### PRC-02: firearms long-gun records (record IDs to be matched by the firearms workstream; new record if none)
- **Field:** `availability.basis`
- **Current value:** not read for this task.
- **Proposed value:** "From 21 March 1923, rifles and shotguns were removed from the city's toy-firearms licence and permit (ss. 1265 and 1269 amended). Retail hardware stores could sell rifles, shotguns and up to 25,000 loaded shells under a hardware licence (art. XVIII, ss. 2617A-2617I; minimum fee $25). No city purchase permit was needed for a long gun in 1927 (strongly-inferred). The sale or loan of firearms to minors was banned (s. 1227)."
- **Sources:** SRC-ARM-031 (Journal pp. 2104-2106); SRC-SEC-008 (Moss ss. 1227, 1265).
- **Reason:** the 1914 permit covered only "deadly weapons". A blanket statement that every firearm needed a permit would be wrong for long guns.

### PRC-03: EQ-SEC-0037 (contested carry permit)
- **Field:** `availability.basis`
- **Current value:** "...Post-1925 permit practice is contradicted ... so no 1927 classification is given (EQT-040 conflict; ANA-024, UQ-002)."
- **Proposed value:** Add: "City side: Chicago Municipal Code of 1922 s. 1248 excused from the concealed-carry ban persons 'licensed to do so under the provisions of an Act of the general assembly' and sworn peace officers. The section was not amended up to 1928, so after the 1925 repeal of the 1919 act its licence excuse referred to a repealed statute. No city carry permit existed. The city's s. 1260 permit was a purchase permit, not a carry permit."
- **Sources:** SRC-SEC-008 (Moss s. 1248, p. 115); SRC-ARM-014 (no amendment found).
- **Reason:** separates the city purchase permit from carry licensing, which is a frequent confusion. Classification and confidence are unchanged (still contradicted on the state side).

### PRC-04: EQ-EDG-0033 (officer exemption under the 1925 act)
- **Field:** `availability.basis`
- **Current value:** "Legal position: banned per se (SRC-EDG-002, SRC-EDG-040)..."
- **Proposed value:** Add: "City law, independently: possession or sale of slung-shots and metallic knuckles was banned (Chicago Municipal Code of 1922 s. 1254, $10-200), and window display of brass or iron knuckles and billies was banned (s. 1261). Drivers for hire could not have a blackjack (s. 3939). No amendment found to 1928."
- **Sources:** SRC-SEC-008 (Moss ss. 1254, 1261, 3939).
- **Reason:** adds the city layer to the state ban. Confidence is unchanged.

### PRC-05: EQ-SEC-0036 (private detective card and badge)
- **Field:** `availability.basis`
- **Current value:** "Legal position from O'Brien (1915), Laws of Illinois 1919 clause 91, and IDFPR (state regulation 1937)..."
- **Proposed value:** Add:
  > "City licence under the ordinance of 10 March 1920 (1922 code chapter XXIII, Detective Agencies). The Mayor issued it after a police investigation. Fees: private detective $25; agency with six or fewer operatives $125, more than six $250. Bond $500 or $1,000. Applicants needed five references, US citizenship and three years' qualifying experience. Employees of a licensee needed no licence. Firms whose staff worked in full uniform were excluded.
  >
  > On 31 March 1926 s. 1034 became the 'Qualification for Strike Duty' rule, which required names of strike guards to be reported to the superintendent of police. ss. 1042, 1043 and 1045 were repealed.
  >
  > A proposed city photo identification card (January 1924) never took effect. Cards and badges in 1927 were agency-issued."
- **Sources:** SRC-SEC-030 (Journal 10 March 1920, pp. 2178-2180); SRC-SEC-031 (January 1924); SRC-SEC-032 (31 March 1926, pp. 3047-3048); SRC-SEC-023 (table of contents, p. 319).
- **Reason:** answers UQ-138 in substance. Confidence stays independently-corroborated.

### PRC-06: EQ-OCC-0007 (private detective)
- **Field:** `availability.basis`
- **Current value:** "No source read in this pass describes a 1927 Chicago private detective's kit. Licensing is documented in security-and-investigation (EQ-SEC-0036)."
- **Proposed value:** Add: "Detective licence terms as amended 31 March 1926 (see EQ-SEC-0036). Kit: no city-issued badge or card. Possession of a firearm by an operative was governed by the general city and state weapons law; the detective ordinance granted no carry right."
- **Sources:** SRC-SEC-030; SRC-SEC-032.
- **Reason:** clarifies that the licence conferred no weapon privilege. No weapons clause was noted in the 1920 text as read. Classification is unchanged.

### PRC-07: EQ-OCC-0003 and EQ-SEC-0035 (police star)
- **Field:** `availability.basis`
- **Current value:** cites s. 3118 as "1923 text" or "Moss p. 156".
- **Proposed value:** Add: "s. 3118 is a section of the Chicago Municipal Code of 1922 (Moss uses 1922 numbering). It also covers wearing 'in public the uniform adopted as the police uniform' and falsely pretending to be a policeman; $10-100. No amendment found 1923-28 (strongly-inferred in force 1927)."
- **Sources:** SRC-SEC-008 (Moss p. 156); SRC-ARM-014 (no amendment).
- **Reason:** confirms the section's code identity and extends it to the uniform (UQ-027).

### PRC-08: EQ-COM-0072 (1899 city operator's licence)
- **Field:** `availability.basis`; `availability.existedIn1927`
- **Current values:** basis "...A city licence for private drivers in 1927 is unverified."; existedIn1927 "unknown".
- **Proposed values:**
  - basis: "No city licence for private drivers was found in the 1922 code sections read through Moss, in the Council journals 1919-28, or in Illinois cases. The city licensed only drivers for hire (1922 code s. 3921; 'Public Motor Operator's license', $3; age 18 from 9 December 1925). State law licensed paid chauffeurs only (Motor Vehicle Act ss. 27-29)."
  - existedIn1927: "no" for private drivers. If the record is about the 1899 general licence, keep "unknown" until the 1922 code is read.
- **Sources:** SRC-SEC-032; SRC-TRN-048; SRC-COM-035; SRC-ARM-014 (searched).
- **Reason:** UQ-003. Confidence stays weakly-inferred (evidence of absence).

### PRC-09: EQ-TRN-0052 (Chicago licence for drivers for hire)
- **Fields:** `availability.basis`; `confidence`
- **Current values:** basis "Supreme Court of Illinois, 1913."; confidence strongly-inferred.
- **Proposed values:**
  - basis: "1911 code s. 2696 upheld in *Kluever* (1913). Carried into the 1922 code chapter LXXXV (public passenger vehicles; s. 3917 commission; s. 3921 age). The minimum age was lowered from 21 to 18 by the ordinance of 9 December 1925. The licence was called the 'Public Motor Operator's license' (fee $3, March 1926). Drivers might not have a firearm or blackjack in the driver's compartment (s. 3939)."
  - confidence: independently-corroborated.
- **Sources:** SRC-TRN-044 (full text, CAP); SRC-SEC-032; SRC-SEC-008 (Moss s. 3939).
- **Reason:** 1925-26 journal entries show the licence in force.

### PRC-10: EQ-OCC-0043 (Illinois chauffeur's licence)
- **Fields:** `availability.basis`; `chicagoAvailability`; `confidence`
- **Current values:** basis "State licensing documented by an archive catalogue entry (SRC-OCC-018)..."; chicagoAvailability inferred; confidence weakly-inferred.
- **Proposed values:**
  - basis: "Illinois Motor Vehicle Act (in force 1 January 1920) ss. 27-29. 'Chauffeur' means a paid operator. The Secretary of State licenses after an examination; applicants give a photograph and two references and must be at least 18. Fee $5, renewal $3. A metal badge is worn on the clothing (s. 28). Employers may not hire unlicensed chauffeurs (s. 29). *Chicago Motor Club v. Kinney* (1928) refers to the chauffeur licensing fees."
  - chicagoAvailability: documented.
  - confidence: directly-documented for the statute.
- **Sources:** SRC-TRN-048 (ss. 27-29); SRC-OCC-025.
- **Reason:** the statute itself was read. Later amendments before 1927 were not checked, so note that the fee may have changed.

### PRC-11: EQ-OCC-0004 (police club)
- **Field:** `availability.basis`
- **Current value:** "Issue at swearing-in in 1919 (SRC-OCC-011); provision for carrying it in a 1927 police coat (SRC-OCC-001)."
- **Proposed value:** Add: "City weapons sections excepted police officers (Chicago Municipal Code of 1922 s. 1252). The display ban on 'billies' in s. 1261 applied to dealers."
- **Sources:** SRC-SEC-008 (Moss ss. 1252, 1261).
- **Reason:** context for UQ-045. This is a minor change.

## New records proposed

| ID | Workstream | Item | Key fields | Sources | Reason |
|---|---|---|---|---|---|
| PRC-12 | ARM (or SEC) | City pistol purchase permit (1922 code s. 1260). | classification restricted; existedIn1927 yes; chicagoAvailability documented; confidence strongly-inferred. The application gives name, address, age, height, weight, complexion and nationality. Fee $2. Issued by the superintendent of police. | SRC-SEC-008 p. 119; SRC-ARM-029 | A physical document characters may carry; distinct from the carry licence. |
| PRC-13 | ARM | Deadly-weapon dealer's licence (s. 1256, $100) and dealer's register (s. 1263). | classification restricted; confidence strongly-inferred | SRC-SEC-008 | Shop props and procedure. |
| PRC-14 | PER (or ECO) | Pawn ticket and memorandum (1922 code ss. 2904-2922). | Licence $600; maximum 3% a month; one-year hold after default; daily police report. confidence strongly-inferred | SRC-SEC-008 | UQ-008. |
| PRC-15 | ECO | Junk dealer and junk wagon licences (1926 ordinance, s. 3512: $200 dealer, $15 per wagon). | confidence directly-documented (upheld 1927) | SRC-OCC-026; SRC-ECO-026 | Verified for 1927. |
| PRC-16 | PER (or ECO) | Peddler's badge and wagon plate (ss. 2930-2937; badge stamped wagon, handcart, pack or basket peddler; plate "Chicago Wagon Peddler"). | confidence strongly-inferred | SRC-SEC-008 | Physical items worn and displayed. |
| PRC-17 | DOM | Dog licence tag (s. 1048, $3) and muzzle requirement (s. 1051). | confidence strongly-inferred | SRC-SEC-008 | Carried equipment. |
| PRC-18 | TRN | City vehicle licence tag (alongside the state plate); offences under ss. 2432-2433 and 2741; garage register of plates (ss. 253-259). | Form and fee not read; confidence weakly-inferred for the appearance | SRC-SEC-008; SRC-TRN-048 s. 26 | Vehicle props. |
| PRC-19 | TRN | Speed-limit note: city limits void after *Hoigard* (18 February 1926); state prima facie limits apply (s. 22). | confidence directly-documented | SRC-TRN-049; SRC-TRN-048 | Prevents anachronistic city speed enforcement. Could instead be added to the transportation law notes. |

**Total: 19 proposed changes** (11 to existing records, 8 new records).
