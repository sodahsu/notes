## 本次變更

說明訪客第一眼看到什麼、下一個操作是什麼、原有完整手冊是否仍可使用。

## 規格同步檢查（必填）

- [ ] 已讀取 `SPEC.md` 並確認是否影響 `WEB / ROLE / TUTORIAL / PLAN / FLOW / WATCH / SAFE` 契約
- [ ] 規格有影響：已在**本 PR** 同步修改 `SPEC.md`；或規格無影響，以下說明理由
- [ ] 短首頁 `index.html` 與相容入口 HTML 逐字一致；`guide.html` 完整手冊保留
- [ ] README 與網站公開承諾、章節入口同步（若適用）
- [ ] 新增／修改角色、導覽、首頁任務案例或學習路徑時，`SPEC.md`、README 與 Node／Chromium 測試已同步更新
- [ ] 首頁維持一個主題／三個情境／可展開成果；短 Prompt、核准界線與完整教學連結正確
- [ ] 互動教學的案例、步驟與 Prompt 對齊 `tutorial-contract`；已驗證前進／返回、完成標記、案例切換、鍵盤操作與複製失敗回退
- [ ] Quickstart 區分文件／需求工作與程式／介面工作；未要求 PM／SA 為唯讀分析建立 Worktree
- [ ] 不把 AI 推論當成已批准的業務規格；所有重要決策皆列負責人與來源
- [ ] Heartbeat／Watchdog／Recovery 的描述已區分 Orca 原生功能、官方未承諾能力與團隊建議，並附官方文件來源（若本次有影響）

規格無影響的原因（若適用）：＿＿＿

## 驗證證據

- 本機驗證 commit SHA：＿＿＿；指令、結果與證據（PASS／FAIL／NOT_RUN／BLOCKED）：＿＿＿
- `npm ci && npm run build`、`node --test tests/*.test.mjs`、`node --test tests/browser-smoke.mjs`、`node --test tests/browser-readability.mjs`：＿＿＿
- Nuxt frozen install/build/test、release patch/parity/visual、SEO、audit/size（依變更範圍，未執行說明原因）：＿＿＿
- GitHub Actions：PR 不觸發 CI（過渡期間可能仍使用舊設定）；正式發布 main push 才執行，附發布 run 證據。未執行不可標 PASS。
- 短首頁情境切換／成果展開／複製與回退／舊深連結轉送／手冊角色、教學與問題切換：PASS／FAIL／NOT_RUN／BLOCKED
- Desktop／Mobile：PASS／FAIL／NOT_RUN／BLOCKED
- 官網功能來源與人工審查：PASS／FAIL／NOT_RUN／BLOCKED

## 風險與待決策

列出未確認的業務規則、產品版本差異、權限或相依 PR。
