<script setup>
import Callout from "../Callout.vue";
import Card from "../Card.vue";
import Chapter from "../Chapter.vue";
import Flow from "../Flow.vue";
</script>
<template>
<Chapter id="openspec" title="OpenSpec 同步" description="開工、實作、收工各要核對什麼">

      <Flow label="OpenSpec 在一件工作中的用法" :steps="['開工定範圍', '照規格做', '收工比對']" />
      <div class="callout-pair md:grid md:grid-cols-2 md:items-start md:gap-x-6">
      <Callout><b>規格和實際做法不同時：</b>先標記並指定負責人，不可自動改任何一邊。</Callout>
      <Callout><b>沒有證據的規則：</b>標成「待確認」，不讓 AI 自己補。</Callout>
      </div>
      <div class="detail-body max-w-none!">
        <h3>兩種規格、同步步驟與檢查提示詞</h3>
        <Callout>
          <p><b>請區分兩種規格：</b></p>
          <ul>
            <li><code>openspec/changes/</code> 用來描述待核准／待實作的意圖。</li>
            <li><code>openspec/specs/</code> 僅代表已確認、已實作、已驗證的現行行為。</li>
          </ul>
          <p>兩者不同時標 SPEC_DRIFT。<b>修改程式時必須在同一變更內評估並同步修改受影響規格與測試。</b></p>
        </Callout>
        <ul>
          <li>開工前寫下要做什麼、不做什麼、哪些仍待確認。</li>
          <li>需求變了就改規格，不要只改聊天記憶。</li>
          <li>Worktree 只處理一個 capability／change。</li>
          <li>Agent 換人先讀同一份 spec。</li>
          <li>OpenSpec 看「應該做什麼」、Browser 看「實際長什麼」、Diff 看「程式改了什麼」，三個一起對。</li>
        </ul>
        <Card><strong>每個 Orca 功能旁邊都問一句</strong><p>這一步 OpenSpec 要幫我定範圍、接手、確認 UI 行為，還是驗收？</p></Card>
        <h3>規格與文件要同步修改，不能只修改 AI Prompt</h3>
        <ol class="steps">
          <li><strong>先確認來源：</strong>業務意圖看核准需求，現行行為看 API、程式與實測。不同時標成 SPEC_DRIFT，交 SA／業務負責人判斷。</li>
          <li><strong>同一變更同步：</strong>需求或功能改變時，更新 Change／Scenario、受影響設計與 API／Mock 契約，以及測試案例；未實作／未確認規則留在 Change。</li>
          <li><strong>經驗證才成現行規格：</strong>只把確認且實作驗證的行為整理到 openspec/specs/，別讓 Mock 或 AI 推論變成系統真實規則。</li>
      </ol>
        <div class="prompt">
        <div class="label">規格漂移檢查 Prompt（預設唯讀）</div>
        <pre>請以唯讀稽核角度比較已批准需求、OpenSpec、SA 原型、Mock、OpenAPI、前後端實作與測試。
區分：已確認業務意圖／可重現現況／推測／衝突。
標出 INTENT_GAP、CONTRACT_GAP、IMPLEMENTATION_DRIFT、SPEC_DRIFT、UNKNOWN，
每一項列來源路徑、影響、責任人、建議的最小修正。
沒有批准和驗證的規則不得寫入 openspec/specs/。
只回報差異；經批准後才更新 Change、程式、文件與驗收測試。</pre>
      </div>
      </div>
      </Chapter>


</template>
