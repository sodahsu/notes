# #33 Design preservation gate

User requirement: do not damage current design. No redesign, palette/font changes, header/hero redesign, changed copy or page ordering is approved.

- Reference: immutable pre-migration dev commit `d4d173a834687fba7f9b6d8d5f77937895d94f92`, separately built outside workspace; current refactored Vite is not the acceptance reference; visual compare all six pages at 390, 768, 1280px, Chromium + WebKit, external fonts blocked equally, animation disabled equally. Compare nav/header/hero title/hero band/main/footer geometry (2px rounding allowance), typography/color/display, background and horizontal overflow. Store paired screenshots and machine-readable differences. No blanket acceptance of CSS differences.
- Existing page wrappers (index-page/guide-page/claude-page), page CSS and legacy head CSS retained in route-scoped form. The one intentional interaction change is removing auto hero entrance animation to address flash.
- SSG content parity remains exact for authored content/IDs, links, metadata, images and controls; mirror byte-identical.
- Existing original site's root regression suite retained. New Nuxt scenarios exercise mission tabs, tutorial query, details, Claude image dialog focus, old aliases and redirects, client nav identity.
- This is geometry/style regression, not pixel-perfect proof. Manually review screenshot pairs and real iOS Safari before integration. Any unexplained difference blocks merge.
- Staged build is still pilot, not production. Full source/asset pipeline consolidation and release require separate validated work; do not claim final deployment.

## Screenshot review gate (first run)
36 pairs inspected programmatically: 33 pixel-identical, 3 nonidentical. Chromium 768 homepage had 32.94% changed pixels (incomplete style screenshot); mobile Codex chromium/webkit had 1.39%/1.20% changed pixels, visible extra subtitle. Geometry metrics alone falsely accepted all 36. Fix staged homepage SSR alias, preserve Codex CSS specificity, wait for hydration/fonts/two rAF, add subtitle metrics and screenshot pixel comparison: >0.1% pixels with a channel difference >10 fails; all differences and screenshots retained. This is an explicit rendering-noise allowance, not a redesign allowance. Recheck against immutable original dev reference.
