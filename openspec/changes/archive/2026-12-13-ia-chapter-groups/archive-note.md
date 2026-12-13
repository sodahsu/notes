# 歷史 Change 歸檔說明

- 原始交付：Issue [#36](https://github.com/sodahsu/notes/issues/36) 已結案；本 Change tasks 全部勾選。
- 現行規格的唯一權威來源：repo 根目錄 `SPEC.md`，HUB-12；chapter-group-contract、claude-chapter-group-contract。原始 proposal 明定實作時將條文寫入 SPEC.md。
- 2026-12-13 使用 OpenSpec 2.2.0 strict validation 通過，再以 `openspec archive ia-chapter-groups --yes --skip-specs` 歸檔。依 `openspec/project.md` 既有規格權威規則，不將歷史 delta 中的初稿、待確認字樣或已過時設計重複提升為第二份正式契約。archive 內的原始 proposal/design/spec/tasks 是歷史資料，不覆蓋目前 SPEC.md。
- 目前 dev `03c2a59013e69960f3e3e71084ccc9ca7f417237` 的網站建置輸入與 PR #86 已完成本機全量測試的 tree 一致；相關回歸檔案 `tests/ia-chapter-groups.test.mjs` 屬該 Node 全量測試範圍，另有 browser smoke、readability 與 SSG 驗證。可參考 [PR #86 的證據](https://github.com/sodahsu/notes/pull/86)。
- 本次為歷史歸檔，未修改網站、測試、SPEC.md 或 canonical OpenSpec capability；不另造 attestation，也不宣稱已重演所有原始一次性人工驗收。#36 第 5 項根目錄路由調整不在這四個 Change 範圍，不因此宣告完成。
