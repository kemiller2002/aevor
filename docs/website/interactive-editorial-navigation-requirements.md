# Interactive editorial navigation and example requirements
Owner direction: avoid a single long doom-scrolling page; show how to play through examples rather than walls of text. Extend homepage, how-to-play, component and visual asset requirements.

- WEB-UX-001: use separate addressable pages for gameplay topics; homepage and gameplay hub provide concise previews and links, not concatenated full chapters.
- WEB-UX-002: proposed routes: /play/, /play/dice/, /play/resolve/, /play/cards/, /play/combat/, /play/investigation/, /play/magic/, /play/characters/, /play/advancement/, /world/, /resources/, /gm/. Reconcile existing URLs, Pages base path and navigation before implementation.
- WEB-UX-003: provide consistent global navigation, local topic navigation, breadcrumbs where useful, previous/next lesson links and direct deep links. Preserve browser back/forward and refresh behavior.
- WEB-UX-004: each gameplay topic opens with a concise player-facing question or scenario and a meaningful visual or worked example, followed by progressively disclosed explanation and optional reference detail.
- WEB-UX-005: avoid arbitrary fixed page heights, scroll hijacking, forced carousels, infinite scroll and hiding essential content behind interaction. Natural scrolling is acceptable; split unrelated topics into pages.
- WEB-UX-006: use purposeful diagrams, cards, illustrations, annotated sheets, timelines and interactive examples rather than decorative imagery or repetitive generic cards. Every visual has a learning purpose and accessible equivalent.
- WEB-UX-007: dice and Resolve pages demonstrate actual d20, qualifying additive rolls, difficulty, resource tradeoffs and outcomes; verify current mechanics and label prototypes.
- WEB-UX-008: card gallery provides individual readable faces, deck distinctions, filters, card detail deep links and scenario-based usage; canonical generator outputs and HTML equivalents.
- WEB-UX-009: combat example shows situation, shared World effect, declared actions, rolls, consequences and next exchange in selectable steps; show noncombat contributions and alternative objectives.
- WEB-UX-010: investigation example permits examining clues, forming hypotheses and choosing actions; no mandatory single solution unless explicitly justified.
- WEB-UX-011: magic example permits changing conditions and observing outcomes; illustrate knowledge, preparation, cost and limitations; distinguish illustrative phenomena from canon.
- WEB-UX-012: character pages show complete annotated sample sheets and contrasting builds, with print/download only when actual files exist.
- WEB-UX-013: advancement example shows before/after capabilities, choices and Resolve tradeoffs across sections; no invented finalized advancement rates.
- WEB-UX-014: equipment, cosmology and GM resources use illustrated catalogs, diagrams and compact profiles where appropriate; preserve spoiler boundaries.
- WEB-UX-015: examples are keyboard accessible, responsive, resettable where stateful, and have static worked equivalents; no account or tracking required.
- WEB-UX-016: preserve all original visuals, diagram sources, example state definitions and generation data in asset registry. External reference imagery is not approved production artwork; verify rights.
- WEB-UX-017: proposed editorial target: first meaningful example within first two mobile viewports, one primary learning objective per page, concise introduction around 100 words or less where practical. These are usability hypotheses, not rigid clipping or word limits.
- WEB-UX-018: verify direct links, navigation, mobile readability, both themes, keyboard focus, reduced motion, no-script content, and interaction correctness. Test at required viewport sizes and capture before/after evidence.
- WEB-UX-019: informal newcomer test: find a desired mechanic without scrolling through unrelated chapters, complete a worked example, explain what happened, find next topic. No minor research enrollment or personal data collection.
- WEB-UX-020: maintain a coverage matrix mapping every gameplay topic to actual example, visual asset IDs, rules source/version, implementation path, tests and status. Missing examples are defects, not satisfied by prose placeholders.

Acceptance: inspect existing website and requirements, resolve conflicts, implement and test actual pages, document fixes and remaining blockers. Do not claim completed examples or deployed pages based on concept mockups. Proposed route names and editorial targets require reconciliation. 
