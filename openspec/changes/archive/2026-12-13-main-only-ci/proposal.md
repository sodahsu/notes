# Main-only CI 與發布品質閘門

Issue: #85（與 #83/#84 獨立）

## Why
避免 Agent 在 feature、dev 與 PR 每次迭代消耗 GitHub Actions 額度。使用者已於 2026-12-13 核准 main-only 策略方向。

## What Changes
- 唯一外部 Actions 自動觸發入口為 push main；移除 pull_request、schedule 與其他外部入口。
- 原本分開的 Node/Chromium、SEO、audit/size 與 Nuxt 驗證改為 main 發布入口的必要依賴；不因任一閘門 failure/cancel/skip 而部署。
- PR 本機驗證及證據契約；保留人工發布核准與部署後 verify-live。
- 同步 SPEC WEB-06、HUB-07、SEO-03、AGENTS、README、PR template、baseline 文件與相關契約測試。

## Impact
不改教材、網站建置輸入、Pages 設定或分支保護。停止排程代表未發布期間的依賴漏洞須由本機手動查核。分支保護 API 403，required checks 相容性需管理者在發布前確認。
