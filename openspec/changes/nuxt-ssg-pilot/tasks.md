# Tasks

- [x] 盤點現行技術棧及試點 URL，建立 ADR
- [x] 提交 Nuxt scaffold、兩頁 adapter、共用 layout、NuxtLink、靜態生成與 CI
- [x] 真實 pnpm install/generate，提交 lockfile 並改為 frozen-only
- [x] 驗證 query/hash hydration 相容性修正：#33 歷史留言及 #86 exact head 的本機 106/106 Nuxt tests，navigation.test.mjs 包含 Chromium/WebKit query/hash/history/reload、persistent shell。
- [x] 自動 Chromium/WebKit 與視覺比對：#57/#65/#73 歷史證據；#86 本機 Nuxt 106/106、7 HTML parity、36 visual comparisons PASS。此項不代表真人視覺審查或實體 iOS。
- [ ] 人工視覺試讀與實體 iPhone Safari：NOT_RUN；Playwright WebKit 不等於實機 Safari。
- [x] Phase B 後全站遷移、standalone artifact 及 SEO P0：#57/#59/#60、#50/#67 已交付；現行六個 Nuxt page components、七個入口、stage.mjs 不依賴 Vite dist；#75/#76 SEO 建置與正式上線有歷史證據（#33 留言）。根目錄 npm 基線保留、lint/typecheck 不適用為 2026-12-13 已核准裁示。Nuxt 4.6.4 已在 dev；#77 與後續效能修正有依賴稽核、size budget、Lighthouse 基線。
- [x] 既往正式上線人工核准：#50/#67 發布核准及 #33 留言；#76 已發布 SEO。本次不發新版。
- [ ] 最新 dev 的完整 Nuxt/SEO/audit/visual 及 main-only release runtime、artifact/deploy/verify-live：#84 更新後未重跑完整 Nuxt；待獨立發布核准及 #85 驗收，不視為目前版本已上線。
- [ ] 正式索引／Search Console 及 field CWV：#30 與 #33 追蹤；未實測，不宣稱效能或索引改善。

## 2026-12-13 清查
dev e31791f。原始 pilot 已擴大為正式全站 Nuxt 靜態發布架構；proposal/design/spec 保留原始範圍作歷史依據，現行契約以 SPEC.md、#33、#85 為準。不把舊試點規格覆蓋現行路由。不關 #33，不歸檔尚有未驗收項目的 Change。
