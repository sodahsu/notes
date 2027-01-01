<script setup>
// 十一章共用這一個版型：有 goal 的章節依序是目的、解釋、圖、內容、練習、解答、錯誤、驗收、提示詞
import PromptCopy from '../../components/PromptCopy.vue';
import Disclosure from '../../components/ui/Disclosure.vue';
import Body from './Body.vue';
import Part from './Part.vue';
import FigAccess from './FigAccess.vue';
import FigAsk from './FigAsk.vue';
import FigBoundary from './FigBoundary.vue';
import FigErd from './FigErd.vue';
import FigRules from './FigRules.vue';
import FigStates from './FigStates.vue';
import FigSwimlane from './FigSwimlane.vue';
import FigTrace from './FigTrace.vue';
import { promptRule } from './data.js';
const figures = { access: FigAccess, ask: FigAsk, boundary: FigBoundary, erd: FigErd, rules: FigRules, states: FigStates, swimlane: FigSwimlane, trace: FigTrace };
defineProps({ chapter: { type: Object, required: true } });
</script>
<template>
  <Disclosure :id="chapter.id" class="chapter-row">
    <template #summary><h3>{{ chapter.title }}</h3><span>{{ chapter.summary }}</span></template>
    <div class="space-y-8">
      <template v-if="chapter.goal">
        <Part title="學習目的"><p>{{ chapter.goal }}</p></Part>
        <Part title="白話解釋"><p v-for="line in chapter.plain" :key="line">{{ line }}</p></Part>
      </template>
      <Part v-if="chapter.figure" title="看圖"><component :is="figures[chapter.figure]" /></Part>
      <Part v-for="(block, i) in chapter.blocks" :key="i" :title="block.title">
        <component :is="figures[block.figure]" v-if="block.figure" />
        <Body v-else :block="block" />
      </Part>
      <template v-if="chapter.exercise">
        <Part title="練習">
          <Body v-for="(item, i) in chapter.exercise" :key="i" :block="typeof item === 'string' ? { p: item } : item" />
          <Disclosure title="看參考解答" class="answer"><Body v-for="(item, i) in chapter.answer" :key="i" :block="item" /></Disclosure>
        </Part>
        <Part title="常見錯誤"><Body :block="{ ul: chapter.mistakes }" /></Part>
        <Part title="驗收條件（做到才算完成）"><Body :block="{ ul: chapter.checks }" /></Part>
        <Part title="可以複製給 AI">
          <!-- 不支援 field-sizing 的瀏覽器用 min-height 露出全文 -->
          <PromptCopy :text="`${chapter.prompt}\n${promptRule}`" class="max-w-[36em] [&_button]:mt-3 [&_button]:min-h-11 [&_button]:cursor-pointer [&_button]:border [&_button]:border-ink [&_button]:px-6 [&_button]:font-semibold [&_span]:ml-3 [&_span]:text-note [&_textarea]:block [&_textarea]:field-sizing-content [&_textarea]:w-full [&_textarea]:border [&_textarea]:border-ink [&_textarea]:bg-surface [&_textarea]:px-4 [&_textarea]:py-3 not-supports-[field-sizing:content]:[&_textarea]:min-h-72" />
        </Part>
      </template>
    </div>
  </Disclosure>
</template>
