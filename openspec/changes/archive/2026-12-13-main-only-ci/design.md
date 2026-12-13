# Design

## Decision
維持 dev → main 人工發布，不直接 push main。唯一事件入口為 deploy-pages.yml 的 push branches:[main]。verify-guide.yml、seo.yml、baselines.yml 改成 workflow_call，刪除 PR 專用 docs-only classification 與 schedule 專用分支；Nuxt pilot 的自動 PR 入口移除，改為 workflow_call 並由 main 發布入口呼叫，或將其驗證逐項合併到現有 deploy build（優先去除相同 Nuxt build/parity/visual 的重複運算，但不得丟失 syntax、frozen lockfile、artifact 與診斷證據）。

## Gate graph
main push → guide(Node + Chromium smoke/readability)、SEO、audit/size、Nuxt build/HTTP/browser/SSG parity/visual → deploy（needs 全部，success-only）→ verify-live。Reusable workflow 的權限須以 caller job 明確最小授權；只有 deploy job 有 pages:write/id-token:write。使用同一 commit，保留原 artifact 證據與 main concurrency。任何 gate failure/cancel/skip 阻止 deploy，不用 always() 放行。

## Local PR gate
依 AGENTS 執行 npm ci、npm run build、Node contract、Chromium smoke/readability；依變更執行 Nuxt frozen install/build/test、SEO_REQUIRED=1 node --test tests/seo.test.mjs、release patch/parity/visual、audit/size。PR 記錄 commit SHA、指令、結果及未執行項，使用者審查後才能發布；不把無 CI 等同 PASS。驗證 CI 觸發與 deploy 依賴，使用正負 fixture（PR/schedule 觸發或缺少 gate 應失敗）。

## Migration and rollback
在 dev PR 審查本機證據；舊 workflow 仍可能在過渡 PR 執行。先由管理者確認 main/dev required checks（API 403，不修改設定），避免取消 PR CI 後無法合併。main release 須另行人工核准；發布後查 Actions run event、全部 gate 結果及 verify-live。回復：revert 本變更並由正常發布流程恢復觸發；不得直接變更保護或略過 gate。若發布失敗，保留既有正式站，不宣稱 main 合併等同上線。

## 實作細化（不改核准範圍）
保留四個 reusable workflows；Nuxt pilot 只建置一次並上傳驗證後的 candidate artifact，SEO 與 size 下載同一 artifact，package 等待 guide/build/seo/baselines 全成功後才上傳 Pages artifact。deploy 再明確依賴 package 及四個 gate。原 deploy build 的 parity/visual 等效集中於 Nuxt pilot，保留 lockfile、syntax、HTTP、瀏覽器與證據。只有 deploy job 擁有 Pages/OIDC 寫入權限。
