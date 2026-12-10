# Design compositions (development only)

Rendered prototypes for the V01 design comparison (owner brief, section 8):

- A: scholarly editorial (`a-scholarly.html`)
- B: explorers' atlas (`b-atlas.html`)
- C: sophisticated occult publication (`c-occult.html`)

Each one is the shared shell plus the World landing page. It uses Forma 1.3.1 markup and tokens, the Aevor brand manifest, and one identity stylesheet for its direction (`*.css`). The copy is the existing World copy from PR #19. There is no artwork, and decorative geometry is CSS rules only.

These files are never copied to `dist` and are not deployed. Screenshots and scoring are in `docs/website/development/v01-baseline-and-compositions.md`.

Render after `./build.sh`:

```
node tests/prototypes.mjs
```
