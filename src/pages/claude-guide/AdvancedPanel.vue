<script setup>
import Disclosure from '../../components/ui/Disclosure.vue';
import { ADVANCED_TOPICS } from './data.js';
import AdvancedPic from './art/AdvancedPic.vue';

const emit = defineEmits(['reveal']);
</script>

<template>
  <Disclosure class="library-panel advanced-panel chapter-row" id="advanced">
    <template #summary><h2>依工作需要選學進階功能</h2><span>不必先完成初階</span></template>
    <div class="advanced-content">
      <div class="advanced-grid grid gap-3 md:grid-cols-2 lg:grid-cols-4 lg:gap-4" id="advanced-grid">
        <a
          v-for="topic in ADVANCED_TOPICS"
          :key="topic.id"
          :href="'#' + topic.id"
          class="advanced-choice group flex min-w-0 items-center gap-3 border border-ink bg-bg p-3 max-[359px]:flex-col max-[359px]:items-stretch md:flex-col md:items-stretch md:gap-2"
          @click="emit('reveal', topic.id)"
        >
          <AdvancedPic :id="topic.id" class="w-[55%] shrink-0 max-[359px]:w-full md:w-full md:max-w-60" />
          <span class="flex min-w-0 flex-1 flex-col gap-1">
            <span class="text-note font-semibold text-ink-2">{{ topic.task }}</span>
            <strong class="text-lead font-bold underline-offset-4 group-hover:underline">{{ topic.name }}</strong>
            <span class="text-note text-ink-2">{{ topic.desc }}</span>
            <span class="text-note font-semibold">跟著做 →</span>
          </span>
        </a>
        <div class="callout warning m-0! self-center">
          進階功能可能讀寫資料、執行程式或操作外部工具。使用前先確認公司授權與手動核准方式；未通過測試，不要直接處理正式資料。
        </div>
      </div>
    </div>
  </Disclosure>
</template>
