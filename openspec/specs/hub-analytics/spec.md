# hub-analytics Specification

## Purpose

只統計正式站的瀏覽量，並把第三方腳本限制在 GA4 一個。規範本機、預覽、預先載入與自動瀏覽器都不計入，也不送出使用者輸入的內容。

## Requirements

### Requirement: GA4 是唯一的第三方腳本

正式站 SHALL 由本站程式動態載入 GA4 的 `gtag.js`，且 MUST NOT 載入其他第三方腳本。HTML 原始碼 MUST NOT 含外部 `<script src>`。GA4 MUST 關閉 Google signals 與廣告個人化，MUST NOT 送出使用者輸入的內容或自訂事件。

#### Scenario: 正式站
- **WHEN** 開啟 `https://sodahsu.github.io/notes/` 底下任一頁
- **THEN** load 完、閒置時載入一次 `gtag.js`，沒有其他第三方腳本

#### Scenario: 本機與預覽
- **WHEN** 主機不是 `sodahsu.github.io`，或路徑不在 `/notes` 底下
- **THEN** 不連到 Google，不寫入 Cookie

#### Scenario: 預先載入
- **WHEN** 頁面由 speculation rules 預先載入而讀者尚未開啟
- **THEN** 不載入 GA4，直到 `prerenderingchange`

#### Scenario: 自動瀏覽器
- **WHEN** `navigator.webdriver` 為 true
- **THEN** 不載入 GA4，不連到 Google
