# Tasks：長教材章節分組

- [ ] 1. `guide.html` 目錄依規格分成三組，加上組標題
- [ ] 2. `guide.html` 15 個 h2 改為短標籤，原句移為副標（沿用頁面既有副標樣式，沒有則新增一個 class，顏色依 HUB-06）
- [ ] 3. `claude-guide.html` 章節索引依規格分成五組；以精準字串替換修改，不重寫整檔、不動內嵌素材
- [ ] 4. 新增 `tests/ia-structure.test.mjs` 中分組斷言：三組與五組各章恰出現一次、id 不變、原句逐字保留
- [ ] 5. `SPEC.md` 新增 HUB-12（章節分組），並依 §8.2 更新受影響的章節契約表
- [ ] 6. 驗證：`node --test tests/*.test.mjs`、`node --test tests/browser-smoke.mjs`、`node --test tests/browser-readability.mjs`，結果標 PASS／FAIL／NOT_RUN
