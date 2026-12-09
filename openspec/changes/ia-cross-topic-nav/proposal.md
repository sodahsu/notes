# 專題互連導覽（cross-topic-nav）

- 工作項目：github:sodahsu/notes#36（第 1 項）
- depends_on：無
- 規格權威：既有行為以 `SPEC.md` 為準；本 change 新增條文於實作時寫入 `SPEC.md`（§8.2 要求導覽變更同 PR 更新契約）

## Why

四個專題頁中，`claude-guide.html`、`guide.html`、`luna-ultracode-guide.html` 對外只連回 `learning.html`，讀者讀完一個專題沒有下一步，只能退回學習中心重選。各頁也沒有共用的全站導覽，讀者無法一眼得知自己在哪個專題、還有哪些專題。

## What Changes

- 六個頁面（`learning.html`、`index.html`、`guide.html`、`claude-guide.html`、`codex-models.html`、`luna-ultracode-guide.html`）與相容鏡像 `orca-openspec-designer-guide-with-ui.html` 頂部新增同一條全站導覽，標示目前所在專題。
- 學習中心以外的五個頁面（及相容鏡像）在主內容結束處新增「接著學」區塊，至少連到另一個專題。
- 新增 Node 結構測試覆蓋上述行為。
- `SPEC.md` 新增 HUB-11 條文；README 若描述導覽則同步。

## 不在範圍

- 根目錄改成學習中心（#36 第 5 項，等 #33）。
- 章節分組、任務入口、共用框架表（各為獨立功能）。
- 色票、字體、版心寬度（HUB-06、HUB-09 不變）。

## 影響

- 角色：所有讀者；無登入、無權限差異（不適用：本站無會員，HUB-01）。
- 資料與狀態：純靜態連結，不讀寫瀏覽器儲存（HUB-10）。
- 雛形：原型分支 `sodahsu/issue-36-ia-*` 只作行為參考；原型 A 修改 `index.html` 而未同步鏡像，違反 HUB-04，本規格明確要求兩檔逐字一致。
