<script setup>
// 整個流程：一格是一步，整格點了到那一段。mine 的編號和標籤用橘色（HUB-31）
import { steps } from './steps.js';
</script>
<template>
  <!-- 不用 .steps：那是 #flow 的編號清單。箭頭只是裝飾；每格後面都放一個，五格才一樣寬，最後一個藏起來再用負邊距抵掉。
       橫排時用 contents 拆掉內層，排成三行：編號和名稱、標籤、說明 -->
  <ol class="@container space-y-2 xl:-mr-7 xl:flex xl:space-y-0" aria-label="整個流程">
    <li v-for="(step, i) in steps" :key="step.id" class="min-w-0 xl:flex xl:flex-1">
      <a :href="`#${step.id}`" :class="['flex min-w-0 flex-1 gap-3 border-2 p-2 no-underline md:w-[100cqw] xl:w-auto xl:flex-wrap xl:content-start xl:items-center xl:gap-y-2', step.mine ? 'border-accent' : 'border-ink']">
        <span :class="['shrink-0 self-start text-center font-bold', step.mine ? 'bg-accent' : 'bg-ink text-white']" style="width:32px;line-height:32px">{{ i + 1 }}</span>
        <span class="block min-w-0 xl:contents">
          <span class="flex flex-wrap items-center gap-x-2 xl:contents">
            <span class="text-lead font-bold">{{ step.name }}</span>
            <span class="contents xl:flex xl:basis-full xl:flex-wrap xl:items-center xl:gap-x-2">
              <span class="bg-ink px-2 text-note font-bold text-white">{{ step.tool }}</span>
              <span v-if="step.mine" class="bg-accent px-1.5 text-xs font-bold">由我決定</span>
            </span>
          </span>
          <span class="mt-1 block xl:mt-0 xl:basis-full">{{ step.text }}</span>
        </span>
      </a>
      <span :class="['hidden shrink-0 self-center text-center text-2xl xl:block', { invisible: i === steps.length - 1 }]" style="width:28px" aria-hidden="true">→</span>
    </li>
  </ol>
</template>
