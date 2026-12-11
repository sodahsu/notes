# MODIFIED Requirements

### Requirement: Stable first render (HUB-15)
每頁靜態 HTML MUST 在 head 載入共用與頁面 CSS，保持原 cascade 與同源相對路徑。首屏 Hero MUST 不自動重播入場動畫，保留 hover 和 reduced motion；文件 canvas MUST 為 #E4E4E2。

#### Scenario: Cold navigation
- **WHEN** 使用者切換教材，CSS 尚未快取或 JavaScript 未執行
- **THEN** 首屏呈現完整樣式及 Hero；不依賴 hydration 才顯示內容，首頁與相容鏡像一致。
