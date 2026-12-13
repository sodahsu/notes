<!-- status: implemented -->
# ci-release-governance Specification

## Purpose

規範 AI Learning Hub 的 main-only 自動 CI 與正式發布品質閘門：開發與 PR 以本機證據驗收，人工核准推進 main 後才啟動完整 CI，所有必要閘門成功才允許部署，並保留線上驗證。此規格描述已整合至 dev 的實作，main 實際發布驗收另由 #85 追蹤。

## Requirements

### Requirement: 僅 main push 啟動自動 CI
專案 SHALL 只允許 main push 啟動自動 GitHub Actions；其他 workflow 僅作 main 發布入口呼叫的 reusable workflow。

#### Scenario: 開發與審查不觸發
- **WHEN** push feature/dev、開啟或更新指向 dev/main 的 PR、合併 dev，或到達原定期排程時間
- **THEN** SHALL NOT 啟動新的自動 CI workflow

#### Scenario: 正式發布
- **WHEN** 人工核准後推進 main
- **THEN** SHALL 啟動完整 release quality gates

### Requirement: 品質閘門先於部署
發布 SHALL 等待原有 Node、Chromium、SEO、依賴稽核、體積及 Nuxt 靜態候選驗證全部成功，且保留線上驗證。

#### Scenario: 任一閘門未成功
- **WHEN** 任一必要 gate failure、cancel 或 skip
- **THEN** SHALL NOT 執行正式 Pages deploy

#### Scenario: 全部閘門成功
- **WHEN** 必要 gate 均成功
- **THEN** 才可部署並執行 verify-live

### Requirement: 本機驗證與人工發布核准
PR SHALL 附真實本機測試結果、commit 與未執行項；未核准 SHALL NOT 推進 main。參照 SPEC WEB-06、HUB-07、SEO-03。

#### Scenario: 本機測試未執行
- **WHEN** 無環境或權限執行測試
- **THEN** 標 NOT_RUN/BLOCKED 並交代原因，不宣稱通過

#### Scenario: 分支保護未知
- **WHEN** 無法讀取 required checks
- **THEN** 發布前需由管理者核對，不擅改保護或假設無限制
