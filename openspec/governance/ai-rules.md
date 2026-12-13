<!-- OPENSPEC-GOVERNANCE-START -->
## OpenSpec-first 交付流程（強制）

順序固定：讀專案 policy → fresh fetch → 從 canonical integration branch 開 task branch → 寫 OpenSpec → 對話中計畫確認 → implementation → 開 PR 到 canonical PR base → 核准 → merge → archive。

- **分級（依 diff 內容）**：命中下列任一類走完整流程——hook 腳本或接線；settings 的 permissions／hooks／env 或扇出邏輯；跨 ≥2 repo；資料契約／schema；刪除或改名 capability／skill／agent／command；直接改 `openspec/specs/**`；交付／分支／合併／核准規則本身。其餘走輕量流程：不建 change 目錄，對話 ≤3 行說明意圖，PR 描述填 `Tier: light`／`Intent`／`Verification`／`Rollback`；實作中命中完整類別即停下升級。
- **豁免**：typo、純文件敘述、rename、依賴更新、純註解、純測試、production hotfix（hotfix 事後補 OpenSpec）。豁免連輕量四欄也免；豁免命中完整類別時完整類別優先。
- **判不出**：鄰近 hook／settings／跨 repo／schema 路徑走完整，其餘走輕量並在 `Intent` 註明。
- **雙重檢查點**（實作前檢查點只適用完整流程，合併前檢查點兩級相同）：
  - **實作前**：四本柱產出物（proposal / specs / design / tasks）寫完後，在對話中呈現計畫、取得使用者明確同意才能開始寫 production code。接手實作的 session 若不同，SHALL 重新確認。
  - **合併前**：implementation 完成後開 PR（spec 與 code 一起送審），回報 PR 後停下；只有使用者在當前 session 針對該 PR 明確指示合併才能 merge。要求跑某個流程的廣泛指令不算合併指示，PR 上不需留核准標記。
- **範疇約束**：實作中發現 scope 外問題記在 PR 或待辦佇列，不順手修；若需調整 scope，先更新 OpenSpec 再繼續寫 code。
- **治理資產位置**：OpenSpec-owned 治理內容放在 `openspec/`；`AGENTS.md` 或 `CLAUDE.md`、`.gitignore`、`.specgov/attestations/` 與 `scripts/openspec-archive-check.sh` 只作為 repository-level 整合入口、證據儲存或 wrapper。
- **歸檔規範**：PR 合併後必須執行 `openspec archive <change-name>`，將 spec delta 併回 `openspec/specs/` 並進入版控。
<!-- OPENSPEC-GOVERNANCE-END -->
