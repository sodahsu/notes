# Tasks：模型推理協作共用框架

- [x] 1. `claude-guide.html` 在 `#ch2` 開頭新增 `div.frame-table`（每格原文依 spec 出處表）
- [x] 2. `codex-models.html` 在 `#models` 章節開頭新增 `div.frame-table`
- [x] 3. `luna-ultracode-guide.html` 在「先分清楚」章節內新增 `div.frame-table`，精簡重複段落且不刪資訊
- [x] 4. 三頁 `.frame-table` 樣式只用 HUB-06 色票；表格外層 `overflow-x:auto`，390px 無頁面水平溢出
- [x] 5. 新增 `tests/ia-shared-frame.test.mjs`（node:test，讀 HTML 字串）斷言：三頁各恰一個 `.frame-table`、標題固定、表頭順序為模型／推理／協作、`tbody` 恰一列；三頁原模型／推理章節 id 仍在；Luna 頁仍含「不是 Luna 的新模型版本」「不表示 Luna 原生支援 Ultra」兩句；`.frame-table` 樣式色值屬 HUB-06 色票或白色；新增區塊不含 `localStorage`、`sessionStorage`、`document.cookie`
- [x] 6. 逐格核對原文出處章節 id；依 P4 核准結果定案兩個 NEEDS_CONFIRMATION 的文字
- [x] 6a. 390px 無頁面水平溢出：以既有 `tests/browser-readability.mjs` 的 RWD 量測覆蓋三頁，結果記入驗證證據（不另寫瀏覽器測試）
- [x] 7. `SPEC.md` 新增 `hub-frame-contract` 表與 HUB-14；測試從表讀取頁面清單
- [x] 7a. 內容核對：九格逐格比對出處原文，確認沒有新增宣稱，HUB-03 的區分在表格內可見
- [x] 8. 驗證，結果標 PASS／FAIL／NOT_RUN：
  - `node --test tests/*.test.mjs`
  - `node --test tests/browser-smoke.mjs`
  - `node --test tests/browser-readability.mjs`
