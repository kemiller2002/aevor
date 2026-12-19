# FINCH-17 · The bell at Finch Street · v1

Provisional fiction, 1927-10-06, Chicago local evening. The source is `website/pages/archives/content.html`. Keep the index and its fragment IDs stable. For a second case add a sibling fragment under pages/archives/<slug>/content.html, register it in the same F# route table with Archives as its section, and link it from the index. Give the new case its own evidence map.

| Fragment | Evidence | What a reader can infer |
|---|---|---|
| #times → #log | Radio room. Two low-high-low sequences and a moving pencil, 7:12 and 8:12. | A disturbance coincides with whistles. Source unknown. |
| #times → #ledger | East cabin. East 31 at 7:12, west 33 at 7:41, east 35 at 8:12. | Both reports match east departures. The 7:42 silence misses 33 by one minute. |
| #equipment → #ticket | Radio room receiver and speaker offsite 7:50–8:35. | Only a time inside this interval excludes their operation in the room. |
| #equipment → #letter | East platform. Bell vibrates at 35 despite missing striker and cut wires. | A potential mechanical path. No exact time or independent confirmation. |

## Dependency and review

Times alone cannot exclude a working receiver. Equipment alone cannot put 35 within the repair interval or establish a simultaneous upstairs report. Either order joins 35 to 8:12 inside the interval. The first report falls outside it. Only the second has an observed counterpart on the platform. These are reading paths on one public page, with no access barrier.

At #compare, #hint supplies the train key. #reading proposes vibration through the east track, with airborne sound, rounded times and shared testimony as alternatives. Follow up with independent observers, both tracks, the receiver absent and a padded pencil control. Hearing the tune on both tracks without desk movement would count against the proposal. The appeal can justify further inquiry without identifying the cause.

December 19, 2026 · Archives author self-check using Python lxml on the fragment. All fragment anchors resolved uniquely. Both #case-17 → half → other half → #compare → #case-17 walks linked correctly. Both disclosures default closed. Missing join data in each half, near miss and time interval confirmed. Browser interaction unverified in this check because the system Chromium wrapper lacked its executable. A fresh solver should try to refute the inference before reading the hint.
