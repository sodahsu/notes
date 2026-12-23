<script setup>
import Callout from "../Callout.vue";
import Card from "../Card.vue";
import Chapter from "../Chapter.vue";
import Fold from "../Fold.vue";
import Flow from "../Flow.vue";
</script>
<template>
<Chapter id="openspec" group="每天怎麼用" title="OpenSpec 同步" subtitle="Orca 帶 AI 做事，OpenSpec 記下該做成什麼">

      <Flow label="OpenSpec 在一件工作中的用法" :steps="['開工定範圍', '照規格做', '收工比對']" />
      <div class="callout-pair md:grid md:grid-cols-2 md:items-start md:gap-x-6">
      <Callout><b>規格和實際做法不同時：</b>先標記並指定負責人，不可自動改任何一邊。</Callout>
      <Callout><b>沒有證據的規則：</b>標成「待確認」，不讓 AI 自己補。</Callout>
      </div>
      <Fold title="OpenSpec 是什麼、該問哪一句">
        <Callout><b>請區分兩種規格：</b><code>openspec/changes/</code> 用來描述待核准／待實作的意圖；<code>openspec/specs/</code> 僅代表已確認、已實作、已驗證的現行行為。兩者不同時標 SPEC_DRIFT。<b>修改程式時必須在同一變更內評估並同步修改受影響規格與測試。</b></Callout>
        <p class="note">開工前寫下要做什麼、不做什麼、哪些仍待確認；需求變了就改規格，不要只改聊天記憶。Worktree 只處理一個 capability／change；Agent 換人先讀同一份 spec。OpenSpec 看「應該做什麼」、Browser 看「實際長什麼」、Diff 看「程式改了什麼」，三個一起對。</p>
        <Card><strong>每個 Orca 功能旁邊都問一句</strong><p>這一步 OpenSpec 要幫我定範圍、接手、確認 UI 行為，還是驗收？</p></Card>
        </Fold>
      </Chapter>


</template>
