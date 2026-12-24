<script setup>
// 真實案例照同一組五步走：名稱和由誰決定讀 steps.js，這裡只寫發生的事
import { steps } from './steps.js';
const happened = [
  '「可以大改版改成 Vue？」主調度先講代價，我才說「派 Sonnet」。規格開工後才補，這次順序反了。',
  '拆成三份，先確認不會改到同一批檔案。我又說要做搜尋優化，排進第二批。',
  '第二批要用第一批的按鈕和卡片，等它合併、測過才開工。',
  '手冊測試全過，還是退回三點，例如手機版太長。合併時撞到四個檔案，多半是大家共用的規格和測試。',
  '整套測試過了，先進還沒上線的開發版。當天晚上我說「發布」，才換正式站。',
];
</script>
<template>
  <!-- 兩欄對齊章節列（main.css 的 .chapter-row>summary），左欄扣掉 .steps 的內縮。
       li 維持 36em、由內層 div 撐到整列寬：文字行長仍在 36em 內，HUB-24 的行長檢查量的是 li 寬度 -->
  <ol class="steps @container">
    <li v-for="(step, i) in steps" :key="step.id" class="marker:text-lg">
      <div class="md:grid md:w-[100cqw] md:grid-cols-[calc(18rem-1.75em)_minmax(0,1fr)] md:items-baseline md:gap-x-4 lg:grid-cols-[calc(22rem-1.75em)_minmax(0,1fr)]">
        <p class="text-lg font-bold">{{ step.name }}<span :class="['ml-2 inline-block border px-1.5 text-xs font-bold', step.mine ? 'border-accent bg-accent' : 'border-ink']">{{ step.mine ? '由我決定' : 'AI 做' }}</span></p>
        <div class="mt-2 md:mt-0">
          <p>{{ happened[i] }}</p>
        </div>
      </div>
    </li>
  </ol>
</template>
