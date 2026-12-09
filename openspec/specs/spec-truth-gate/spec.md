<!-- status: implemented -->
# spec-truth-gate Specification

## Purpose

建立規格真實度守門機制：判定對 `openspec/specs/**` 的變更是否有對應且新鮮的驗證證明（Verification Attestation），並防範直接修改主規格或驗證後程式碼偷跑。

## Requirements

### Requirement: Direct spec modification detection

系統 SHALL 偵測 PR 或 commit 是否直接修改 `openspec/specs/**`，並判定該修改是否對應到已 archive 且 verdict=pass 的 Change。

#### Scenario: 未經 change 直接修改 spec
- **WHEN** PR 修改了 `openspec/specs/**`，但無對應且已驗證 pass 的 archived change
- **THEN** 檢查 SHALL 標記為 direct-edit violation

#### Scenario: 透過 change 正常歸檔
- **WHEN** PR 包含 archived change 及其對應 spec 異動，且 attestation 為 pass
- **THEN** 檢查 SHALL NOT 判定為 direct-edit violation

### Requirement: Evidence freshness

系統 SHALL 檢測 attestation 的 `verified_against`（Git commit SHA）到目前 HEAD 之間，是否有 production 程式碼、測試或設定被修改。

#### Scenario: 驗證後程式碼無異動
- **WHEN** `verified_against..HEAD` 之間僅包含文件、.specgov/ 或 archive 本身
- **THEN** attestation SHALL 被判定為 fresh

#### Scenario: 驗證後程式碼遭竄改
- **WHEN** `verified_against..HEAD` 之間包含 production 或測試檔案變更
- **THEN** attestation SHALL 被判定為 stale，需重新驗證

### Requirement: 治理資產與 spec-truth-gate 同版控

spec-truth-gate 的治理規則、說明與專用檢查腳本 SHALL 放在 `openspec/` 下，並與 `AGENTS.md` 或 `CLAUDE.md`、`.gitignore`、`.specgov/attestations/` 及 `scripts/openspec-archive-check.sh` 等 repository-level 整合入口在同一個 branch／PR 中交付。root 入口 SHALL 只負責載入、儲存證據或轉呼叫 `openspec/` 內的 canonical 內容；gate SHALL NOT 依賴 root 入口中的第二份完整治理內容。

#### Scenario: 治理資產與規格一起交付
- **WHEN** 變更調整 spec-truth-gate 的驗證、attestation 或 archive 檢查行為
- **THEN** 相關治理資產 SHALL 與 OpenSpec 一起納入同一個 branch／PR
- **AND** gate SHALL 能從 `openspec/` 讀取 canonical 規則，並依標準路徑找到其所需整合入口或 attestation

#### Scenario: 治理資產缺失或被忽略
- **WHEN** 必要治理資產不存在，或 `.gitignore` 使其無法被版控追蹤
- **THEN** spec-truth-gate SHALL 回報治理資產缺失或追蹤異常
- **AND** SHALL NOT 將缺失資產靜默視為驗證通過

### Requirement: Report-only 標記

spec-truth-gate 在 `AUDIT` mode 期間 SHALL 在 `openspec/project.md` 與 root agent instruction entrypoint 中被標記為 report-only。該標記 SHALL NOT 暗示此 check 會自動封鎖合併。

#### Scenario: report-only 標記與實際行為一致
- **WHEN** spec-truth-gate 以 `AUDIT` mode 被 CI 呼叫（不因 BLOCKED 而使 job 失敗）
- **THEN** `openspec/project.md` 與 root agent instruction entrypoint SHALL 將其標記為 report-only，而非 blocking
