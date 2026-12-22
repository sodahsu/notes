<script setup>
import SectionHeading from "../../../components/SectionHeading.vue";
</script>
<template>
<section id="planning" class="section">
    <div class="section-card">
      <div class="section-head">
        <div><SectionHeading number="05" eyebrow="計畫與規格" title="計畫與規格" /><p class="chapter-subtitle">先把問題與驗收寫清楚，再決定要不要派 AI</p></div>
      </div>
      <div class="sop" aria-label="AI 計畫審查流程">
        <span class="node">需求與來源</span><span class="arrow">→</span>
        <span class="node">只讀不改的調查</span><span class="arrow">→</span>
        <span class="node spec">草擬計畫</span><span class="arrow">→</span>
        <span class="node">人工確認</span><span class="arrow">→</span>
        <span class="node">分工執行</span><span class="arrow">→</span>
        <span class="node">驗收與交接</span>
      </div>
      <div class="callout"><b>重要界線：</b>只整理文件，不必開工作資料夾。要改專案檔案、開發或測試，才照權限進行。AI 不能代替 PM、SA 或業務負責人核准。</div>
      <details class="lab-accordion">
        <summary>三種分工與計畫提示詞</summary>
        <div class="detail-body">
        <div class="callout"><b>重要界線：</b>文件分析不必預設建立 Git Worktree。只有要修改版本控管內容、開發或測試時才依實際權限使用。Orchestration 的 Worker 也不能取代 PM、SA 或業務負責人的核准。</div>
        <p>Planning 是一種工作方法，不是 Orca 內建的專案管理模組。PM／SA、設計師與工程師都可用 Agent 整理證據、範圍、依賴、風險與驗收；計畫仍須由有權責的人核准。</p>
        <div class="grid three" style="margin-top:14px;">
        <div class="card"><strong>簡單任務｜Solo</strong><p>單一 Agent 調查與列出修改方案。適合小幅文件修訂、單一 UI 缺陷；不為了形式而開多個 Worker。</p></div>
        <div class="card"><strong>複雜分析｜Recon Fleet</strong><p>多個唯讀角色從需求、流程、技術、測試角度交叉檢視；由一個協調者整合證據，先不修改檔案。</p></div>
        <div class="card"><strong>獨立功能｜Worktree Fleet</strong><p>只有可獨立驗收、檔案邊界清楚的多功能實作，才各開一個 Worktree。相同功能的 UI、Mock、互動通常同一個 Worktree。</p></div>
      </div>
        <div class="prompt">
        <div class="label">通用 Planning 提示詞｜先貼給 Agent，確認後才開工</div>
        <pre>你是這次工作的計畫協調者，現在只做唯讀分析，不能修改程式、文件或 Git。
先檢查我提供的需求來源、現況、既有規格及可取得的專案證據。
請輸出：
1. 目標、非目標、已確認的依據
2. 需求與目前行為的差距
3. 建議步驟、相依關係、負責角色及交付物
4. 必須修改／不可修改的範圍
5. 待確認的業務規則、風險及替代方案
6. 每一階段的驗收方式與決策者
7. 建議使用 Solo、唯讀並行分析或 Worktree 多代理的原因
把「已確認」「推論」「待確認」分開，不得把 AI 猜測寫成正式規格。
最後標示：計畫完成，尚未執行。等待人工核准。</pre>
      </div>
        </div>
      </details>
      <p class="chapter-back"><a href="#chapter-toc">回本頁目錄</a></p>
    </div>
  </section>


</template>
