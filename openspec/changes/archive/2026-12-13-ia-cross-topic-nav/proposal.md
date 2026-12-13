# 專題互連導覽（cross-topic-nav）

- 工作項目：github:sodahsu/notes#36（第 1 項）
- depends_on：無
- 規格權威：既有行為以 `SPEC.md` 為準；本 change 新增條文於實作時寫入 `SPEC.md`（§8.2 要求導覽變更同 PR 更新契約）

## Why

四個專題頁中，`claude-guide.html`、`guide.html`、`luna-ultracode-guide.html` 對外只連回 `learning.html`，讀者讀完一個專題沒有下一步，只能退回學習中心重選。各頁也沒有共用的全站導覽，讀者無法一眼得知自己在哪個專題、還有哪些專題。

## What Changes

- 六個頁面（`learning.html`、`index.html`、`guide.html`、`claude-guide.html`、`codex-models.html`、`luna-ultracode-guide.html`）與相容鏡像 `orca-openspec-designer-guide-with-ui.html` 頂部新增同一條全站導覽，標示目前所在專題。
- 學習中心以外的五個頁面（及相容鏡像）在主內容結束處新增「接著學」區塊，至少連到另一個專題。
- `SPEC.md` 新增兩張契約表：`hub-site-nav-contract`（每個專題一列，供全站導覽）與 `hub-next-topic-contract`（每頁每個連結一列，含說明句，供接著學）。測試從表讀取，未來新增專題或頁面只改表與頁面。
- 修訂 SPEC LANDING-01，允許短首頁帶全站導覽與接著學（不增加必要動作）。
- 新增本功能專屬測試 `tests/ia-cross-topic-nav.test.mjs`。
- `SPEC.md` 新增 HUB-11；README 若描述導覽則同步。

## 不在範圍

- 根目錄改成學習中心（#36 第 5 項，等 #33）。該項動工時須同步修改 `hub-site-nav-contract` 的 Orca 導覽目標與所屬頁面欄、全站導覽 href 與 HUB-11。
- 章節分組、任務入口、共用框架表（各為獨立功能）。
- 色票、字體、版心寬度（HUB-06、HUB-09 不變）。

## 影響

- 角色：所有讀者；無登入、無權限差異（不適用：本站無會員，HUB-01）。
- 資料與狀態：純靜態連結，不讀寫瀏覽器儲存（HUB-10）。
- 雛形：原型分支 `sodahsu/issue-36-ia-*` 只作行為參考；原型 A 修改 `index.html` 而未同步鏡像，違反 HUB-04，本規格明確要求兩檔逐字一致。

## 共用檔案協調（#36 四個 ia-* change）

- 測試：每個功能使用自己的測試檔 `tests/ia-<feature-slug>.test.mjs`，不共用。
- `SPEC.md` 條文編號預留：HUB-11 本功能、HUB-12 長教材章節分組、HUB-13 任務導向入口、HUB-14 模型推理協作框架。
- `learning.html` 的全站導覽由本功能加入；task-entry 只在工具卡前加區塊，不加導覽。
- P7 合併順序：cross-topic-nav → chapter-groups → task-entry → shared-frame；同檔不同區域的文字衝突由 Driver 解決。

## 內容核對

新增的可見文字（導覽標籤、接著學每句說明）MUST 對照目標頁實際內容與 HUB-05、HUB-08 語氣檢查，不得出現目標頁沒有的承諾；P6 code review 一併審內容。
