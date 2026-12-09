# 任務導向入口（task-entry）

- 工作項目：github:sodahsu/notes#36（第 3 項）
- depends_on：契約相依 chapter-groups（承諾不改 `id`）；與 cross-topic-nav 共用 `learning.html`（導覽由 cross-topic-nav 加入）；無程式碼相依
- 規格權威：`SPEC.md`（HUB-05、HUB-08）；本 change 新增條文於實作時寫入 `SPEC.md`

## Why

學習中心的卡片依工具分類（Claude／Orca／Codex／Luna），但頁面文案與 HUB-05 要求「以工作需求引導四專題」。讀者得自己把「我要核對兩版文件」翻譯成「這是 Claude 的範圍」，而且卡片只連到專題首頁，還要再找章節。

## What Changes

- `learning.html` 在學習專題的工具卡前新增「我想做什麼」區塊，四個入口各為一張小卡：一句工作情境＋直連專題章節錨點的連結。
- 原有四張工具卡保留。
- 入口清單寫進 `SPEC.md` 新的 `hub-task-entry-contract` 表，頁面與測試從表讀取，未來新增入口只改表與頁面。
- 新增本功能專屬測試 `tests/ia-task-entry.test.mjs`：目標 id 必須存在。
- `SPEC.md` 新增 HUB-13；README 的學習方式段落若與入口矛盾則同步（HUB-05）。

## 不在範圍

- 全站導覽（cross-topic-nav 負責在 learning.html 加導覽）。
- 根目錄改址（#36 第 5 項）。

## 影響

- 角色：所有讀者；無權限差異（不適用：無會員）。
- 資料與狀態：純靜態連結，不讀寫瀏覽器儲存（HUB-10）。
- 雛形：原型 D 的入口文案作為初稿，最終以本規格為準。

## 共用檔案協調（#36 四個 ia-* change）

- 測試各用 `tests/ia-<feature-slug>.test.mjs`；`SPEC.md` 編號預留 HUB-11～14（本功能 HUB-13）。
- `learning.html`：cross-topic-nav 在頁面頂部加全站導覽，本功能只在工具卡前加區塊。P7 合併順序：cross-topic-nav → chapter-groups → task-entry → shared-frame。

## 內容核對

四句工作情境 MUST 對照目標章節實際內容（例如 `#ch7` 確實教文件比對與資料查證），不得承諾目標章節沒有的做法；語氣依 HUB-05、HUB-08。
