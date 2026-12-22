<script setup>
import Disclosure from '../../components/ui/Disclosure.vue';
import { ADVANCED_TOPICS } from './data.js';

const emit = defineEmits(['reveal']);
</script>

<template>
  <Disclosure class="library-panel advanced-panel border! border-ink! bg-surface px-4 max-md:-mx-5 max-md:border-x-0! md:px-6" id="advanced">
    <template #summary>
      <span class="library-label min-w-0 py-2">
        <strong class="block text-card font-bold text-balance">依工作需要選學進階功能</strong>
        <span class="block text-body font-normal text-ink-2">依工作需求選擇功能，不必先完成初階。</span>
      </span>
    </template>
    <div class="advanced-content">
      <p>先選一個工作上需要的功能，閱讀操作圖解及資安提醒。再跟著章內練習操作，對照參考成果核對。不必一次學完。</p>
      <div class="advanced-grid my-6 grid gap-3 md:grid-cols-2 lg:grid-cols-3 lg:gap-4" id="advanced-grid">
        <a
          v-for="topic in ADVANCED_TOPICS"
          :key="topic.id"
          :href="'#' + topic.id"
          class="advanced-choice group flex min-w-0 flex-col gap-1 border border-ink bg-bg p-4"
          @click="emit('reveal', topic.id)"
        >
          <span class="text-note font-semibold text-ink-2">{{ topic.task }}</span>
          <strong class="text-lead font-bold underline-offset-4 group-hover:underline">{{ topic.name }}</strong>
          <span class="text-note text-ink-2">{{ topic.desc }}</span>
          <span class="mt-auto pt-2 text-note font-semibold">跟著做 →</span>
        </a>
      </div>
      <div class="callout warning">
        進階功能可能讀寫資料、執行程式或操作外部工具。使用前先確認公司授權與手動核准方式；未通過測試，不要直接處理正式資料。
      </div>
    </div>
  </Disclosure>
</template>
