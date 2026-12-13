# Tasks

- [x] 盤點現行技術棧及試點 URL，建立 ADR
- [x] 提交 Nuxt scaffold、兩頁 adapter、共用 layout、NuxtLink、靜態生成與 CI
- [x] 真實 pnpm install/generate，提交 lockfile 並改為 frozen-only
- [x] 驗證 query/hash hydration 相容性修正：#33 歷史留言及 #86 exact head 的本機 106/106 Nuxt tests，navigation.test.mjs 包含 Chromium/WebKit query/hash/history/reload、persistent shell。
- [x] 自動 Chromium/WebKit 與視覺比對：#57/#65/#73 歷史證據；#86 本機 Nuxt 106/106、7 HTML parity、36 visual comparisons PASS。此項不代表真人視覺審查或實體 iOS。
- [ ] 人工視覺試讀與實體 iPhone Safari：NOT_RUN；Playwright WebKit 不等於實機 Safari。
- [x] Phase B 後全站遷移、standalone artifact 及 SEO P0：#57/#59/#60、#50/#67 已交付；現行六個 Nuxt page components、七個入口、stage.mjs 不依賴 Vite dist；#75/#76 SEO 建置與正式上線有歷史證據（#33 留言）。根目錄 npm 基線保留、lint/typecheck 不適用為 2026-12-13 已核准裁示。Nuxt 4.6.4 已在 dev；#77 與後續效能修正有依賴稽核、size budget、Lighthouse 基線。
- [x] 既往正式上線人工核准：#50/#67 發布核准及 #33 留言；#76 已發布 SEO。本次不發新版。
- [x] 最新整合 dev df7412e 的完整本機 Nuxt/SEO/audit/visual：27/27 步驟 exit 0，Nuxt 106/106、SEO 2/2、7 HTML parity、36 visual、10 size budget PASS；Node 76 PASS/1 SKIP（SEO 另行補驗），smoke 6/6、readability 3/3、baseline 3/3。稽核依既有政策 PASS（Nuxt 21 high allowlist、3 moderate），不代表零漏洞。
- [ ] main-only release runtime、artifact/deploy/verify-live：待獨立發布核准及 #85 驗收；本機測試不等於正式發布。
- [ ] 正式索引／Search Console 及 field CWV：#30 與 #33 追蹤；未實測，不宣稱效能或索引改善。

## 2026-12-13 清查
dev e31791f。原始 pilot 已擴大為正式全站 Nuxt 靜態發布架構；proposal/design/spec 保留原始範圍作歷史依據，現行契約以 SPEC.md、#33、#85 為準。不把舊試點規格覆蓋現行路由。不關 #33，不歸檔尚有未驗收項目的 Change。

## 最新整合驗證
2026-12-13（Asia/Taipei），exact dev df7412e8a5accd7d92c6b47e9578d9d063b76d2e，獨立 worktree、Node 22.23.5、pnpm 10.34.9，27 步驟耗時 234.53 秒，全部 exit 0，tracked files clean。總產物 2,657,937 / 3,150,848 bytes。證據與限制回填 #33、#85、#88。未重做真人驗收，未發布 main。
