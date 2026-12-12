# #33 CI evidence

- Head `c8dd594` / run 48769598656: existing guide/spec CI PASS.
- Run 48769598623: frozen dependency install after bootstrap, Nuxt generate/stage, SSG metadata and URL assertions PASS. Browser aggregate FAIL: page crashed on same-tab full document navigation to Luna `?sample=1#tasks-title`, after history back. Exact engine not logged; six screenshot files were uploaded; cause unknown.
- Lockfile artifact 16514186508, SHA-256 of extracted YAML `046e7e6e5b8e05a7d2adad859789dc0e69367f5982798550f98328223e1b14db`. Next CI recovers that exact artifact (no new resolution), temporarily prints prefixed lockfile lines to support committing it via connector. Remove temporary recovery/logging after commit.
- Split browser test cases by engine/viewport, use independent browser instances, wait for history navigation to settle, preserve the previously failing same-tab navigation assertion, add fresh-context direct entry/reload and traces. No failure is treated as PASS; physical iOS Safari and pixel parity remain NOT_RUN.

## Second run 48771527985
- Existing CI PASS; exact artifact hash check, frozen install, generate, stage, metadata test PASS. All four browser tests fail after successful internal transitions and history assertions. Chromium: query stripped during same-tab load; WebKit: crash in same operation. Downloaded trace confirms actual HTTP 200 to Luna query URL, chromium ends at bare path; SSR payload.path is query-less. WebKit network records the request but renderer crashes. Nuxt upstream reports #35355 and #36429 explain a matching deferred-route hydration mechanism, not proof of the crash's sole cause.
- Commit exact first-run pnpm-lock.yaml reconstructed from prefixed CI log, 6182 lines/207449 bytes, expected SHA-256 046e7e6e5b8e05a7d2adad859789dc0e69367f5982798550f98328223e1b14db verified by CI (and downloaded artifact locally). Temporary recovery/logging removed. CI hashes before frozen install.
- Add narrow client plugin (order -25) between payload revival and router; only same pathname of two query-independent SSG lessons. Keep all previous failing scenarios, add assertions that hydration never strips the actual URL. Third run required. Physical iOS and visual parity remain NOT_RUN.

## Third run 48777471344
- Existing CI, lockfile SHA-256/frozen install, generate/stage, SSG assertions PASS. All four browser aggregates fail: Chromium query retained but hash duplicated; WebKit same-tab crash persists. Fresh/no-JS cases were not reached; no PASS claimed.
- Inspected pinned Nuxt v4.6.3 source (`packages/nuxt/src/pages/runtime/plugins/router.ts`): `createCurrentLocation` unconditionally appends browser hash, explaining duplicate hash with previous plugin. `hasDeferredRoute` requires a truthy payload.path. For exact matching query-independent pilot paths only, temporarily omit payload.path until app:beforeMount; no manual URL assembly, no history manipulation. Source: https://github.com/nuxt/nuxt/blob/v4.6.3/packages/nuxt/src/pages/runtime/plugins/router.ts . This remains an internal, version-specific workaround, not an upstream fix. WebKit crash cause not proven.
- Fourth iteration: separate internal, same-tab, query-only, hash-only, combined, and no-JS tests for each engine/viewport (24 browser cases + SSG), preserve previous failing sequence, wait on onNuxtReady instead of layout mounted, collect individual traces. Exact query/hash preservation after hydrate/reload and no intermediate rewrite are required. Fourth CI required.

## Fourth run 48781700148
- 23/25 PASS. All 12 Chromium cases, SSG metadata, WebKit internal routing, fresh query/hash/combined+reload and no-JS pass on desktop/mobile viewports. Both WebKit same-tab history+full navigation tests with intercepted 100ms asset delays crash at page.goto; crash reports prior learning.html URL. The previous hash duplication is resolved in observed cases. No claim of root cause or physical Safari PASS.
- Fifth iteration adds four WebKit controls: identical sequence with normal local requests and with 100ms delay delivered by the HTTP server, without Playwright intercepting local traffic. External resources remain blocked. Original two failing cases remain mandatory. This distinguishes actual network latency from harness-specific interception; do not waive failures without evidence.

## SSG parity preflight
- PR #54 baseline-to-baseline comparison passed in CI 48782188520 (all 7 entries); existing guide and browser tests also passed. Reuse the exact comparator in pilot CI to compare actual staged Nuxt output with original dist, even if navigation fails. Framework-only IDs may differ; report actual differences first, review narrowly justified exceptions before accepting. This is not visual or behavior parity.

## Paint continuity gate
- Add four independent rAF renderability checks (Chromium/WebKit × desktop/mobile), using actual server-side 150ms asset latency and no local request interception. Sample persistent nav identity, renderable heading and hero band, canvas color and animation state across both route transitions; retain frame JSON, traces and screenshots. This detects missing renderable DOM/CSS states, not all composited visual flashes. Physical Safari and manual pixel review remain necessary. All previous failure cases retained.

## Fifth and latest CI (48782355072, 48782865030)
- Fifth: 23/29 PASS; all six WebKit same-tab cases crash, including without interception and with HTTP-server latency. Local interception alone is not the cause.
- Latest: syntax error in newly added frame test (extra closing parenthesis); suite did not execute. Actual SSG parity artifact 16521852669 reviewed: exact main text, headings, links, images, controls, metadata; differences only original app vs Nuxt framework IDs, and auto aria-current on learning wordmark. Preserve all authored IDs; record only framework container IDs separately; custom wordmark link preserves semantic parity.
- Pinned Playwright 1.56.1 matches upstream issue https://github.com/microsoft/playwright/issues/43949 : WebKit 2215 crash following history state and subsequent full navigation; issue triage confirms 1.57.0 fixes its reproduction. Upgrade only pilot Playwright/core to 1.57.0 (lockfile version + published integrity, frozen install required). This is a hypothesis for Notes, not a proven fix. Keep all six failure cases and paint checks. New CI syntax gate; log lock hash and assert frozen install does not change committed lock. Existing root Playwright version unchanged. No full migration or real Safari claim.

## Upgraded browser CI 48783652281
- All 33/33 tests PASS; no fail/skip. All six former WebKit history/same-tab cases pass with Playwright 1.57.0; all four paint-continuity tests pass. Frozen install, syntax gate and SSG generate PASS. Evidence artifact 16522228985. This supports the runner-version hypothesis; it is not physical Safari certification.
- Overall job FAIL only because parity script imported root Playwright 1.56.1 while the job installed 1.57.0 browsers; comparator could not launch Chromium (NOT_RUN, not content regression). Resolve Playwright from explicit pilot package.json in pilot CI; retain root default for baseline. Rerun all gates. Native shared-source refactor may be prepared separately but not merged before Phase B review.

## Phase B and shared-source regression
- PR #53 head 32ee691: runs 48784209729 and 48784209734 SUCCESS, including all 33 tests, SSG parity and existing regression suite. Physical Safari/visual review remains pending.
- PR #55 head e59d73d: Nuxt run 48784460287 SUCCESS (shared-source contract and staged parity included); root browser job SUCCESS. Root spec job 149981187100 FAIL: six NextTopic and one task-entry regex checks read empty arrays after SiteLink component SSR slot boundaries/attribute ordering changed. Fix comparators narrowly for Vue SSR markers and attribute order, retain exact link text/target/count/order checks, and add positive/negative fixtures. Root browser behavior and Nuxt output already passed, but the full root suite must pass again. No site behavior changes in this repair.

## All-lessons first run
- Parent #56 48785781716 and 48785781725 PASS, 42/42 and exact seven-entry parity. #55 root prior run had one verify-live timeout, not reproduced on #56.
- #57 first run 48786865846: generate/stage and navigation PASS; parity FAIL, visual in progress at inspection. Root 48786865825 spec failure in three source-path checks (index copy/legacy forwarding and guide navigation), because implementation moved to Content.vue. Keep checks, point to new actual source. Freeze reference build to pre-migration dev d4d173a, separately built under RUNNER_TEMP; do not compare only against co-modified source. Further differences must be inspected, not waived.

- Completed first full run: 54/54 tests PASS; HTML parity fails only index/mirror (blank SSR shell with no title, content or metadata, verified artifact 16522987788). 36 geometry/style cases PASS but pixel inspection of the downloaded artifact shows 3 screenshot differences (33 identical); Chromium 768 home screenshot 32.94% different, Codex 390 Chromium/WebKit extra subtitle 1.39%/1.20%. Do not accept. Explicitly prerender the home SSR alias, stage it byte-identically as index + mirror, fail fast on missing h1/main/canonical; add no-JS all-route tests. Preserve Codex selector specificity; screenshot readiness and pixel checks now mandatory. No actual visual pass claim until rerun.

## Full migration green and standalone candidate
- #57 dcb6b8e: runs 48787678165 and 48787678158 SUCCESS. 56/56 navigation/SSG tests, 7/7 authored HTML parity against immutable dev, mirror identical, all 36 pixel/geometry cases pass the configured threshold. Real Safari/manual reader review remains pending.
- #58 66d62ca: run 48788003515 SUCCESS. Independent release verifier imported here with its tests, maintaining default Vite behavior.
- This follow-up removes Vite dist from candidate staging; copies only versioned public assets and validated Nuxt SSR/chunks, records byte hashes and tests HTTP serving. CI uploads artifact only after gates; no deployment change. New head NOT_RUN.

## Inline navigation follow-up
Inspected the actual green #59 static candidate ZIP (artifact 16523124603): Codex dispatch contains two live relative cross-page anchors rather than the shared SiteLink. They bypass Nuxt client routing on normal clicks; replace only those anchors, preserving text/URL/CSS/no-JS semantics. Add desktop/mobile Chromium/WebKit document identity and navigation regression cases and no-JS fallbacks. The local environment's Chromium blocks loopback requests (ERR_BLOCKED_BY_ADMINISTRATOR); browser reproduction here NOT_RUN. New PR CI pending. This finding is distinct from the reported live flash, which may still be from the previously deployed Vite site.

## Navigation intent prefetch
The custom NuxtLink slot in PilotLink preserved authored aria-current, but had no prefetch handlers. Nuxt v4 custom slots require explicit prefetch wiring (https://nuxt.com/docs/4.x/api/components/nuxt-link). Use slot shouldPrefetch/prefetch on pointerenter, focus, and passive touchstart; no animation, style, SSR markup, or URL changes. Two browser tests verify a destination-specific module arrives before click, document identity remains, and errors are absent. This is an identified optimization, not a proven cause of the user's visual residue. CI NOT_RUN at submission; no physical Safari claim.

## 發布閘門 baseline 改用上一個已發布版本
- 起因：Deploy Pages run 48924116857 在「Verify original content and design」失敗；凍結的 d4d173a 是 Nuxt 遷移前結構，套不上 8d8482b..899838f 的刻意內容與版面改動，ssg-parity 回報 index／orca 鏡像 links 與 learning mainText 差異。
- 做法（使用者已核准）：parity／visual 的 baseline 改為 `8d8482b`（#72 已通過此閘門並上線）加 `tests/ssg-reference-release.patch`；d4d173a 另外 build，只當 ssg-visual 的原始設計截圖證據。`tests/ssg-reference-release-check.mjs` 在兩個 workflow 先跑，補丁與 HEAD 建置輸入不一致即失敗。閘門門檻（像素 <0.1%、geometry 2px）與測試皆未改動。
- Nuxt 端同步：`pilot/nuxt/app/layouts/default.vue` index footer 官方連結仍寫死 `www.onorca.dev`，改為與 src 一致的 `orca.dev`。
- 下次發布：baseline 前移到本次發布 commit，清空補丁。
- 本機重現結果見 worker 回報；GitHub Actions 新 run 尚未執行（NOT_RUN）。
