<script setup>
// 真實案例照同一組五步走：名稱和由誰決定讀 steps.js，這裡只寫發生的事
import { steps } from './steps.js';
const happened = [
  '我問能不能改成 Vue。主調度先講代價，我才說「派 Sonnet」。規格開工後才補，順序反了。',
  '拆成三份，先確認檔案不重疊。後來加的搜尋優化排第二批。',
  '第二批要用第一批的按鈕和卡片，等合併、測過才開工。',
  '手冊測試全過，還是退回三點，例如手機版太長。合併撞到四個檔案，多半是共用的規格和測試。',
  '整套測試過了，先進開發版。我說「發布」才換正式站。',
];
</script>
<template>
  <!-- 桌機兩欄，五步才不會拖成一長條 -->
  <ol class="steps max-md:[&>li+li]:mt-3! lg:grid lg:grid-cols-2 lg:gap-x-12 lg:gap-y-4 lg:[&>li]:mt-0!">
    <li v-for="(step, i) in steps" :key="step.id" class="marker:text-lg">
      <p class="text-lg font-bold">{{ step.name }}<span :class="['ml-2 inline-block border px-1.5 text-xs font-bold', step.mine ? 'border-accent bg-accent' : 'border-ink']">{{ step.mine ? '由我決定' : 'AI 做' }}</span></p>
      <p class="mt-1">{{ happened[i] }}</p>
    </li>
  </ol>
</template>
