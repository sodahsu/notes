<!-- status: implemented -->
# openspec-first-delivery Specification

## Purpose

規範會改變行為的變更如何交付：先把意圖寫成 OpenSpec，取得使用者同意，才動 production code。
流程由雙重檢查點守門：實作前在對話中取得計畫確認（放行寫 code），合併前在 PR 留下具名核准證據（放行 merge）。

## Requirements

### Requirement: 交付順序固定

會改變行為的變更 SHALL 依 task branch → OpenSpec → 對話中計畫確認 → implementation → PR → 核准 → 併入整合線 → archive 的順序交付，SHALL NOT 跳步或倒序。archive SHALL 視為交付的一環，SHALL NOT 視為選配步驟。

#### Scenario: 變更會改變行為
- **WHEN** 變更屬於 feat、refactor、governance 或架構調整，且會改變可觀察行為
- **THEN** 執行代理 SHALL 從目標倉整合線建立 short-lived task branch
- **AND** SHALL 先完成 OpenSpec proposal、specs、design 與 tasks
- **AND** SHALL NOT 在整合線上直接編輯 production code

#### Scenario: 變更落在豁免類別
- **WHEN** 變更僅為 typo、純文件敘述、rename、依賴更新、純註解、純測試，或緊急 production hotfix，且 diff 未命中完整流程類別
- **THEN** 本流程 SHALL NOT 強制事前套用，輕量流程四欄亦不要求
- **AND** production hotfix SHALL 在故障排除後補齊 OpenSpec 與跳過理由

### Requirement: 依 diff 內容分級交付

變更 SHALL 依 diff 內容分級，SHALL NOT 以「是否會改變行為」的主觀判斷為依據。diff 命中下列任一類 SHALL 走完整流程：hook 腳本或接線；settings 的 permissions／hooks／env 或扇出邏輯；跨 ≥2 repo 或 repo 清單；資料契約或 schema；刪除或改名 capability／skill／agent／command；直接改 `openspec/specs/**`；交付、分支、合併、核准規則本身。其餘非豁免變更 SHALL 走輕量流程：不建 change 目錄、對話中以不超過三行說明意圖、PR 描述填 `Tier: light`、`Intent`、`Verification`、`Rollback`。輕量流程實作中命中完整類別 SHALL 立即停下並升級。合併指示關卡兩級相同。

#### Scenario: 無法判斷分級
- **WHEN** 機械對照後仍無法判斷是否命中完整類別
- **THEN** diff 鄰近 hook、settings、跨 repo、schema 路徑時 SHALL 走完整流程
- **AND** 其餘 SHALL 走輕量流程並在 `Intent` 註明「分級判不出，依規走輕量」

### Requirement: 治理資產與 OpenSpec 同步交付

當變更涉及 OpenSpec 治理時，OpenSpec-owned 規則、模板、說明與專用腳本 SHALL 放在 `openspec/` 下，並 SHALL 與 repository-level 整合入口在同一個 branch／PR 中交付。`AGENTS.md` 或 `CLAUDE.md` SHALL 只保留載入 `openspec/` canonical 內容的短入口；`.specgov/attestations/` SHALL 保留在 gate 約定的標準路徑；`scripts/openspec-archive-check.sh` SHALL 只作為轉呼叫 `openspec/scripts/openspec-archive-check.sh` 的 wrapper。執行代理 SHALL NOT 在 root 入口維護第二份完整治理內容。

#### Scenario: 治理變更需要同步資產
- **WHEN** 變更新增或調整 OpenSpec 的驗證、archive、分支或代理工作流程
- **THEN** 相關 repository-level 資產 SHALL 一併納入同一個 branch／PR
- **AND** OpenSpec SHALL 透過 `openspec/project.md`、`openspec/governance/` 或治理 spec 引用 root 入口的路徑與責任

#### Scenario: 治理資產維持標準路徑
- **WHEN** OpenSpec 治理需要讀取代理規範、Git ignore 規則、attestation 或檢查腳本
- **THEN** SHALL 從 `openspec/` 讀取治理內容，並從 `AGENTS.md` 或 `CLAUDE.md`、`.gitignore`、`.specgov/attestations/` 及 `scripts/` 讀取必要的整合入口
- **AND** SHALL NOT 以 root 入口中的第二份完整內容取代 `openspec/` canonical truth

### Requirement: 實作前需在對話中取得計畫確認

OpenSpec artifact 完成後，執行代理 SHALL 在對話中向使用者呈現計畫重點並取得明確同意，才能開始 implementation。

#### Scenario: OpenSpec 完成等待確認
- **WHEN** task branch 上的 OpenSpec proposal、specs、design 與 tasks 完成
- **THEN** 執行代理 SHALL 呈現計畫重點並等待使用者同意
- **AND** SHALL NOT 在取得同意前開始撰寫 production code

#### Scenario: 接手實作的 session 與前次不同
- **WHEN** 接手實作的 session 不是取得同意的那個 session
- **THEN** 執行代理 SHALL 在當前 session 重新取得使用者同意
- **AND** SHALL NOT 以「先前 session 已同意」推定確認完成

### Requirement: 合併需使用者當下明確指示

執行代理 SHALL 只在執行 merge 的 session 於當前對話中收到使用者針對該 PR 的明確合併指示時，才併入整合線。要求執行某個流程的廣泛指令 SHALL NOT 視為合併指示。PR 上 SHALL NOT 要求核准標記——代理以使用者帳號留言時，標記無法區分決定者。

#### Scenario: PR 審查通過準備合併
- **WHEN** PR 審查通過且測試通過
- **THEN** 執行代理 SHALL 在對話中回報 PR 並停下
- **AND** SHALL 只在使用者針對該 PR 明確指示合併後執行 merge
- **AND** SHALL NOT 以先前 session 的同意或 PR 上既有留言推定合併指示存在

### Requirement: 實作期間 scope 變更回到 OpenSpec

實作內容 SHALL 與 OpenSpec 保持一致。若需調整架構邊界、scope 或驗收準則，SHALL 先更新 OpenSpec 再繼續實作。

#### Scenario: 發現 scope 外問題
- **WHEN** 實作期間發現與本次 scope 無關之問題
- **THEN** SHALL 記錄於 PR 或待辦佇列
- **AND** SHALL NOT 在同一變更中順手修復
