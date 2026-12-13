## ADDED Requirements

### Requirement: Pilot static routing
兩個試點路由 MUST 產生同 URL 靜態 HTML，維持 canonical 與原文；無 JS 可讀。其他頁 MUST 保持既有輸出；首頁及鏡像一致。

#### Scenario: Navigation within the pilot
- **WHEN** 從學習中心切到 Luna 再返回（包括 hash 與 history）
- **THEN** 透過客戶端路由切換，不重新請求 document，共用 nav/footer DOM 保留，Hero 無重播動畫。

#### Scenario: Direct entry
- **WHEN** 直接開啟既有 .html URL 或關閉 JS
- **THEN** 頁面完整可讀，原 canonical 不變，不依賴 SPA fallback。
