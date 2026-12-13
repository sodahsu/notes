# 專案背景

## 治理資產與版控邊界

OpenSpec-owned 內容 SHALL 位於 `openspec/`：

- `project.md`、`config.yaml`、`specs/` 與 `changes/`：OpenSpec artifacts。
- `governance/`：治理契約、代理規則與 `.specgov` 說明的 canonical 內容。
- `scripts/`：OpenSpec 專用檢查腳本的 canonical 實作。

`AGENTS.md` 或 `CLAUDE.md`、`.gitignore`、`.specgov/attestations/` 與 `scripts/openspec-archive-check.sh` 保留在 repository-level 標準路徑，只作為入口、證據儲存或 wrapper，並在同一個 branch／PR 中與相關 OpenSpec 一起交付。root 入口不得承載第二份完整治理內容。

## 專案

AI Learning Hub（sodahsu/notes）：繁體中文 AI 實務教材的靜態網站（GitHub Pages），含 Claude、Orca × OpenSpec、Codex、Luna × UltraCode 四個專題。

## 性質與架構

- 規格驅動開發：使用 OpenSpec CLI 管理能力規格（`specs/`）與進行中變更（`changes/`）。
- 整合分支模型：Preview 整合：功能 PR 進 `dev`，發布時由 `dev` 推進 `main`（需人工核准）；`soda` 為本機暫存整合分支，驗證後由它開 PR 進 `dev`。
- 驗證機制：`node --test tests/*.test.mjs`，以及本機與 main 發布 CI 的 `tests/browser-smoke.mjs`、`tests/browser-readability.mjs`（見 `AGENTS.md`〈驗證〉）；PR 附本機驗證證據，只有 main push 自動啟動 CI；全部品質閘門成功才部署（#85）。spec-truth-gate 預設為 AUDIT/report-only，除非專案政策另行指定。

## 慣例

- 交付流程：遵循 `openspec-first-delivery`，任何會改變行為的變更皆先寫 OpenSpec，取得對話計畫同意後才開始實作。
- 雙重檢查點：實作前在對話中取得同意；合併前取得使用者當下針對該 PR 的明確合併指示。
- 規格標籤：每個 spec 第一行宣告狀態（`<!-- status: implemented -->` 或 `<!-- status: superseded -->`）。
- 歸檔規範：PR 合併後必須執行 `openspec archive <change-name>` 將 delta 併入 specs/，歸檔屬於交付的一部分。

## 規格權威來源

- 既有行為規格以 repo 根目錄的 `SPEC.md` 為權威（HUB 等條文）。OpenSpec change 引用 `SPEC.md` 條文編號，不在 `openspec/specs/` 複製第二份。
- `openspec/specs/` 只承載 OpenSpec 交付後新增的能力規格；`SPEC.md` 是否遷入 OpenSpec 另案決定。
