<script setup>
import PicRow from './PicRow.vue';
import FleetPic from './FleetPic.vue';
import TaskPic from './TaskPic.vue';
import RulePic from './RulePic.vue';
import MetricPic from './MetricPic.vue';
import Callout from '../../components/ui/Callout.vue';
import Disclosure from '../../components/ui/Disclosure.vue';
const rules = [
  { title: '能拆分', text: '每件事能分開做，不用互等。' },
  { title: '能控制', text: '限制 AI 數量、可改檔案與額度。' },
  { title: '能驗收', text: '做完看得出來對不對。' },
];
const metrics = [
  { name: '首次通過率', text: '首次驗收是否成功' },
  { name: '重工次數', text: '修改與修正的輪數' },
  { name: '端到端耗時', text: '含排隊、編排與審查' },
  { name: '總額度消耗', text: '含全部代理及重試' },
];
</script>
<template>
<h3 id="luna" class="mt-10 mb-2 scroll-mt-6 text-lead font-bold">Luna × UltraCode：把小任務分給多個 AI</h3>
<p>GPT-6 Luna 小而快，UltraCode 是一種做法：拆開工作、多個 AI 同時做再整合，可能比較快，但不保證更準確。</p>
<Callout class="mt-4" aria-label="別混淆"><p><strong>別混淆：</strong>UltraCode 不是新模型，也不是官方的 Ultra 功能。Luna 不支援 Ultra，能力也不等於 Astra。</p></Callout>
<h3 id="luna-tasks" class="mt-10 mb-1 scroll-mt-6 text-lead font-bold">哪些任務適合先交給 Luna？</h3><p class="mb-4">清楚、範圍小、看得出對錯的任務。</p>
<div class="grid gap-4 md:gap-6 lg:grid-cols-3"><div class="min-w-0 border border-ink bg-surface p-5 md:p-6"><TaskPic kind="fit" /><strong class="mt-3 block text-lead font-bold">適合</strong><p class="mt-2">整理文件、比對規格、批次改樣式、備測試資料。</p></div><div class="min-w-0 border border-ink bg-surface p-5 md:p-6"><TaskPic kind="split" /><strong class="mt-3 block text-lead font-bold">先拆小｜做完要檢查</strong><p class="mt-2">跨多檔的功能、小範圍修錯。</p></div><div class="min-w-0 border-2 border-ink p-5 md:p-6"><TaskPic kind="keep" /><strong class="mt-3 block text-lead font-bold">不要只交給它</strong><p class="mt-2">系統架構、大規模改寫、複雜除錯、資安審查與核准。</p></div></div>
<Disclosure id="luna-effort" class="mt-6 scroll-mt-6" title="Luna 的推理程度怎麼選"><table class="block w-full text-left" aria-label="GPT-6 Luna 推理程度用法"><thead class="sr-only"><tr><th scope="col">推理程度</th><th scope="col">Luna 適用情境</th><th scope="col">說明</th></tr></thead><tbody class="block border-t border-ink"><tr class="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-x-3 border-b border-line-soft py-2 md:grid-cols-[8rem_minmax(0,1fr)_minmax(0,1fr)]"><th scope="row" class="row-span-2 font-normal md:row-span-1">Low</th><td>明確小修改、資料抽取、格式整理</td><td class="col-start-2 text-ink-2 md:col-start-3"></td></tr><tr class="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-x-3 border-b border-line-soft py-2 md:grid-cols-[8rem_minmax(0,1fr)_minmax(0,1fr)]"><th scope="row" class="row-span-2 font-normal md:row-span-1">Medium</th><td>需要少量判斷的局部任務</td><td class="col-start-2 text-ink-2 md:col-start-3">如環境支援，可作為試行設定</td></tr><tr class="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-x-3 border-b border-line-soft py-2 md:grid-cols-[8rem_minmax(0,1fr)_minmax(0,1fr)]"><th scope="row" class="row-span-2 font-normal md:row-span-1">High</th><td>需要分析、修正及驗證的 Worker（接手子任務的子代理）</td><td class="col-start-2 text-ink-2 md:col-start-3">官方建議 Luna 一般可從 High 開始；仍先確認實測成本，不必全員預設 High</td></tr><tr class="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-x-3 border-b border-line-soft py-2 md:grid-cols-[8rem_minmax(0,1fr)_minmax(0,1fr)]"><th scope="row" class="row-span-2 font-normal md:row-span-1">Extra High</th><td>有清楚限制條件的較困難問題</td><td class="col-start-2 text-ink-2 md:col-start-3">可在結果不足時升級</td></tr><tr class="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-x-3 border-b border-line-soft py-2 md:grid-cols-[8rem_minmax(0,1fr)_minmax(0,1fr)]"><th scope="row" class="row-span-2 font-normal md:row-span-1">Max／Ultra</th><td>Max 是單一任務想更久；Ultra 是多代理，Luna 沒有</td><td class="col-start-2 text-ink-2 md:col-start-3">官方文件：Luna 支援到 Max，不支援 Ultra；要用 Ultra 請改用 Sol 等模型。</td></tr></tbody></table><p>Low 和 Extra High 的情境是官方 Luna 範例。</p></Disclosure>
<h3 id="luna-fleet" class="mt-10 scroll-mt-6 text-lead font-bold">派工配置：Sol 拆解、Luna 執行、Sol 審查</h3>
<PicRow class="mt-4">
<template #pic><FleetPic /></template>
<Callout aria-label="什麼時候該停"><p><strong>什麼時候該停：</strong>需求不清楚、波及其他部分或一直檢查不過，就停手交回 Sol；必要時請 Astra。</p></Callout>
</PicRow>
<div class="mt-10 bg-ink p-5 text-white md:p-8">
    <h3 id="luna-rules" class="scroll-mt-6 text-balance text-title font-bold">何時值得開 UltraCode，怎麼證明划算？</h3>
    <p class="mt-4">三項都符合才值得開 UltraCode；簡單的事交給一個 AI 通常更快。</p>
    <ol class="mt-6 grid gap-6 md:mt-8 md:grid-cols-3">
      <li v-for="(rule, index) in rules" :key="rule.title" class="grid grid-cols-[auto_minmax(0,1fr)] content-start items-center gap-x-4 gap-y-2">
        <span class="text-title/none font-bold text-accent" aria-hidden="true">{{ index + 1 }}</span>
        <strong class="text-lead font-bold">{{ rule.title }}</strong>
        <RulePic class="col-span-2" :kind="index" />
        <p class="col-span-2">{{ rule.text }}</p>
      </li>
    </ol>
</div>
<h4 class="pt-4 text-lead font-bold">四個指標與第一次試用方法</h4>
<ul class="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-6">
  <li v-for="(metric, index) in metrics" :key="metric.name" class="min-w-0 border border-ink bg-surface p-3 md:p-5"><MetricPic :kind="index" /><strong class="mt-2 block font-bold">{{ metric.name }}</strong><p>{{ metric.text }}</p></li>
</ul><p>第一次試用可選同一批小任務，分別使用 Luna × UltraCode 與 Sol Medium。比較驗收結果、重做次數、總時間及額度；品質沒有下降且總成本較低，才擴大使用。</p>
</template>
