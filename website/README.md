# Aevor website development preview 0.1

Build with Bash, curl, sha256sum and the .NET 10 SDK:

```sh
bash website/build.sh
```

The preview is generated at website/dist. Serve this directory as static files (including under a project-relative path). It contains the homepage, world introduction and game introduction. Forma 1.3.1 supplies the canonical MarketingShell, hero, navigation, buttons, prose, index and footer. Aevor owns the brand manifest and editorial content; Forma's shipped F# BrandCompiler generates the theme CSS. No copied component CSS, JavaScript application logic, unapproved images or mock game controls. The system color preference selects the theme; explicit switching and persistence are not yet implemented.

This is an internal development milestone, not a public launch approval. Do not enable GitHub Pages or publish the artifact as a release until the owner approves. The repository itself is public; source and CI artifacts should not be treated as private.

## Next visible milestones

1. Build and independently review the static foundation on real desktop/mobile browsers; refine the brand and navigation.
2. Select publication-approved original artwork, then integrate the still hero without breaking navigation or accessibility.
3. Prototype the living scene separately with Limen and F# WASM, including a still fallback, pause and reduced motion. Prove graphics capabilities before committing to a renderer.
4. Add one verified playable encounter using versioned Aevor rules; keep decisions in F# and use Limen for browser capabilities.
5. Add modular illustrated gameplay and world pages, then Folio printable character sheets, cards, handouts and starter package.

Every milestone should produce a viewable artifact and preserve existing working routes. Use Ordo for state/transition modelling and the existing engineering governance where applicable. Any reusable presentation/interaction/print gap must be reproduced against the pinned Echelon contract, recorded upstream, implemented and released there, then consumed through a version upgrade. No private forks or shadow components.

## Known limitations

The build requires the released archive, CSS and .NET SDK; this authoring environment cannot download external dependencies or execute .NET, so the build, brand contrast gate, rendering, browser/accessibility checks and deployed behavior have not been verified. The structural verifier is authored but not executed. Final font and wordmark are not approved. No approved hero image was identified in the approval register. Full requirement reconciliation and traceability remain outstanding. Forma's 1.3.1 release is PolyForm Noncommercial; confirm an Echelon commercial-use grant before publication. No production release is authorized.
