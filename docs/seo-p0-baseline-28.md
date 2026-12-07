# SEO P0 baseline — 2026-12-07 (#28/#29)
來源：GitHub main/dev tree 1fbb4e75a9424012542b2fc3e7e2d0961ddfd609（兩分支 tree 相同）；dev HTML head、既有測試、AGENTS/SPEC、workflow 讀取。公開網頁擷取及本機 clone 無法連線，HTTP、robots root、公開 sitemap、部署結果均 BLOCKED；不代表 HTTP 404 或 Google 未收錄。
| HTML | canonical path | baseline metadata / H1 | 修正 |
| --- | --- | --- | --- |
| index.html | /notes/ | title/desc/lang/canonical/OG 齊全，1 H1 | title/desc/OG 搜尋意圖 |
| orca-openspec-designer-guide-with-ui.html | /notes/ | 與首頁相同 blob，1 H1 | 同步 mirror、不列 sitemap |
| learning.html | /notes/learning.html | 齊全，1 H1 | title/desc/OG |
| guide.html | /notes/guide.html | 齊全，1 H1 | title/desc/OG |
| claude-guide.html | /notes/claude-guide.html | 齊全，1 H1 | 保留已有明確職務、教材版本 title 與描述；OG 摘要獨立 |
| codex-models.html | /notes/codex-models.html | 齊全，1 H1 | title/desc/OG |
| luna-ultracode-guide.html | /notes/luna-ultracode-guide.html | 齊全，1 H1 | title/desc/OG |
根目錄原無 sitemap.xml；新增六個 canonical URL。未改首頁定位、正文、互動、字體、DNS、robots 或網域。alt 與靜態 href 由 SEO checker 輸出盤點；實際瀏覽器/HTTP 與 JS 動態連結需既有 smoke + 正式發布驗證。
CI 原只有 main push；改為 dev/main PR + main push，全量測試不使用文件分類（避免規格變更跳過）。branch protection endpoint 403；required checks/rulesets BLOCKED，不擅改 repo 設定。
回復方式：以 PR revert 本變更；不要 force push，不搬遷網址。GSC 與正式上線留 #30。
