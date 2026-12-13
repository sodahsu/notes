# Tasks：任務導向入口

- [x] 1. `learning.html` 在工具卡前新增「我想做什麼」區塊與四個入口：使用 `a.task-card`，不得用 `article.card`；顏色依 HUB-06
- [x] 2. 確認四個目標 id 在 `soda` 上存在
- [x] 3. 新增 `tests/ia-task-entry.test.mjs`：從 `hub-task-entry-contract` 讀取，斷言入口順序、位置在工具卡前、目標檔案與 id 存在、不使用 `article.card`
- [x] 4. `SPEC.md` 新增 `hub-task-entry-contract` 表與 HUB-13；README 學習方式段落若與入口矛盾則同步
- [x] 4a. 內容核對：四句情境對照目標章節內容與 HUB-05、HUB-08 語氣
- [x] 5. 驗證：`node --test tests/*.test.mjs`、`node --test tests/browser-smoke.mjs`、`node --test tests/browser-readability.mjs`，結果標 PASS／FAIL／NOT_RUN
