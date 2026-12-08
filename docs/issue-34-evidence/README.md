# Issue #34 學習中心實務手冊風格樣張：驗收證據

- `before-*.png`：dev（5079bc8）的 `learning.html`；`after-*.png`：本分支版本。寬度 390／1280／1440，Playwright Chromium 全頁截圖。
- 本機 `node --test tests/*.test.mjs`：35 pass。
- 本機 `tests/browser-smoke.mjs`：6 pass；`tests/browser-readability.mjs`：3 pass（含 1440／1920 版心量測）。
- 水平溢出：320／390／768／1280／1440 皆 scrollWidth = clientWidth。
- 代表讀者人工試讀：NOT_RUN，待使用者確認設計方向。
