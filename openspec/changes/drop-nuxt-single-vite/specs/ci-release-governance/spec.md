## MODIFIED Requirements

### Requirement: 品質閘門先於部署
發布 SHALL 只建置一次，並等待 Node、Chromium／WebKit 瀏覽器測試、SEO、依賴稽核與體積預算全部成功；部署 SHALL 使用驗證過的同一份 `dist/`，且保留線上驗證。

#### Scenario: 任一閘門未成功
- **WHEN** 任一必要 gate failure、cancel 或 skip
- **THEN** SHALL NOT 執行正式 Pages deploy

#### Scenario: 全部閘門成功
- **WHEN** 必要 gate 均成功
- **THEN** 才可部署同一份已驗證產物並執行 verify-live

#### Scenario: 下游工作重新建置
- **WHEN** 建置以外的 workflow 自行執行建置
- **THEN** 發布流程契約測試 SHALL 失敗
