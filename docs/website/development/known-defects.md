# Website known defects and open gaps

| ID | Severity | Expected | Actual | Root cause | Correction / status |
|---|---|---|---|---|---|
| DEF-WEB-001 | Medium | One rule between a section heading and an entry index | Two strong rules (PR #11 homepage) | Forma 1.3.1: both components draw a strong rule | Upstream [forma#222](https://github.com/kemiller2002/forma/issues/222). Aevor composition avoids the pairing. Fixed visually in 0.2; upstream open |
| DEF-WEB-002 | Medium | Midnight footer harmonises with the page | Bright parchment band | PR #11 used `data-forma-tone="inverse"`, which inverts to light in the dark theme | Fixed in 0.2 (page tone) |
| DEF-WEB-003 | Low | Branded 404 with navigation | Host default 404 | No 404 page in PR #11 | Fixed in 0.1; regression check `branded-404` |
| DEF-WEB-004 | Medium | `forma-steps` items read as one line of text | Bold lead text became a separate flex column | `.forma-steps > li` is a flex row; every child element is an item | Fixed in 0.2 by wrapping content in a single span. Forma's pattern documents only plain-text items; a note in the pattern would help consumers |
| DEF-WEB-005 | Medium | A main push that passes every browser deploys to Pages | Deploy failed with `No artifacts named "github-pages"` 0.4 s after `upload-pages-artifact` finalised the artifact in the same job (run 48081606123, attempt 1) | The artifact listing did not yet show the newly finalised artifact when `deploy-pages` read it | Re-run deployed it. The workflow now packages the Pages artifact in the build job, so it is listed long before the deploy job runs |
| GAP-WEB-001 | High | Explicit theme choice with persistence (WEB-THM-003..005) | System preference only | No upstream contract | OD-WEB-003, forma#223 |
| GAP-WEB-002 | High | Wordmark, emblem, hero still (WEB-LOG, WEB-HOME-003) | Text name only, no imagery | No publication-approved assets | OD-WEB-006 |
| GAP-WEB-003 | Medium | World and Game pages at homepage quality | PR #11 placeholder-level copy | Not yet rewritten | Milestones 0.4/0.5 |
| GAP-WEB-004 | Medium | Three homepage composition studies (WEB-ID-019) | One composition | Not yet produced | Next increment |
| GAP-WEB-005 | Medium | Manual accessibility evidence: screen reader, 200%/400% zoom, text spacing, real mobile Safari | Automated checks only | Environment: no screen reader or iOS device in the agent container | Needs a human or device-lab pass |
