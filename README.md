# AI Learning Hub｜AI 實務學習中心

給一般上班族的繁體中文 AI 工具教學：照著範例做，從整理文件、核對資料，到讓多個 AI 分工開發。

[![AI 實務學習中心：上班族的 AI 工具教學](public/og/learning.png)](https://sodahsu.github.io/notes/learning.html)

**[進入學習中心](https://sodahsu.github.io/notes/learning.html)**

## 為什麼有這個網站

同事常問我 AI 工具怎麼用：選哪個模型、提示詞怎麼寫、怎麼讓好幾個 AI 一起做。每問一次，我就從頭講一次。

所以我把會講的都寫在這裡。要用的時候打開，照著做一次。哪裡看不懂，開 [Issue](https://github.com/sodahsu/notes/issues) 告訴我，我再改清楚。

## 三套教材

三套各自獨立，挑和手上工作最相關的一套即可。

| 教材 | 給誰 | 學會什麼 |
| --- | --- | --- |
| [Claude App](https://sodahsu.github.io/notes/claude-guide.html) | 行政、財務、人資，以及第一次用 AI 的人 | 整理文件、核對資料、認識模型與用量額度，再視需要學習交辦多步驟工作。可先看[辦公安全入門](https://sodahsu.github.io/notes/claude-guide.html#office-safety)與[模型與推理程度怎麼選](https://sodahsu.github.io/notes/claude-guide.html#ch2) |
| [Orca × OpenSpec](https://sodahsu.github.io/notes/) | PM、SA、設計師、工程師、團隊主管 | 先把需求對齊，再讓 AI 改介面或分工開發，最後由人檢查結果。入門頁之外另有[完整手冊](https://sodahsu.github.io/notes/guide.html) |
| [Codex 模型與派工](https://sodahsu.github.io/notes/codex-models.html) | 用 Codex 開發的人、團隊主管 | Codex 是 OpenAI 的寫程式 AI。依工作選模型與推理程度，比較額度成本，把小任務分給多個 AI（[Luna 分工](https://sodahsu.github.io/notes/codex-models.html#luna)） |

Orca 是讓 AI 寫程式工具在上面工作的開發環境，本身不是 AI 模型；OpenSpec 是搭配使用的規格整理方法，不是 Orca 內建功能。

要寫規格卻不知道從哪裡問起，先讀[系統分析入門](https://sodahsu.github.io/notes/system-analysis.html)：給沒有工程背景的設計師，用一個虛構的報名案例，把一句需求整理成可以驗收的規格。

想看一個人實際怎麼帶多個 AI 代理人做事，讀完整示範[我的 AI 工作流程](https://sodahsu.github.io/notes/workflow.html)：用 OpenSpec 寫規格、Orca 派工、Git worktree 隔開檔案，先有一段給設計師的「第一次照著做」（一個 AI、兩段提示詞）和一張可以按的圖（呼叫 skill、分頭做、測過才合併），再附一次真實案例、派工單、派工分級表、虛構後台的拆法、看門狗、驗收方法和出過的狀況。

## 怎麼開始

1. 打開[學習中心](https://sodahsu.github.io/notes/learning.html)，選一套教材。已經知道要查什麼，可以用頁面上的「依關鍵字找」。
2. 把教材和 AI 工具並排，跟著提示詞與練習資料做一次。
3. 對照預期成果，確認資料來源與權限沒有問題，再決定要不要採用。

不需要註冊，也不記錄學習進度。教材裡的示範是靜態示意，不會操作你的 AI 帳號或公司系統；模型、額度與權限以你實際使用的版本和公司規定為準。請用虛構或去識別化的資料練習。

網頁的字體與程式都由本站提供。本站用 Google Analytics 統計瀏覽次數，會用 Cookie 分辨是不是同一位訪客，不會傳送你輸入的內容。

## 歡迎分享

歡迎分享、引用、翻譯，也可以改成你們公司的內部教材。只要註明出處「AI 實務學習中心」，附上[網站連結](https://sodahsu.github.io/notes/learning.html)；有改過，就寫明改過。

- 文字和圖：[CC BY 4.0](LICENSE)
- 程式：[MIT](LICENSE-MIT)
- 不包含：Orca 官方截圖、字體，以及各家產品的名稱和商標，照它們原本的授權。

## 參與

- 發現錯字、過時內容或操作對不上，歡迎開 [Issue](https://github.com/sodahsu/notes/issues)。
- 網站怎麼建置、測試與發布，見[維護文件](docs/maintaining.md)；內容與功能的規格見 [SPEC.md](SPEC.md)。
