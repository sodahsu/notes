# Tasks

- [x] 盤點 main/dev workflow triggers 與既有部署依賴
- [x] 記錄分支保護 API 403 / rulesets 空清單的限制
- [x] 建立四本柱與 #85
- [x] 依 repo OpenSpec-first 完整流程確認四本柱後的實作核准
- [x] 調整五份 workflow，建立唯一 main push 入口及完整 success-only deployment gate
- [x] 同步 SPEC、AGENTS、README、PR template、baseline 文件與現有治理引用
- [x] 新增觸發條件與 gate dependency 正負向測試；原測試不刪減
- [x] 執行本機驗證及記錄 commit/命令/結果（PR #86，27/27 步驟 exit 0）
- [x] 開 PR → dev；檢查 required checks 相容性（main/dev branch summary 未啟用保護，required checks 空）
- [x] 人工核准合併 PR #86 至 dev（69787764904f184b8d427b91995f92273193a5cd）
- [x] 記錄正式發布驗收延後：依使用者明確指示暫不發布 main；#85 繼續追蹤 main Actions、artifact transfer、verify-live，均 NOT_RUN
- [x] 依已取得的本機與靜態契約證據建立 dev 整合 attestation；執行 archive

## 未發布驗收（不列入 dev 整合完成宣告）

- main push 的實際 Actions run、所有 reusable gate 與 artifact transfer、正式 Pages 部署及 verify-live：NOT_RUN（尚未核准發布）。
- 須在另行核准的 release 中驗證；#85 保持開啟。不以本機測試代替正式發布證據。
