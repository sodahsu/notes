# 本機驗證與 main-only CI（#85）

## 開發／審查
Feature → PR → dev → 人工核准發布 → main。feature/dev push、任何 PR 與排程不啟動自動 Actions。PR 前執行以下驗證，記錄 commit SHA、命令、輸出、PASS／FAIL／NOT_RUN／BLOCKED 及原因；不能將未觸發 CI 當通過。未完成的必要驗證不得宣告已驗收。main/dev branch protection 的 required checks 應由管理者確認相容性；不得擅自解除。

Node 22、Python 3，需繁中 fallback 字體。裝好瀏覽器後，`npm run test:all` 會把下面全部的檢查分組同時跑，約 3 分鐘，並印出 commit SHA 與各組結果，可以直接貼進 PR。

個別指令：

```sh
npm ci
npm test                                  # 先建置 dist/，再跑 tests/*.test.mjs
node tests/verify-candidate.mjs dist
npx playwright install --with-deps chromium webkit
node --test tests/browser-smoke.mjs
node --test tests/browser-readability.mjs
npm run test:navigation                   # 跨頁導覽、手機寬度、換頁矩陣（Chromium＋WebKit）
node scripts/dependency-audit.mjs
node scripts/size-baseline.mjs
```

`test:navigation` 的截圖、畫格紀錄與影片預設寫到系統暫存目錄的 `notes-browser-artifacts/`，可用 `BROWSER_ARTIFACT_DIR` 指定。停止週期稽核後，未發布期間須手動執行 audit，避免忽略新漏洞。測試需真實執行，不能拿舊 commit 的結果充當新版證據。

## 正式發布
唯一事件入口 `deploy-pages.yml`：`push branches:[main]`。整條流程只有 `build.yml` 建置一次：`npm run build`、`tests/*.test.mjs`、經 HTTP 驗證候選站，再上傳 `notes-static-candidate`。`guide`（瀏覽器，十個工作各用一台機器同時跑）、`seo`、`baselines`（漏洞／授權／體積）與 `package` 一律下載這份產物，部署的就是驗證過的同一份。任何必要工作失敗、取消或略過都不得發布。僅 deploy job 取得 Pages 寫入及 OIDC 權限。停止 PR CI 前由管理者核對 required checks。

### 瀏覽器工作怎麼分
分組只寫在 `scripts/test-groups.mjs`，CI 和 `npm run test:all` 共用。

| 工作 | 內容 | 瀏覽器 |
| --- | --- | --- |
| `pages-1`～`pages-3` | 冒煙與可讀性 | Chromium |
| `navigation-chromium`、`navigation-webkit` | 跨頁導覽 | 各一種 |
| `mobile` | 手機寬度與效能 | 兩種 |
| `transitions-*`（四個） | 換頁矩陣，一個引擎寬度一台 | 各一種 |

本機跑單一工作：`node scripts/test-all.mjs pages-1`（先 `npm run build`）。新增測試會落進「其餘全部」那組；`tests/test-groups.test.mjs` 會檢查每個測試剛好跑一次。瀏覽器快取用 Playwright 版本當 key，快取沒中就照常下載，開不起來就強制重裝。

部署後 `verify-live` 逐位元組比對根網址、全部頁面與首頁鏡像，檢查每頁有 SSR 正文與 canonical，並確認 `dist/assets/` 的每個檔案（含動態載入的 chunk）都能取得。

回復：透過獨立人工核准的 revert PR 恢復原版本，不能以放行失敗 gate 當回復方式。

## 版號
每個上線版本都要查得到版號。`package.json` 的 `version` 採語意化版號：整站改版升主版號，新教材或新功能升次版號，修正與內容更新升修訂號。第一個有版號的版本是 v1.0.0，更早的發布不回頭補標。

1. 發布前先在 `dev` 更新版號：`npm version X.Y.Z --no-git-tag-version`（會一起改 `package.json` 與 `package-lock.json`）。
2. 發布 PR（`dev` → `main`）的標題帶版號：`release: vX.Y.Z 這次改了什麼`。
3. 合併且 Deploy Pages 全部成功後，在 `main` 的合併 commit 打 `vX.Y.Z` tag 並建立 GitHub Release，寫明變更與已知事項。發布失敗不打 tag，修好後改用下一個修訂號。

## 已知限制
- 建置與瀏覽器工作固定 `ubuntu-24.04`：固定版本的 Playwright 曾因 `ubuntu-latest` 升到 26.04 而安裝瀏覽器失敗，發布因此中止。升級 runner 前先確認 Playwright 支援。
- Playwright 連線時 Chromium 會停用 prerender（`PrerenderingDisabledByDevTools`），自動測試只能驗到瀏覽器有依規則嘗試預載，換頁耗時要另用不停用 prerender 的工具量。
- DOM／畫格取樣只是代理指標，不能證明實際像素；版面或換頁變更仍需人工看截圖與影片。
- 版面比對要在相同瀏覽器、同一版字體、同樣停用動畫下進行，任何無法解釋的差異都不放行。
- 實體 iPhone Safari 與真人試讀沒有自動化替代，未做就標 NOT_RUN。
