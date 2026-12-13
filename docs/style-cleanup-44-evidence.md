# Issue #44 視覺回歸證據

基準 commit：`faf0d979fbefe75fed44e79cf6ba9a6af6a943cd`。Chrome headless、device scale factor 1、reduced motion，經 HTTP 服務建置後的 `dist/`，等待 `document.fonts.ready` 並停用動畫與轉場後擷取全頁。改前連拍兩次，以下每組雜訊均為 0。每一列以 canvas 比較 RGBA，記錄至少一個通道不同的像素數；尺寸不同的區域也會計入。PNG 位於工作樹外 `/tmp/notes44-evidence/`，未納入 Git。

| 頁面 | 寬度 | 改前雜訊像素 | 改後差異像素 |
| --- | ---: | ---: | ---: |
| learning | 1280 | 0 | 0 |
| learning | 1920 | 0 | 0 |
| learning | 390 | 0 | 0 |
| index | 1280 | 0 | 0 |
| index | 1920 | 0 | 0 |
| index | 390 | 0 | 0 |
| guide | 1280 | 0 | 0 |
| guide | 1920 | 0 | 0 |
| guide | 390 | 0 | 0 |
| claude-guide | 1280 | 0 | 0 |
| claude-guide | 1920 | 0 | 0 |
| claude-guide | 390 | 0 | 0 |
| codex-models | 1280 | 0 | 0 |
| codex-models | 1920 | 0 | 0 |
| codex-models | 390 | 0 | 0 |
| luna-ultracode-guide | 1280 | 0 | 0 |
| luna-ultracode-guide | 1920 | 0 | 0 |
| luna-ultracode-guide | 390 | 0 | 0 |

`before-a` / `before-b` 是改前兩次截圖；`final` 是六頁截圖，後續移除 index 與 learning 重複宣告後，兩頁另外存於 `adjusted` 並再次比較。其餘頁面在 `final` 後未變更。重現指令：`PW_CHANNEL=chrome node scripts/style-cleanup-capture.mjs capture <輸出資料夾>`，`PW_CHANNEL=chrome node scripts/style-cleanup-capture.mjs compare <改前資料夾> <改後資料夾>`；可於最後附加逗號分隔頁名只測指定頁。

## 後續

Codex 既有 `.note` 圓角與 `#frame-title` 的舊棕色仍生效，不符合 HUB-06；依零視覺差異限制保留，應另案修正。頁首、Hero 與頁尾因既有結構和共用元件不同，保留頁面專屬 Vue 模板；SiteNav 提供相容既有結構的模式。其餘無法確定相同計算結果的頁面覆寫保留，避免變更視覺或互動。

## 驗證

| 指令 | exit code | 結果 |
| --- | ---: | --- |
| `npm ci --no-audit --no-fund && npm run build` | 0 | Vite 建置成功 |
| `node --test tests/*.test.mjs` | 0 | 55 / 55 通過 |
| `PW_CHANNEL=chrome node --test tests/browser-smoke.mjs` | 0 | 6 / 6 通過 |
| `READABILITY_ARTIFACT_DIR=/tmp/notes44-evidence/readability PW_CHANNEL=chrome node --test tests/browser-readability.mjs` | 0 | 3 / 3 通過，Hero 對齊斷言通過；200% 縮放 PASS，Maple Mono 實際渲染 PASS |
| `python3 scripts/anchor-inventory.py compare-dist` | 0 | Total missing: 0 |
| `cmp dist/index.html dist/orca-openspec-designer-guide-with-ui.html` | 0 | 逐位元組相同 |
| `PW_CHANNEL=chrome node scripts/style-cleanup-capture.mjs compare ...` | 0 | 18 組各為 0，詳見上表 |

瀏覽器閱讀性診斷 JSON 與截圖在 `/tmp/notes44-evidence/readability/`；代表讀者人工試讀 NOT_RUN。測試斷言沒有調整。
