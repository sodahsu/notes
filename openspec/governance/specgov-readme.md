# .specgov (Specification Governance)

本目錄存放規格真實驗證的證明資料（Verification Attestation）與稽核中繼資料。

## 結構

- `attestations/<change-id>.json`：每個帶 spec delta 的 Change 驗證結果證明。

## Attestation 規格 (Schema v1)

```json
{
  "schema_version": 1,
  "change_id": "<change-name>",
  "verified_against": "<git-commit-sha>",
  "verdict": "pass",
  "affected_capabilities": ["<capability-name>"],
  "verification_items": [
    {
      "requirement": "<Requirement 標題>",
      "scenario": "<Scenario 標題>",
      "evidence_type": "automated_test",
      "evidence_reference": "測試執行指令或測試檔路徑",
      "result": "pass"
    }
  ]
}
```

- **證據新鮮度（Evidence Freshness）**：`verified_against` 錨定驗證當下的 Git commit SHA。若後續有 production 程式碼變更，Attestation 判定為過期（Stale），必須重新驗證。

## 版控邊界

本說明的 canonical 內容位於 `openspec/governance/specgov-readme.md`。`.specgov/attestations/` 保留在 repository-level 標準路徑供 gate 讀取，`.specgov/README.md` 只作為入口指向本文件。`AGENTS.md` 或 `CLAUDE.md`、`.gitignore` 與 `scripts/openspec-archive-check.sh` SHALL 與相關治理變更在同一個 branch／PR 中交付；root 入口不得承載第二份完整治理內容。
