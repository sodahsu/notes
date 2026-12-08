# Issue #34 學習中心小幅修正：驗收證據

第一版「實務手冊」目錄列樣張經使用者審閱後判定較難閱讀，已撤回，版面維持原本的卡片設計。本 PR 只保留兩個修正：

1. 「教材使用說明」預設展開
2. 頁尾補上四專題與 Orca 完整手冊連結

- `before-*.png`：dev（5079bc8）；`after-*.png`：本分支。寬度 390／1280／1440，Playwright Chromium 全頁截圖。
- 本機 `node --test tests/*.test.mjs`：35 pass
- 本機 `tests/browser-smoke.mjs`：6 pass；`tests/browser-readability.mjs`：3 pass
- 代表讀者人工試讀：NOT_RUN
