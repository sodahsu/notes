# #33 Phase C: native Nuxt migration gate

Status: preparation only. Phase B PR #53 remains the gate; do not merge the native migration until its browser regressions pass and visual review is complete. No public URL change is authorized.

## Verified migration inventory (dev d4d173a)

| Existing URL | Source | Critical preserved behavior |
| --- | --- | --- |
| /notes/ and index.html | src/pages/index/Page.vue + data.js | 3 missions, keyboard tabs, reveal, copy fallback; oldSections/role-* hash forwarded to guide |
| orca-openspec-designer-guide-with-ui.html | build mirror of index.html | byte-identical HTML, same legacy forwarding; retain same canonical and path on hydration |
| guide.html | src/pages/guide/Page.vue, 17 section components, Tutorial/Problems and JSON | 15 chapter contract, 12 roles, 6 problems, 13 tutorial steps; hash expands details, current location nav, mobile TOC, listeners cleaned up |
| claude-guide.html | src/pages/claude-guide/Page.vue, GuideFlow, LibrarySection, AdvancedPanel, QuizPanel, data and fallback | role/case state, step selection, free reading, copy fallback, 15 image assets, dialog focus restoration, download, no-JS fallback, source labels |
| codex-models.html | src/pages/codex-models/Page.vue, PageTop, PageBottom, six content components | content tables, sources, cross-topic nav; custom page top/bottom CSS |
| learning.html | src/pages/learning/Page.vue | 4 task entries, topic links and source descriptions |
| luna-ultracode-guide.html | src/pages/luna-ultracode/Page.vue + raw HTML | original content/sources, IDs and deep link, provisional rating caveat |

## Native migration sequence
1. Preserve root npm/Vite build as reference, generate baseline dist from reviewed dev SHA; use #52 CSS fix once reviewed. Port SEO P0 from #32 after resolving conflicts; do not discard tests.
2. Replace pilot prepare adapter with native app/pages, components and explicit route registry; a single typed topic registry drives nav, metadata and sitemap. Keep raw HTML initially where converting to components might alter content. Separate page-specific CSS and shared Design Tokens; preserve original DOM class hooks and head font contracts.
3. Migrate Codex first (static), then Orca landing/mirror, full guide and Claude (stateful). NuxtLink for approved cross-topic routes; replace native hashchange assumptions with route-aware behavior and preserve expanded detail, scroll and focus. Keep cleanup on unmount. No synthetic model claims.
4. Keep .html URLs and base /notes/. Root and index/mirror must remain equivalent and mirror byte-identical; do not silently replace with /orca or change canonical. Explicit alias/legacy hash behavior requires browser tests.
5. Run SSG parity against reference output: node tests/ssg-parity.mjs dist <candidate-output-dir>. Compare all seven routes with JS disabled: exact normalized main text, headings, IDs, nav, links, image sources/alt, controls, canonical, title, description and OG. Reports include SHA-256 of main text and data images, not their raw contents. Intentional semantic changes require review, not blanket exclusions. Keep existing Node/browser smoke/readability tests, visual comparison and device acceptance. Parity is content/metadata only, not pixel or behavior parity.
6. Move root package to pnpm and native generate only when complete; delete duplicate old pipeline/adapter in final reviewed PR. Deploy workflow remains unchanged until manual approval; rollback to baseline.
   
Open issues: Phase B browser status, visual parity, physical iOS, exact alias hydration, SEO PR #32 conflict. No full migration or release claim.
