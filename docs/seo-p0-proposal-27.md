# SEO P0 變更提案（待核准）
Epic #27｜#28、#29、#30｜2026-12-07

## Why
讓繁體中文 AI Learning Hub 可被搜尋引擎發現，並防止教材更新造成 SEO 回歸。既有 #11 的 metadata 契約須保留。現行 dev/main 的 verify-guide.yml 僅 push main 觸發，尚不能證明 PR Gate 有效。

## Scope / Non-goals
P0：公開 URL 清冊、metadata、sitemap、PR 自動檢查、robots/GSC 驗證。不得改變現行首頁/learning.html 分工、相容鏡像、教材內容、樣式、互動、URL、DNS、資料儲存行為、crawler policy 或 main 發布設定。GEO、JSON-LD、長尾內容及網域遷移另列 P1/P2。
本文件是 OpenSpec 式待審提案；依本 repo AGENTS.md，實作 PR 才同步更新 SPEC.md、HTML、測試。不得視為現行規格或核准。先進 dev，main 發布須人工核准。

## Design
- 以靜態 HTML 與既有 Node/Chromium 測試為主，不新增前端框架或 runtime 服務。
- 初始 canonical 清冊（待 #28 盤點）：/notes/、/notes/learning.html、/notes/guide.html、/notes/claude-guide.html、/notes/codex-models.html、/notes/luna-ultracode-guide.html。index.html 和 orca-openspec-designer-guide-with-ui.html 應 byte-identical，canonical 均指 /notes/，不得重複列入 sitemap；保留舊深連結。
- 以單一可審查清冊產生或驗證 sitemap，XML escape、HTTPS、正確 base path、去重；lastmod 省略或由真實內容變更取得。HTTP 公開驗證獨立於 PR 的離線測試。
- Metadata 以實際內容為準；title/description 獨立，鏡像除外。保留 LANDING-09/WEB-14 的 OG 契約，不強制新增 favicon/OG image。
- SEO 檢查納入現有 tests/*.test.mjs，使用可靠 HTML/XML 解析方式；避免以脆弱正規表示式假裝完整解析。站內 href 依 base path 及 fragment 驗證；對現有 JS 轉送錨點設有明確相容契約，不把外部網站暫時失效當 PR 阻擋條件。
- workflow 須涵蓋 dev pull_request 及 main push；push 不呼叫需要 PR number 的分類 API；分類失敗保守執行測試；即使文件變更跳過 browser，也不得跳過 SEO 規格必要驗證。確認 GitHub required checks/ruleset 實際狀態，不擅自修改。
- robots.txt 僅 origin root 有效；/notes/ 不具 root 控制權時記錄限制。GSC 採 URL-prefix property，權限不足標 BLOCKED，正式發布後提交 sitemap。

## Proposed requirements（尚未批准）
### SEO-P0-01 URL 與 metadata
Scenario: canonical 主頁與相容鏡像
- GIVEN 兩份首頁 byte-identical 且已有歷史 URL
- WHEN 檢查 canonical、OG 與 sitemap
- THEN 兩者 canonical 指向 /notes/，sitemap 只收錄主 URL，舊入口與錨點仍可用。
Scenario: 獨立教材缺 metadata
- GIVEN 任一 canonical 教材缺少 title、description、lang、canonical 或原有契約要求
- WHEN 執行 SEO test
- THEN 失敗並輸出檔案與規則；不允許以鏡像例外略過其他頁。
### SEO-P0-02 Sitemap
- GIVEN 已審查 URL 清冊
- WHEN 產生/驗證 sitemap.xml
- THEN 只含唯一、HTTPS、預期可索引 canonical URLs；非 canonical 鏡像、錯 base path、重複 URL 均失敗；不偽造 lastmod。
### SEO-P0-03 PR gate
- GIVEN 對 dev 開立功能 PR 或推送 main
- WHEN 執行 workflow
- THEN SEO 測試可執行，錯 canonical、缺 metadata、錯 sitemap、broken internal links 的負向 fixtures 均非零退出；保留既有 Node、browser-smoke、browser-readability 及 evidence；push 無 PR context 正常運作。
- GIVEN 無法讀取 required checks
- THEN 標 BLOCKED，不將有 workflow 等同已強制。
### SEO-P0-04 公開驗證
- GIVEN 正式發布已人工批准
- WHEN 檢查 production URL、robots 與 sitemap
- THEN 保存 HTTP/爬取規則及 canonical 證據；若有 GSC 權限則提交 sitemap 並驗證代表 URL，否則提供 SOP、標 BLOCKED；不得把索引提交視為收錄保證。

## Tasks / Dependencies
- [ ] #28：確認部署方式及 main/dev URL 清冊、baseline、metadata/sitemap，SPEC 同步與回歸測試。
- [ ] #29：依 #28 清冊實作 SEO test/fixtures、CI 觸發與 required check 驗證；可先做唯讀 CI 調查，避免兩票同寫相同檔案。
- [ ] #28/#29：功能 PR 進 dev，Node、Chromium smoke/readability、首頁鏡像及舊連結測試，保存測試與 CI evidence。
- [ ] 人工批准 dev → main 發布；不由本提案執行。
- [ ] #30：公開 robots/sitemap、GSC URL Inspection、28 日 baseline 或 BLOCKED/SOP。
- [ ] 回連 #27，追蹤 P1/P2，不宣告尚未完成工作。

## Evidence & rollback
本提案只新增文件；尚未執行測試（NOT_RUN）。正式實作依 AGENTS.md 執行 node --test tests/*.test.mjs、node --test tests/browser-smoke.mjs、node --test tests/browser-readability.mjs。未確認的部署、GSC、ruleset、索引與效能皆不得標 PASS。若實作有回歸，透過 PR revert 恢復先前 metadata、sitemap 和 workflow，保留既有 URLs；不得 force push。