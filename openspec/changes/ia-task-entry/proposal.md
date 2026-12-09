# 任務導向入口（task-entry）

- 工作項目：github:sodahsu/notes#36（第 3 項）
- depends_on：契約相依 chapter-groups（承諾不改 `id`）；無程式碼相依
- 規格權威：`SPEC.md`（HUB-05、HUB-08）；本 change 新增條文於實作時寫入 `SPEC.md`

## Why

學習中心的卡片依工具分類（Claude／Orca／Codex／Luna），但頁面文案與 HUB-05 要求「以工作需求引導四專題」。讀者得自己把「我要核對兩版文件」翻譯成「這是 Claude 的範圍」，而且卡片只連到專題首頁，還要再找章節。

## What Changes

- `learning.html` 在學習專題的工具卡前新增「我想做什麼」區塊，四個入口各為一張小卡：一句工作情境＋直連專題章節錨點的連結。
- 原有四張工具卡保留。
- 新增 Node 結構測試：四個入口的目標 id 必須存在。
- `SPEC.md` 新增 HUB-13；README 的學習方式段落若與入口矛盾則同步（HUB-05）。

## 不在範圍

- 全站導覽（cross-topic-nav 負責在 learning.html 加導覽）。
- 根目錄改址（#36 第 5 項）。

## 影響

- 角色：所有讀者；無權限差異（不適用：無會員）。
- 資料與狀態：純靜態連結，不讀寫瀏覽器儲存（HUB-10）。
- 雛形：原型 D 的入口文案作為初稿，最終以本規格為準。
