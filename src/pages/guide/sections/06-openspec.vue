<script setup>
import SectionHeading from "../../../components/SectionHeading.vue";
</script>
<template>
<section id="openspec" class="section">
    <div class="section-card">
      <div class="section-head">
        <div><SectionHeading number="06" eyebrow="每天怎麼用" title="OpenSpec 同步" /><p class="chapter-subtitle">Orca 帶 AI 做事，OpenSpec 記下該做成什麼</p></div>
      </div>

      <div class="grid three">
        <div class="card accent"><strong>開工前：定範圍</strong><p>寫下要做什麼、不做什麼、哪些待確認。一個工作資料夾只做這件事。</p></div>
        <div class="card accent"><strong>實作中：當共同語言</strong><p>換一個 AI 時，先讀同一份規格（OpenSpec）。需求變了就改規格，不要只在聊天裡改。</p></div>
        <div class="card accent"><strong>收工前：拿來對答案</strong><p>規格寫「該做什麼」，畫面是「做成什麼」，修改對照是「改了什麼」。三個一起比。</p></div>
      </div>

      <div class="callout"><b>分清楚兩種規格：</b>「打算改的」和「已確認做到的」要分開放。批准的需求和實際做法不同時，先標記並指定負責人，不可自動改任何一邊。<b>改程式時，同一次修改就要檢查並更新相關規格與測試。</b></div>

      <div class="grid two" style="margin-top:14px;">
        
        <div class="card"><strong>未知就保持未知</strong><p>沒有證據的業務規則，不要讓 AI 自己補成規定。先標成「待確認」。</p></div>
      </div>
      <details class="lab-accordion">
        <summary>OpenSpec 是什麼、該問哪一句</summary>
        <div class="detail-body">
        <div class="callout"><b>請區分兩種規格：</b><code>openspec/changes/</code> 用來描述待核准／待實作的意圖；<code>openspec/specs/</code> 僅代表已確認、已實作、已驗證的現行行為。若批准需求與實作不同，先標 SPEC_DRIFT 並指定 Owner，不可自動改寫任何一邊。<b>修改程式時必須在同一變更內評估並同步修改受影響規格與測試。</b></div>
        <p class="note"><b>工程用語原文：</b>這次要做什麼、不做什麼、哪些仍待確認。Worktree 只處理這個 capability / change。Agent 換人先讀同一份 spec。需求真的變了，更新規格；不要只改聊天記憶。OpenSpec 看「應該做什麼」、Browser 看「實際長什麼」、Diff 看「程式改了什麼」。三個一起對。SA / prototype / Mock 沒證據的業務規則，不要讓 AI 自己補成「既定規格」。標成待確認。</p>
        <p>OpenSpec 是與 Orca 搭配的規格工作流，不是 Orca 內建功能。它應出現在開工、AI 接手、UI 修改、Diff Review 與完成驗收。</p>
        <div class="card"><strong>每個 Orca 功能旁邊都問一句</strong><p>這一步 OpenSpec 要幫我定範圍、接手、確認 UI 行為，還是驗收？</p></div>
        </div>
      </details>
      <p class="chapter-back"><a href="#chapter-toc">回本頁目錄</a></p>
    </div>
  </section>


</template>
