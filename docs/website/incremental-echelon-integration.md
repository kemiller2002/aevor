# Incremental website delivery and Echelon integration

Owner direction, 2026-12-07: build visibly and incrementally; use Echelon systems wherever possible and extend them when a reusable capability is missing.

- Forma owns brand-neutral presentation. Use its released MarketingShell, components, tokens, brand compiler and visual contracts. Aevor owns its brand manifest, original approved imagery and editorial content.
- Limen owns browser boundary mechanisms. F# WASM owns application decisions and projection. Ordo governs legal transitions when interactive state appears. Static editorial content remains available without WASM.
- Folio owns printable document components and page layout for rulebooks, handouts, cards and character sheets. Aevor owns rule semantics and document content.
- Use existing Echelon engineering standards and evidence workflows. Aevor-specific cosmology, rules, illustrations and scenes remain Aevor-owned.
- For a gap: check the pinned release, document the failing consumer example and desired reusable contract, open upstream work, implement with tests, release, upgrade and verify in Aevor. Do not treat a suspected gap as established or create a parallel local framework. Temporary exceptions require explicit scope, upstream issue and removal conditions.
- The living hero's generic rendering/scene transport and accessible controls need investigation against Forma and Limen before any new system is proposed. The Aevor scene definition and creative content remain local. Folio card-print needs must be checked against its existing components first.
- Each increment produces a navigable, testable preview and a record of verified versus pending requirements. No public deployment or unapproved artwork implied by this directive.

The first implementation is in website/ with three pages and a pinned Forma dependency. See its README for execution and blockers.
