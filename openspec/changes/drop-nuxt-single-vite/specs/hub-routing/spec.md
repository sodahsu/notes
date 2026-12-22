## ADDED Requirements

### Requirement: 原生多頁換頁不閃白
站點 SHALL 以一般多頁導覽換頁，不使用 client router；每頁樣式 SHALL 在 `<head>` 載入且只含全站樣式與該頁樣式。換頁增強 SHALL 只用瀏覽器原生能力，不支援時退回一般換頁。

#### Scenario: 支援原生換頁能力
- **WHEN** 使用者在支援的瀏覽器滑入或按下站內相對連結並前往該頁
- **THEN** 瀏覽器可依 speculation rules 預先載入，新頁從第一個可繪製畫格起即有樣式、導覽與標題

#### Scenario: 使用者要求減少動態
- **WHEN** `prefers-reduced-motion: reduce`
- **THEN** SHALL NOT 執行 view transition

#### Scenario: 不支援或停用 JavaScript
- **WHEN** 瀏覽器不支援上述能力或停用 JavaScript
- **THEN** 連結仍以一般換頁到達相同網址與錨點，內容完整可讀
