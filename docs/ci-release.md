# 本機驗證與 main-only CI（#85）

## 開發／審查
Feature → PR → dev → 人工核准發布 → main。feature/dev push、任何 PR 與排程不啟動自動 Actions。PR 前執行以下驗證，記錄 commit SHA、命令、輸出、PASS／FAIL／NOT_RUN／BLOCKED 及原因；不能將未觸發 CI 當通過。未完成的必要驗證不得宣告已驗收。main/dev branch protection 的 required checks 應由管理者確認相容性；不得擅自解除。

根目錄（Node 22、Python 3、Chromium，需繁中 fallback 字體）：

```sh
npm ci
npm run build
node --test tests/*.test.mjs
npx playwright install --with-deps chromium
node --test tests/browser-smoke.mjs
node --test tests/browser-readability.mjs
```

Nuxt／發布候選、SEO、依賴或體積相關變更（pnpm 10.34.9）：

```sh
npm install --global pnpm@10.34.9
(cd pilot/nuxt && pnpm install --frozen-lockfile && pnpm build:static)
git diff --exit-code -- pilot/nuxt/pnpm-lock.yaml
node tests/verify-candidate.mjs pilot/nuxt/site/notes
(cd pilot/nuxt && pnpm exec playwright install --with-deps chromium webkit && pnpm test)
SEO_REQUIRED=1 node --test tests/seo.test.mjs
node scripts/dependency-audit.mjs
node scripts/size-baseline.mjs
node tests/ssg-reference-release-check.mjs
```

若變更建置輸入，commit 後執行 npm run release-patch 並提交補丁。需 parity/visual 時，依 nuxt-pilot.yml 的兩個 git archive 步驟建立 baseline/reference 與 original dist，使用相同環境變數執行 ssg-parity.mjs 與 ssg-visual.mjs。測試需真實執行，不能拿舊 commit 的結果充當新版證據。停止週期稽核後，未發布期間須手動執行 audit，避免忽略新漏洞。

## 正式發布
唯一事件入口 deploy-pages.yml：push branches:[main]。guide 與 build 可平行；build 的單一已驗證 candidate artifact 供 SEO、體積與 Pages 封裝使用。guide（Node/Chromium）、build（frozen lockfile、HTTP、瀏覽器、parity/visual）、seo、baselines（漏洞/授權/size）均成功才能執行 package，再 deploy。任何必要工作失敗、取消或略過都不得發布。僅 deploy job 取得 Pages 寫入及 OIDC 權限；verify-live 驗證實際網站。停止 PR CI 前由管理者核對 required checks。過渡 PR 可能仍觸發舊 workflow，待 main 更新後生效。

回復：透過獨立人工核准的 revert PR 恢復原 workflow，不能以放行失敗 gate 當回復方式。
