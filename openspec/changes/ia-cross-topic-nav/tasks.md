# Tasks：專題互連導覽

- [ ] 1. 在六個教材頁加入 `nav.site-nav`（標記與 CSS 依本 change 的 `design.md`），各頁設定正確的 `aria-current`
- [ ] 2. 在五個專題頁加入 `aside.next-topic`，連結目標、標題與說明句逐字依 `hub-next-topic-contract`
- [ ] 3. 將 `index.html` 的變更同步到 `orca-openspec-designer-guide-with-ui.html`，確保逐字一致
- [ ] 4. 新增 `tests/ia-cross-topic-nav.test.mjs`：從 `SPEC.md` 的 `hub-site-nav-contract` 與 `hub-next-topic-contract` 讀取，斷言六頁導覽順序與標籤、唯一 aria-current（依所屬頁面欄）、接著學連結目標／標題／說明句與契約一致、至少一個跨專題連結、目標 id 存在、`.site-nav` 不用 class `topnav`、新增區塊不含 `localStorage`／`sessionStorage`／`document.cookie`、`.site-nav`／`.next-topic` 色值屬 HUB-06 色票或白色；390px 溢出由既有 `tests/browser-readability.mjs` 覆蓋
- [ ] 5. `SPEC.md`：新增 `hub-site-nav-contract`、`hub-next-topic-contract` 兩表與 HUB-11；修訂 LANDING-01；README 若描述頁面導覽則同步
- [ ] 5a. 內容核對：每句接著學說明對照目標頁內容與 HUB-05、HUB-08 語氣；Claude → Codex 一句須明示是另一套工具
- [ ] 6. 驗證：`node --test tests/*.test.mjs`、`node --test tests/browser-smoke.mjs`、`node --test tests/browser-readability.mjs`，結果標 PASS／FAIL／NOT_RUN
