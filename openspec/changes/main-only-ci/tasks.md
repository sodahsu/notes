# Tasks

- [x] 盤點 main/dev workflow triggers 與既有部署依賴
- [x] 記錄分支保護 API 403 / rulesets 空清單的限制
- [x] 建立四本柱與 #85
- [ ] 依 repo OpenSpec-first 完整流程確認四本柱後的實作核准
- [ ] 調整五份 workflow，建立唯一 main push 入口及完整 success-only deployment gate
- [ ] 同步 SPEC、AGENTS、README、PR template、baseline 文件與現有治理引用
- [ ] 新增觸發條件與 gate dependency 正負向測試；原測試不刪減
- [ ] 執行本機驗證及記錄 commit/命令/結果（未執行標 NOT_RUN）
- [ ] 開 PR → dev；檢查 required checks 相容性
- [ ] 人工核准合併及正式發布；驗證 main Actions 和 verify-live
- [ ] 依證據建立 attestation 並 archive（不偽造 PASS）
