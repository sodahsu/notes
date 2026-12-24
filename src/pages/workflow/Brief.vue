<script setup>
import Part from './Part.vue';
import Pic from './Pic.vue';
import Prompt from './Prompt.vue';
const briefPrompt = `你負責：＿＿。原因：＿＿
同時還有＿＿在改別的檔案。看到不是你改的變更，不要還原、不要清理。
只能改：＿＿。其他檔案只能讀。
已經定案：＿＿。行不通就停下來問，不要自己改。
完成條件：＿＿都通過。
不要合併、不要上線、不要刪檔案。
做完回報：改了哪些檔案、跑了什麼檢查和結果、沒做或不確定的事。`;
// 派工單上的七格：左欄 1–4、右欄 5–7
const cells = ['任務和原因', '誰在改什麼', '能改哪些', '定案不能改', '完成和檢查', '何時停下問', '回報什麼'];
const at = i => ({ x: i < 4 ? 20 : 166, y: 48 + (i % 4) * 48 });
</script>
<template>
  <div class="space-y-8">
    <Pic>
      <template #pic>
      <svg viewBox="0 0 320 248" role="img" aria-label="示意圖：一張派工單要寫七件事。1 負責什麼、為什麼要做。2 同時還有誰、在改什麼。3 只能改哪些檔案。4 哪些已經定案，不能改。5 怎樣算完成，要跑哪些檢查。6 什麼情況停下來問。7 回報要寫什麼。" font-size="15" fill="#111">
        <path d="M6 4H290L314 28V244H6z" fill="#f4f4f2" stroke="#111" stroke-width="4" />
        <path d="M290 4V28H314" fill="none" stroke="#111" stroke-width="3" />
        <text x="20" y="30" font-weight="700">派工單</text>
        <g v-for="(cell, i) in cells" :key="cell">
          <rect :x="at(i).x" :y="at(i).y" width="138" height="40" fill="#fff" stroke="#111" stroke-width="3" />
          <rect :x="at(i).x" :y="at(i).y" width="28" height="40" />
          <text :x="at(i).x + 14" :y="at(i).y + 25" text-anchor="middle" fill="#fff" font-weight="700">{{ i + 1 }}</text>
          <text :x="at(i).x + 36" :y="at(i).y + 25">{{ cell }}</text>
        </g>
      </svg>
      </template>
      <p>代理人看不到我和主調度的對話。派工單沒寫的，它不會知道。</p>
      <h4 class="font-bold">好幾個人做同一類工作</h4>
      <p>共同規則只寫一份，放進每一張。退件單只寫要補的。</p>
    </Pic>
    <Part title="複製這張，填上空格">
      <Prompt :text="briefPrompt" class="not-supports-[field-sizing:content]:[&_textarea]:min-h-112 md:not-supports-[field-sizing:content]:[&_textarea]:min-h-88 lg:not-supports-[field-sizing:content]:[&_textarea]:min-h-64" />
    </Part>
  </div>
</template>
