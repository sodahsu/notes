<script setup>
import Callout from "../Callout.vue";
import Chapter from "../Chapter.vue";
import Lead from "../Lead.vue";
import SpecFolders from "../art/SpecFolders.vue";
import Glyph from "../art/Glyph.vue";
</script>
<template>
<Chapter id="openspec" title="OpenSpec 同步" description="開工、實作、收工各要核對什麼">
      <Lead>
        <template #pic><SpecFolders /></template>
        <ul class="list-none! space-y-2 pl-0!">
          <li><code>openspec/changes/</code>：想改、還沒核准或還沒做的。</li>
          <li><code>openspec/specs/</code>：只放確認過、做好、驗過的現行做法。</li>
        </ul>
        <Callout><b>規格和實際做法不同時：</b>先標記、指定負責人。不能自動改任何一邊。</Callout>
        <Callout><b>沒有證據的規則：</b>標成「待確認」，不讓 AI 自己補。</Callout>
      </Lead>
      <ul class="grid list-none! grid-cols-3 gap-3 pl-0! text-center md:gap-6">
        <li><Glyph name="spec" class="mx-auto w-20 md:w-28" /><p class="mt-1"><b class="block">OpenSpec</b>應該做什麼</p></li>
        <li><Glyph name="screen" class="mx-auto w-20 md:w-28" /><p class="mt-1"><b class="block">Browser</b>實際長什麼</p></li>
        <li><Glyph name="diff" class="mx-auto w-20 md:w-28" /><p class="mt-1"><b class="block">Diff</b>程式改了什麼</p></li>
      </ul>
      <div class="grid gap-4 md:grid-cols-2 md:items-start md:gap-x-8">
        <div class="space-y-3">
          <h3 class="font-bold">三個要一起對。需求改了，規格也要跟著改，不能只改提示詞</h3>
          <ol class="steps">
            <li><strong>開工：</strong>寫下做什麼、不做什麼、哪些待確認。
              <p class="mt-1.5">該做什麼，看核准的需求。現在怎麼跑，看 API、程式和實測。</p>
              <p class="mt-1.5">兩邊不一樣，標 SPEC_DRIFT（規格對不上），交 SA 或業務負責人決定。</p>
              <p class="mt-1.5">一個工作樹只做一個功能或一項變更。</p></li>
            <li><strong>實作：</strong>需求改了，規格變更（Change／Scenario）、設計、API／Mock 約定和測試一起改。
              <p class="mt-1.5">沒做完、沒確認的規則，留在 Change。換 AI 接手，先讀同一份規格。</p></li>
            <li><strong>收工：</strong>只把確認過、做出來也驗過的行為寫進 openspec/specs/。
              <p class="mt-1.5">別把假資料或 AI 猜的事當成系統規則。</p></li>
          </ol>
        </div>
        <div class="prompt min-w-0">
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
