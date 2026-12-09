# 模型推理協作共用框架（shared-frame）

- 工作項目：github:sodahsu/notes#36（第 4 項）
- depends_on：無（無程式碼相依；與同票 ia-* change 共用檔案的分工見下方「共用檔案協調」）
- 規格權威：`SPEC.md`（HUB-02、HUB-03、HUB-06、HUB-10）；本 change 新增條文於實作時寫入 `SPEC.md`（HUB-14）

## Why

「模型怎麼選、推理程度」在 `claude-guide.html`（ch2）、`codex-models.html`（`#models`、`#effort`）、`luna-ultracode-guide.html`（`#definition-title`、`#models-title`、`#effort-title`）各講一次，三頁的說法與比較框架不一致。讀者從一頁換到另一頁，得重新學一次「模型、推理、協作」怎麼分。三頁是不同產品，不合併頁面，只統一說法。

## What Changes

- 三頁各在講模型／推理的章節開頭加一個 `div.frame-table`，標題固定「模型、推理、協作：三件不同的事」，表頭依序「模型｜推理｜協作」，一列內容，每格 1–2 句。
- 每格內容只能取自該頁既有原文，不新增事實、數字或產品宣稱；每格須能追溯到原文章節 id。
- Luna 頁表格放進既有「先分清楚：模型、推理、協作不是同一件事」章節；原段落與表格重複處可精簡，但不得刪除資訊。
- 新增本功能專屬測試檔 `tests/ia-shared-frame.test.mjs`。
- `SPEC.md` 新增 HUB-14。

## 不在範圍

- 合併或重寫三頁的模型／推理章節。
- 全站導覽與「接著學」連結（cross-topic-nav 負責）。
- 新增任何模型、數字或產品宣稱。

## 影響

- 角色：所有讀者；無權限差異（不適用：無會員）。
- 資料與狀態：純靜態內容，不讀寫瀏覽器儲存（HUB-10）。
- 雛形：分支 `sodahsu/issue-36-ia-claude`（ca79661）、`sodahsu/issue-36-ia-codex-luna`（679bfe7）的表格僅作行為證據；每格原文以本規格列出的出處為準，P4 核准時確認。

## 共用檔案協調（#36 四個 ia-* change）

- 測試：每個功能使用自己的測試檔 `tests/ia-<feature-slug>.test.mjs`，不共用 `tests/ia-structure.test.mjs`，避免實作時的新增衝突與隱性先後順序。
- `SPEC.md` 條文編號預留：HUB-11 專題互連導覽、HUB-12 長教材章節分組、HUB-13 任務導向入口、HUB-14 本功能。各功能只新增自己那一條；P7 合併時的文字衝突由 Driver 依編號順序排列解決。
- 本功能與 cross-topic-nav、chapter-groups 都會修改 `claude-guide.html`，與 cross-topic-nav 都會修改 `codex-models.html`、`luna-ultracode-guide.html`；修改區域不重疊（本功能只動模型／推理章節內部），P7 依 cross-topic-nav → chapter-groups → task-entry → shared-frame 順序合併。
