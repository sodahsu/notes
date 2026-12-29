# 維護者文件

網站的介紹見 [README](../README.md)；內容、互動與視覺的完整契約見 [SPEC.md](../SPEC.md)，修改規則見 [AGENTS.md](../AGENTS.md)。

## 開發與測試

以 Vite + Vue 3 + Tailwind CSS 在建置時預先產生每頁完整的靜態 HTML 到 `dist/`（沒有 JavaScript 也能閱讀），互動由同源打包的 JavaScript hydrate。頁面與共用元件的約定見 [src/README.md](../src/README.md)。

```bash
npm ci            # 安裝相依套件（Node 22）
npm run dev       # 本機開發伺服器 http://127.0.0.1:5173/
npm run build     # 產生 dist/
npm test          # 先建置，再執行 node --test tests/*.test.mjs
PW_CHANNEL=chrome node --test tests/browser-smoke.mjs
PW_CHANNEL=chrome node --test tests/browser-readability.mjs
npm run test:all          # 發布前的完整測試，分組同時跑
npm run test:navigation   # 跨頁導覽、手機寬度與換頁（Chromium＋WebKit，不吃 PW_CHANNEL）
```

未設定 `PW_CHANNEL` 時使用 Playwright 自帶瀏覽器（先執行 `npx playwright install chromium webkit`）。

## 分支與發布

功能修改先開 Issue，使用功能分支及 PR 至 `dev`；通過測試與人工驗收後，才依核准流程發布至 `main`。不要直接推送正式站，也不要把尚未驗證的項目標為完成。只有推送 `main` 會觸發 CI 與 GitHub Pages 部署，品質閘門與回復方式見 [本機驗證與發布品質閘門](ci-release.md)。

## 搜尋與分享資料

- `seo-pages.json` 是唯一資料來源：正式頁清冊、鏡像與轉址頁、分享圖文字、結構化資料的名稱與對象、`llms.txt` 的教材清單。
- 各頁的 title 與 description 寫在 `src/pages/<page>/head.html`；Open Graph 圖片中繼資料與 JSON-LD 由 `scripts/seo.mjs` 在建置時補上，sitemap、robots 與 `llms.txt` 由 `scripts/build.mjs` 產生。
- 分享圖在 `public/og/`。插畫（`HeroArt.vue`）、頁名或副標改動後，手動執行 `node scripts/og-images.mjs`（本機可加 `PW_CHANNEL=chrome`），看過圖片再提交；圖片用網站自己的字體，在哪台電腦重跑都一樣。
- 舊網址 https://sodahsu.github.io/notes/luna-ultracode-guide.html 是轉址頁，導向 Codex 模型與派工的對應章節。
- 正式索引與 Search Console 驗證另由 #30 追蹤；GitHub Pages 專案路徑下的 `robots.txt` 不能取代網域根目錄設定。
- 網域根目錄的 https://sodahsu.github.io/llms.txt 由另一個 repo [sodahsu/sodahsu.github.io](https://github.com/sodahsu/sodahsu.github.io) 提供，只放簡介與連結；教材說明以 `/notes/llms.txt` 為準。教材改名、搬網址或增減專題時兩邊一起改；兩份都不能宣稱任何 AI 服務一定會讀取。

## 視覺與字體

完整規定見 SPEC HUB-06。色票：紙面 `#E4E4E2`、卡片與表格底 `#F4F4F2`、主文字 `#111111`、次要文字 `#4A4A48`、弱分隔線 `#C4C4C1`、大面積橘紅 `#FF4A1C`（不作小字顏色）、小字橘色 `#A82C0C`。全站直角、無陰影、無漸層。

全站用同一套字體：[Maple Mono](https://font.subf.dev/en/) 8.0 beta 4 的繁體中文版（SIL OFL-1.1，授權文字在 `public/fonts/LICENSE.txt`）。

- 原檔在 `src/fonts/`，由 `scripts/make-fonts.py` 產生；為了當內文做了哪些調整、怎麼重跑，寫在該檔開頭。8.0 正式版釋出後，換掉來源重跑一次即可。
- 每個字重建置成兩個檔：首屏字預載，其餘字（檔名帶 `-rest`）用到才下載。首屏字由 `scripts/fonts.mjs` 從每頁開頭的可見字推算，字數由 `OPENING` 控制；兩份一起預載時，慢速手機上的大標要多等兩秒。首屏字用 `font-display: fallback`，其餘字用 `swap`：其餘字若也用 `fallback`，它下載時同字重的首屏字會跟著空白，晚到超過 3 秒整次都停在系統字體。
- 建置時 `scripts/fonts.mjs` 只留頁面用到的字，改文案不必另外處理字體。原檔沒有的字（例如表情符號）會用讀者電腦的字體顯示；其他字漏掉時，`tests/browser-readability.mjs` 會失敗。
- 樣式裡的字體名稱是 `Notes Maple`，不叫 Maple Mono：電腦裝過同名字體時，Safari 會混用電腦裡那份。

字體與本站程式都由本站提供。第三方資源只有 GA4（SPEC HUB-06）：`src/analytics.js` 只在正式站於頁面載入完、閒置時載入 `gtag.js`，本機、預覽、測試與自動瀏覽器不載入；除此之外不得加入其他第三方資源。

## 安全內容的宣稱界線

安全指示與 Skill 只能提醒，不能保證觸發或阻擋資料傳輸。ZIP 結構檢查和在 Claude Desktop 實際匯入、觸發是不同的驗收項目；沒有實機測過，不得寫成防護已生效。

## 檔案結構

- `src/`：頁面原始碼（Vue 元件、Tailwind token、頁面登記）。`dist/` 是建置產物，也是正式站的全部內容；網址裡的 `.html` 就是從這裡來的，版本庫不放。
- 要退回前一版：用 `git revert` 還原該次發布到 `main` 的合併，再讓 Deploy Pages 重跑。
- `scripts/`：建置與檢查腳本；`tests/`：驗證。

官方資源：[Claude](https://claude.com/) · [Orca](https://orca.dev/docs) · [OpenSpec](https://github.com/Fission-AI/OpenSpec) · [OpenAI 開發文件](https://developers.openai.com/)
