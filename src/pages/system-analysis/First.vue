<script setup>
import Callout from '../../components/ui/Callout.vue';
import Disclosure from '../../components/ui/Disclosure.vue';
import SectionTitle from '../../components/ui/SectionTitle.vue';
import Text from './Text.vue';
import { questions, rules } from './case.js';
const known = rules.filter(rule => ['R1', 'R2'].includes(rule.id));
</script>
<template>
  <SectionTitle title="第一個練習">三分鐘，不用裝任何東西。</SectionTitle>
  <div class="space-y-3">
    <p>同事傳來一句需求（虛構）：</p>
    <blockquote class="border-2 border-ink bg-surface px-4 py-3">做一個考試報名系統，審核沒過可以補件。</blockquote>
    <p>先寫下三個你會追問的問題，再看參考解答。</p>
    <Callout role="note" aria-label="安全提醒"><p>練習只用虛構資料。不要把公司文件、客戶資料或真實個資貼給 AI。</p></Callout>
    <Disclosure title="看參考解答" class="answer">
      <p>這三件最容易漏掉，案例裡也還沒有人決定：</p>
      <ul><li v-for="q in questions" :key="q.id"><Text :text="`${q.text}（待確認）`" /></li></ul>
      <p>另外兩件案例已經有答案：</p>
      <ul><li v-for="rule in known" :key="rule.id">{{ rule.text }}（{{ rule.id }}）</li></ul>
    </Disclosure>
  </div>
</template>
