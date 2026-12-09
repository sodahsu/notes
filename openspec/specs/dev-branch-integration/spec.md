<!-- status: implemented -->
# dev-branch-integration Specification

## Purpose

規範依據專案政策動態決定整合分支與 PR base，禁止在規格中寫死固定分支名稱以避免副本漂移。本專案採 Preview 整合模式：功能 PR 進 dev，發布時才由 dev 推進 main；本機暫存整合分支 soda 只用於合併前驗證，不取代 dev 作為 PR base。

## Requirements

### Requirement: 依專案政策選擇整合分支

執行代理在建立 task branch、開立 PR 或同步工作區前，SHALL 讀取專案治理設定，判斷該專案的 canonical integration branch。

#### Scenario: Trunk 整合模式專案
- **WHEN** 專案模式為 Trunk 整合（如以 main 為唯一長期分支）
- **THEN** short-lived task branch SHALL 從最新 main 切出
- **AND** PR base SHALL 為 main
- **AND** SHALL NOT 建立長期 develop 分支作為第二真相源

#### Scenario: Preview 整合模式專案
- **WHEN** 專案模式為 Preview 整合（如網站或視覺專案以 dev 預覽、main 發布）
- **THEN** short-lived task branch SHALL 從最新 dev 切出
- **AND** PR base SHALL 為 dev
- **AND** 僅在發布時才由 dev 推進至 main
