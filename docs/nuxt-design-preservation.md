# #33 Design preservation gate

User requirement: do not damage current design. No redesign, palette/font changes, header/hero redesign, changed copy or page ordering is approved.

- Reference（2026-12 起分兩份，用途不同）：
  - **baseline（parity 與幾何驗收基準）**＝上一個已通過本閘門並上線的版本 `8d8482be5a6112d3164680c860a96f995e8d3a1e`（已含 #68／#72 已審核 CSS）加 `tests/ssg-reference-release.patch`（上次發布後、本次發布前已審核的內容與版面改動）。`tests/ssg-reference-release-check.mjs` 驗證「baseline＋補丁＝HEAD 建置輸入」，不一致即失敗，避免漂移被靜默放行。**下次發布**要把 baseline commit 前移到本次發布 commit（同步改檢查腳本與兩個 workflow），並清空補丁。`tests/ssg-reference-68.mjs` 不再對 baseline 執行，僅留作 #68／#72 審核紀錄。
  - **原始設計（僅作 ssg-visual 對照截圖證據）**＝凍結的遷移前 dev commit `d4d173a834687fba7f9b6d8d5f77937895d94f92`，另外 build 於 `$RUNNER_TEMP/notes-original`，不當 parity 基準；目前重構後的 Vite 不是驗收基準。
  - 原文要求維持：visual compare all six pages at 390, 768, 1280px, Chromium + WebKit, external fonts blocked equally, animation disabled equally。Compare nav/header/hero title/hero band/main/footer geometry (2px rounding allowance), typography/color/display, background and horizontal overflow. Store paired screenshots and machine-readable differences. No blanket acceptance of CSS differences.
- Existing page wrappers (index-page/guide-page/claude-page), page CSS and legacy head CSS retained in route-scoped form. The one intentional interaction change is removing auto hero entrance animation to address flash.
- SSG content parity remains exact for authored content/IDs, links, metadata, images and controls; mirror byte-identical.
- Existing original site's root regression suite retained. New Nuxt scenarios exercise mission tabs, tutorial query, details, Claude image dialog focus, old aliases and redirects, client nav identity.
- This is geometry/style regression, not pixel-perfect proof. Manually review screenshot pairs and real iOS Safari before integration. Any unexplained difference blocks merge.
- Staged build is still pilot, not production. Full source/asset pipeline consolidation and release require separate validated work; do not claim final deployment.

## Screenshot review gate (first run)
36 pairs inspected programmatically: 33 pixel-identical, 3 nonidentical. Chromium 768 homepage had 32.94% changed pixels (incomplete style screenshot); mobile Codex chromium/webkit had 1.39%/1.20% changed pixels, visible extra subtitle. Geometry metrics alone falsely accepted all 36. Fix staged homepage SSR alias, preserve Codex CSS specificity, wait for hydration/fonts/two rAF, add subtitle metrics and screenshot pixel comparison: >0.1% pixels with a channel difference >10 fails; all differences and screenshots retained. This is an explicit rendering-noise allowance, not a redesign allowance. Recheck against immutable original dev reference.
