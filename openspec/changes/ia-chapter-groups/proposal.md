# 長教材章節分組（chapter-groups）

- 工作項目：github:sodahsu/notes#36（第 2 項，含 Claude 章節分組）
- depends_on：無（契約承諾：不改任何既有 `id`，task-entry 依賴此承諾）
- 規格權威：`SPEC.md`；本 change 新增條文於實作時寫入 `SPEC.md`

## Why

`guide.html` 的 15 個 h2 依序混合教學、每日 SOP 與排錯查詢，標題多是一整句話，放進目錄難以掃讀，要查東西得捲過整頁。`claude-guide.html` 的 16 章線性排列，進階章節雖標「選學」，目錄卻沒有分組。

## What Changes

- `guide.html`：新增「本頁目錄」`nav.chapter-toc`，15 章分成三組；每個 h2 改為短標籤（沿用 navigation-contract 既有標籤），原句保留為副標；頁尾前新增「遇到問題查這裡」快速連結。
- `claude-guide.html`：`nav.chapter-nav` 加入五個組標題，與既有難度篩選並存。
- 分組與短標籤寫進 `SPEC.md` 新的兩張契約表，頁面與測試都從表讀取，未來擴充只改表與頁面。
- 不搬動章節本體，不改任何 `id`，不刪任何文字；`nav.topnav`（navigation-contract）不變。
- 新增本功能專屬測試 `tests/ia-chapter-groups.test.mjs`；`SPEC.md` 新增 HUB-12。

## 不在範圍

- 章節內容改寫、新增或刪除章節。
- 全站導覽、接著學（cross-topic-nav）。

## 影響

- 角色：所有讀者；無權限差異（不適用：無會員）。
- 資料與狀態：純靜態，不讀寫瀏覽器儲存（HUB-10）。
- HUB-02：Claude 只改「站內導覽」呈現，不改教材事實、互動、素材、答案。
- HUB-04：`guide.html` 維持原教學契約，可改善閱讀性。
- 雛形差異：原型 A 把 openspec、designer 列在「入門」，本規格依 page-section-contract 的章節目的（Change 與 Spec 界線、設計師工作法）改列「每天怎麼用」；原型 A 的短標籤（如「適用情境」）與 navigation-contract（「Orca 能幫什麼」）不一致，本規格改用既有標籤；原型 B 對「進階選學」面板的分組不採用。
- 未確認：分組與短標籤需內容負責人確認（issue 明載為初稿）；Claude 組別與難度標籤並存是否混淆。皆已在 spec 標 NEEDS_CONFIRMATION。已決：頁尾採快速連結、不搬動章節（使用者 2026-12-09 確認）。

## 共用檔案協調（#36 四個 ia-* change）

- 測試各用 `tests/ia-<feature-slug>.test.mjs`；`SPEC.md` 編號預留 HUB-11～14（本功能 HUB-12）。
- 與 cross-topic-nav、shared-frame 都改 `claude-guide.html`，與 cross-topic-nav 都改 `guide.html`；修改區域不重疊。P7 合併順序：cross-topic-nav → chapter-groups → task-entry → shared-frame。
