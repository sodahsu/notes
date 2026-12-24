<script setup>
// 整個流程：一格是一步，整格點了到那一段。mine 的編號和標籤用橘色（HUB-31）
import Person from './Person.vue';
import Robot from './Robot.vue';
import { steps } from './steps.js';
// 不讀字也看得出先後：每格一張小圖，圖裡不放字
const pictures = {
  spec: '示意圖：我寫一份規格。',
  dispatch: '示意圖：主調度發三張派工單。',
  worktree: '示意圖：三個代理人各在自己的資料夾裡同時做。',
  check: '示意圖：三條分支合併成一條，打勾通過。',
  launch: '示意圖：我按下按鈕上線。',
};
</script>
<template>
  <!-- 不用 .steps：那是 #flow 的編號清單。箭頭只是裝飾；每格後面都放一個，五格才一樣寬，最後一個藏起來再用負邊距抵掉。
       橫排時用 contents 拆掉內層，排成四行：圖、編號和名稱、標籤、說明。圖在 DOM 裡排最後，格子的文字才以編號開頭 -->
  <ol class="@container space-y-1.5 xl:-mr-7 xl:flex xl:space-y-0" aria-label="整個流程">
    <li v-for="(step, i) in steps" :key="step.id" class="min-w-0 xl:flex xl:flex-1">
      <a :href="`#${step.id}`" :class="['flex min-w-0 flex-1 gap-3 border-2 px-2 py-1.5 no-underline md:w-[100cqw] xl:w-auto xl:flex-wrap xl:content-start xl:items-center xl:gap-y-2', step.mine ? 'border-accent' : 'border-ink']">
        <span :class="['shrink-0 self-start text-center font-bold', step.mine ? 'bg-accent' : 'bg-ink text-white']" style="width:32px;line-height:32px">{{ i + 1 }}</span>
        <span class="block min-w-0 flex-1 xl:contents">
          <span class="flex flex-wrap items-center gap-x-2 xl:contents">
            <span class="text-lead font-bold">{{ step.name }}</span>
            <span class="contents xl:flex xl:basis-full xl:flex-wrap xl:items-center xl:gap-x-2">
              <span class="bg-ink px-2 text-note font-bold text-white">{{ step.tool }}</span>
              <span v-if="step.mine" class="bg-accent px-1.5 text-xs font-bold">由我決定</span>
            </span>
          </span>
          <span class="mt-1 block xl:mt-0 xl:basis-full">{{ step.text }}</span>
        </span>
        <svg viewBox="0 0 160 96" role="img" :aria-label="pictures[step.id]" class="h-auto w-20 shrink-0 self-center fill-ink xl:order-first xl:h-12 xl:w-full xl:basis-full">
          <template v-if="step.id === 'spec'">
            <Person :x="40" :y="52" :size="1.7" />
            <path d="M84 6h46l18 18v66H84z" fill="#f4f4f2" stroke="#111" stroke-width="5" />
            <path d="M96 36h40M96 52h40M96 68h26" stroke="#111" stroke-width="6" />
          </template>
          <template v-else-if="step.id === 'dispatch'">
            <Robot :x="36" :y="56" :size="1.3" />
            <path d="M70 52L112 18M70 52H112M70 52L112 82" stroke="#111" stroke-width="4" />
            <g v-for="y in [4, 37, 68]" :key="y">
              <path :d="`M112 ${y}h38v26h-38z`" fill="#f4f4f2" stroke="#111" stroke-width="4" />
              <path :d="`M120 ${y + 9}h22M120 ${y + 17}h14`" stroke="#111" stroke-width="3" />
            </g>
          </template>
          <template v-else-if="step.id === 'worktree'">
            <g v-for="x in [3, 57, 111]" :key="x">
              <path :d="`M${x} 18h20v10h26v52h-46z`" fill="#f4f4f2" stroke="#111" stroke-width="4" />
              <Robot :x="x + 23" :y="60" :size="0.68" />
            </g>
          </template>
          <template v-else-if="step.id === 'check'">
            <path d="M6 14H34L66 48H6M6 82H34L66 48H92" fill="none" stroke="#111" stroke-width="6" />
            <path d="M92 18h60v60H92z" fill="#f4f4f2" stroke="#111" stroke-width="5" />
            <path d="M106 48l12 13 22-26" fill="none" stroke="#111" stroke-width="8" />
          </template>
          <template v-else>
            <Person :x="36" :y="52" :size="1.7" />
            <path d="M56 46L116 46V56" fill="none" stroke="#ff4a1c" stroke-width="10" />
            <path d="M94 56h44v18H94z" fill="#ff4a1c" />
            <path d="M82 74h68v16H82z" />
          </template>
        </svg>
      </a>
      <span :class="['hidden shrink-0 self-center text-center text-2xl xl:block', { invisible: i === steps.length - 1 }]" style="width:28px" aria-hidden="true">→</span>
    </li>
  </ol>
</template>
