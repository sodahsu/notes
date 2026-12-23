# Tasks

- [x] `scripts/build.mjs` 產出完整站台（sitemap、robots、`.nojekyll`、public 資產、head metadata、首頁鏡像，不含 manifest）
- [x] 樣式隔離與 HUB-15：每頁只載入自己的樣式，輸出時移除橘帶進場動畫；五頁 390／1280px 截圖與舊 Nuxt 產物比對
- [x] 原生換頁：speculation rules 與跨文件 view transition，量測改前改後
- [x] 測試搬到 `tests/`，改驗 `dist/`，保留 Chromium 與 WebKit
- [x] CI 改為單一建置；移除發布補丁閘門；稽核與體積預算改量根目錄與 `dist/`
- [x] 移除 `pilot/nuxt` 與 Nuxt 文件，同步 SPEC、AGENTS、README、CI 文件與 PR 範本
- [ ] 實體 iPhone Safari 與真人試讀：NOT_RUN
- [x] main 發布入口實跑（artifact、deploy、verify-live）：#119 於 2026-12-23 經使用者核准發布，merge `98bc3f0`，Deploy Pages run 51331601370 全部成功（含 verify-live）
- [x] 根目錄舊 HTML 移除：依 #45 以獨立 PR 移除（使用者 2026-12-23 同意不等真人試讀）
