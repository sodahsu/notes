# Issue #22：自由閱讀版面驗收證據

本目錄保存 2026-12-02 本機 Chromium 141.0.7390.37 的版面截圖與 `browser-readability.mjs` 完整量測結果。截圖涵蓋六個入口／教材頁在 1280px 桌面、390px 手機及 200% 瀏覽器縮放；Claude 初始教學卡另提供桌機與手機特寫。

`readability-results.json` 記錄 42 組版面檢查、六頁 200% 縮放診斷、中文字型 glyph 證據及實際 CDN 請求。結果：42/42 版面 PASS、6/6 縮放 PASS、中文字型實際載入 PASS、Maple Mono HTTP 請求及渲染 PASS；這些本機證據不代表 GitHub Actions 已執行。

## 截圖索引

| 頁面 | 桌面 1280px | 手機 390px | 瀏覽器縮放 200% |
| --- | --- | --- | --- |
| 學習中心 | [learning-1280.png](learning-1280.png) | [learning-390.png](learning-390.png) | [learning-zoom200.png](learning-zoom200.png) |
| Claude | [claude-guide-1280.png](claude-guide-1280.png) | [claude-guide-390.png](claude-guide-390.png) | [claude-guide-zoom200.png](claude-guide-zoom200.png) |
| Orca 首頁 | [index-1280.png](index-1280.png) | [index-390.png](index-390.png) | [index-zoom200.png](index-zoom200.png) |
| Orca 手冊 | [guide-1280.png](guide-1280.png) | [guide-390.png](guide-390.png) | [guide-zoom200.png](guide-zoom200.png) |
| Codex | [codex-models-1280.png](codex-models-1280.png) | [codex-models-390.png](codex-models-390.png) | [codex-models-zoom200.png](codex-models-zoom200.png) |
| Luna × UltraCode | [luna-ultracode-guide-1280.png](luna-ultracode-guide-1280.png) | [luna-ultracode-guide-390.png](luna-ultracode-guide-390.png) | [luna-ultracode-guide-zoom200.png](luna-ultracode-guide-zoom200.png) |

## 修改前後控制項

| 專題 | 修改前 | 修改後 |
| --- | --- | --- |
| Claude | 章節完成數、進度條、案例完成勾選、進度重設與持久化；參考答案提示先完成練習 | 移除追蹤與重設；案例可切換、答案可直接開啟；以文字核對成果 |
| Orca × OpenSpec | 教學步驟完成勾選與完成進度條 | 保留案例切換、步驟前後移動與 Prompt 複製；移除勾選及完成進度 |
| Codex | 沒有學習追蹤控制項 | 維持自由閱讀；新增無追蹤回歸檢查 |
| Luna × UltraCode | 沒有學習追蹤控制項 | 維持自由閱讀；新增無追蹤回歸檢查 |
| 學習中心 | 四個專題入口，沒有學習追蹤控制項 | 入口仍可直接選專題；四專題定位與自由閱讀契約同步 |
