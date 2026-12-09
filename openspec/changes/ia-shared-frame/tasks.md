# Tasks：模型推理協作共用框架

- [ ] 1. `claude-guide.html` 在 `#ch2` 開頭新增 `div.frame-table`（每格原文依 spec 出處表）
- [ ] 2. `codex-models.html` 在 `#models` 章節開頭新增 `div.frame-table`
- [ ] 3. `luna-ultracode-guide.html` 在「先分清楚」章節內新增 `div.frame-table`，精簡重複段落且不刪資訊
- [ ] 4. 三頁 `.frame-table` 樣式只用 HUB-06 色票；表格外層 `overflow-x:auto`，390px 無頁面水平溢出
- [ ] 5. 新增 `tests/ia-structure.test.mjs` 中共用框架斷言：三頁皆有 `.frame-table`、標題固定、表頭順序為模型／推理／協作
- [ ] 6. 逐格核對原文出處章節 id；處理 spec 中的 NEEDS_CONFIRMATION
- [ ] 7. `SPEC.md` 新增 HUB-14
- [ ] 8. 驗證，結果標 PASS／FAIL／NOT_RUN：
  - `node --test tests/*.test.mjs`
  - `node --test tests/browser-smoke.mjs`
  - `node --test tests/browser-readability.mjs`
