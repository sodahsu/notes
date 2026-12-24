# 加上 GA4 瀏覽統計

- depends_on：無
- 規格權威：`SPEC.md`（HUB-06、LANDING-04）

## Why

站上沒有任何流量數字，無法知道哪些教材有人看。

使用者 2026-12-25 明確同意加 GA4，並把 README「瀏覽時不會連到第三方服務」改成說明有用 GA 統計瀏覽次數（原話「好加」「你直接處理」「不要停」）。這改掉本站「不載入第三方 JavaScript」的規則：改為只有 GA4 是例外，其他照樣禁止。

## What Changes

- `src/analytics.js` 由本站程式動態載入 `gtag.js`，評估 ID `G-0W97NGQBF3`，和作品集站、lab 共用，以主機名稱區分。
- 只在 `sodahsu.github.io/notes` 載入；load 完、閒置時才載入；prerender 的頁面等啟用才載入。
- 關閉 Google signals 與廣告個人化；不加 Clarity、不加自訂事件。
- README、AGENTS.md、SPEC.md、維護文件改成 GA4 例外。

## 不在範圍

- Clarity、自訂事件、同意橫幅、GA4 後台設定。

## 影響

- 讀者：正式站會寫入 GA 的 `_ga` Cookie，Google 會收到瀏覽資料；GA4 串流的加強型評估若開啟，也會自動記捲動、外部連結點擊等事件。
- 本機、預覽、測試：行為不變。
