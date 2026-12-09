# Tasks：專題互連導覽

- [ ] 1. 在六個教材頁加入 `nav.site-nav`（標記與 CSS 依本 change 的 `design.md`），各頁設定正確的 `aria-current`
- [ ] 2. 在五個專題頁加入 `aside.next-topic`，目標依規格對應表
- [ ] 3. 將 `index.html` 的變更同步到 `orca-openspec-designer-guide-with-ui.html`，確保逐字一致
- [ ] 4. 新增 `tests/ia-structure.test.mjs` 中導覽與接著學的斷言（順序、唯一 aria-current、跨專題連結、目標 id 存在）；測試從 `SPEC.md` 讀取導覽契約（§8.5）
- [ ] 5. `SPEC.md` 新增 HUB-11（全站導覽與接著學）；README 若描述頁面導覽則同步
- [ ] 6. 驗證：`node --test tests/*.test.mjs`、`node --test tests/browser-smoke.mjs`、`node --test tests/browser-readability.mjs`，結果標 PASS／FAIL／NOT_RUN
