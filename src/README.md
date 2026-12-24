# 頁面開發約定

每頁使用獨立的 `src/pages/<page-key>/`，頁面互不交叉 import；共用 Vue 元件放 `src/components/`，Tailwind 入口及設計 token 放 `src/styles/`。

`src/components/ui/` 是用 Tailwind 工具類別寫版面的元件（學習中心與各教材頁共用）：`Container`、`Hero`、`SectionTitle`、`Card`、`Callout`、`Disclosure`。工具類別全站只產一份，都在 `main.css`：以 `source(none)` 關閉全專案掃描，只掃元件與各頁的 `.vue`，教材內文、`data.js` 與素材編碼不掃；新增子目錄時要補 `@source`。單頁不要另外 `@import "tailwindcss/utilities"`，否則會重複輸出，載入順序也會蓋掉響應式變體。同一長串類別在頁面重複十次以上時，改用 `@layer components` 搭配 `@apply` 收成一個類別（`main.css` 的 `ui-*`、手冊的 `page.css`），HTML 才不會變大。範本註解不會輸出到網頁。`main.css` 裡未分層的規則（`.lab-*`、`p { text-wrap }`、段落行長上限等）優先於工具類別，需要覆蓋時在類別後加 `!`。在 `src/pages.js` 每頁新增一行 `[輸出檔名, Vue 元件路徑, head 模板路徑]`，保留現有網址及 metadata。`Page.vue` 可包覆原有 HTML，但舊腳本不會因 `v-html` 自動執行：互動應以 Vue 元件實作，並確認無 JS 的內容完整。使用 Vue server renderer 預渲染，再由同源 Vite bundle hydrate；`npm run dev` 支援已登記頁面。`npm run build` 在 `dist/` 產生靜態站；首頁鏡像以 build 結果複製確保 byte-identical。從 dist 讀入的資源請使用相對路徑以支援 GitHub Pages 子目錄。

共用 `Hero` 的 `art` 指定主視覺插畫（`learning`／`orca`／`guide`／`claude`／`codex`／`workflow`，見 `components/HeroArt.vue` 與 SPEC HUB-32）；插畫純裝飾，未提供時只呈現橘帶與箭頭。

表格使用原生 HTML 與共用樣式，不另設 Table 元件：

```html
<div class="lab-table" role="region" tabindex="0" aria-label="表格用途">
  <span class="table-scroll-hint" aria-hidden="true">← 左右滑動查看表格 →</span>
  <table><caption class="sr-only">表格標題</caption>
    <thead><tr><th scope="col">項目</th><th scope="col" class="num">數值</th></tr></thead>
    <tbody><tr><td>範例</td><td class="num">42</td></tr></tbody>
  </table>
</div>
```

有可見標題時以 `aria-labelledby` 指向該標題；數字欄加 `.num` 右對齊並使用 tabular-nums。HUB-14 的三欄表使用 `ModelReasoningTable.vue`。

遷移時優先把導覽、Hero、章節標題、三欄模型表和互動轉為共用 Vue 元件；長篇靜態教材可依章拆成受版本控制的 HTML 片段，以 `v-html` 放進章節容器，並保留原有 ID、連結與無 JavaScript 可讀性。`v-html` 僅接受本 repo 自有可信教材，不會執行片段中的 script，也不提供 Vue 互動；含動態控制的內容必須改寫為 Vue 元件或保留經明確驗證的同源互動。樣式放頁面自己的 `page.css`，不得混入共用 token 檔。

## 建置與換頁
`scripts/build.mjs` 產出的 `dist/` 就是正式站：預渲染頁面、sitemap、robots、`.nojekyll` 與 `public/` 資產。每頁只連結全站樣式與自己的 `page.css`；字體由 `scripts/fonts.mjs` 依所有頁面用到的字產生到 `dist/fonts/`（見 `docs/maintaining.md`）。Hero 沒有進場動畫（HUB-15）。跨頁換頁靠 `scripts/navigation-head.mjs` 注入的 speculation rules 與跨文件 view transition，不使用 client router。
