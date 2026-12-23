<script setup>
import FlowMap from '../../components/FlowMap.vue';
import Icon from '../../components/Icon.vue';
import Callout from '../../components/ui/Callout.vue';
import Container from '../../components/ui/Container.vue';
import Disclosure from '../../components/ui/Disclosure.vue';
const rules = [
  { title: '能拆分', text: '每件事能分開做，不用互等。' },
  { title: '能控制', text: '限制 AI 數量、可改檔案與額度。' },
  { title: '能驗收', text: '做完看得出來對不對。' },
];
</script>
<template>
<Container class="pb-12 md:pb-16">
<p>第一次用 Codex 可以先跳過這節，等小任務變多再回來看。GPT-6 Luna 小而快，適合清楚的小任務。UltraCode 是一種做法：拆開工作、多個 AI 同時做再整合，可能比較快，但不保證更準確。</p>
<Callout class="mt-4"><p><strong>別混淆：</strong>UltraCode 不是新模型，也不是官方的 Ultra 功能。Luna 不支援 Ultra，能力也不等於 Astra。</p></Callout>
<h3 id="luna-tasks" class="mt-10 scroll-mt-6 text-lead font-bold">哪些任務適合先交給 Luna？</h3><p class="mt-1 mb-4">清楚、範圍小、看得出對錯的任務，適合先交給 GPT-6 Luna。</p>
<div class="grid gap-4 md:grid-cols-3 md:gap-6"><div class="relative min-w-0 border border-ink bg-surface p-5 md:p-6"><Icon name="check" class="max-lg:absolute max-lg:top-4 max-lg:right-4 max-lg:m-0!" /><strong class="block text-lead font-bold max-lg:pr-14">適合</strong><p class="mt-2">整理文件、比對規格、批次改樣式、備測試資料。</p></div><div class="relative min-w-0 border border-ink bg-surface p-5 md:p-6"><Icon name="search" class="max-lg:absolute max-lg:top-4 max-lg:right-4 max-lg:m-0!" /><strong class="block text-lead font-bold max-lg:pr-14">先拆小｜做完要檢查</strong><p class="mt-2">跨多檔的功能、小範圍修錯。</p></div><div class="relative min-w-0 border-2 border-ink p-5 md:p-6"><Icon name="stop" class="max-lg:absolute max-lg:top-4 max-lg:right-4 max-lg:m-0!" /><strong class="block text-lead font-bold max-lg:pr-14">不要只交給它</strong><p class="mt-2">系統架構、大規模改寫、複雜除錯、資安審查與核准。</p></div></div>
<Disclosure id="luna-effort" class="mt-6 scroll-mt-6" title="Luna 的推理程度怎麼選"><div class="lab-table" tabindex="0" role="region" aria-label="GPT-6 Luna 推理程度用法"><span class="table-scroll-hint">← 左右滑動查看表格 →</span><table class="w-full text-left"><thead><tr><th>推理程度</th><th>Luna 適用情境</th><th>說明</th></tr></thead><tbody><tr><td data-label="推理程度">Low</td><td data-label="Luna 適用情境">明確小修改、資料抽取、格式整理</td><td data-label="說明">官方 Luna 範例</td></tr><tr><td data-label="推理程度">Medium</td><td data-label="Luna 適用情境">需要少量判斷的局部任務</td><td data-label="說明">如環境支援，可作為試行設定</td></tr><tr><td data-label="推理程度">High</td><td data-label="Luna 適用情境">需要分析、修正及驗證的 Worker（接手子任務的子代理）</td><td data-label="說明">官方建議 Luna 一般可從 High 開始；仍先確認實測成本，不必全員預設 High</td></tr><tr><td data-label="推理程度">Extra High</td><td data-label="Luna 適用情境">有清楚限制條件的較困難問題</td><td data-label="說明">官方 Luna 範例；可在結果不足時升級</td></tr><tr><td data-label="推理程度">Max／Ultra</td><td data-label="Luna 適用情境">Max 是單一任務想更久；Ultra 是多代理，Luna 沒有</td><td data-label="說明">官方文件：Luna 支援到 Max，不支援 Ultra；要用 Ultra 請改用 Sol 等模型。</td></tr></tbody></table></div></Disclosure>
<h3 id="luna-fleet" class="mt-10 scroll-mt-6 text-lead font-bold">派工配置：Sol 拆解、Luna 執行、Sol 審查</h3>
<div class="lg:grid lg:grid-cols-2 lg:items-center lg:gap-6"><FlowMap label="拆解：Sol High。執行：Luna × UltraCode，幾個 Luna 同時做不同的小任務，不改同一份檔案。審查：Sol High，檢查成果並決定過不過" from="拆解|Sol High" :items="['執行|Luna','執行|Luna','執行|Luna']" to="審查|Sol High" /><Callout><p><strong>什麼時候該停：</strong>需求不清楚、波及其他部分或一直檢查不過，就停手交回 Sol；必要時請 Astra。</p></Callout></div>
</Container>
<div class="bg-ink text-white">
  <Container class="py-12 md:py-16">
    <h3 id="luna-rules" class="scroll-mt-6 text-balance text-title font-bold">何時值得開 UltraCode，怎麼證明划算？</h3>
    <p class="mt-4">任務能拆分、能控制、能驗收，三項都符合才值得開 UltraCode；簡單的事交給一個 AI 通常更快。</p>
    <ol class="mt-6 grid gap-6 md:mt-8 md:grid-cols-3">
      <li v-for="(rule, index) in rules" :key="rule.title" class="flex gap-4 md:block">
        <span class="block md:mb-3 font-display text-6xl/none font-extrabold text-accent" aria-hidden="true">{{ index + 1 }}</span>
        <div><strong class="block text-lead font-bold">{{ rule.title }}</strong><p class="mt-1">{{ rule.text }}</p></div>
      </li>
    </ol>
  </Container>
</div>
<Container class="py-10 md:py-12">
<Disclosure title="怎麼證明划算：四個指標與第一次試用方法"><div class="lab-table" tabindex="0" role="region" aria-label="UltraCode 成本驗證指標"><span class="table-scroll-hint">← 左右滑動查看表格 →</span><table class="w-full text-left"><thead><tr><th>指標</th><th>看什麼</th></tr></thead><tbody><tr><td data-label="指標">首次通過率</td><td data-label="看什麼">首次驗收是否成功</td></tr><tr><td data-label="指標">重工次數</td><td data-label="看什麼">修改與修正的輪數</td></tr><tr><td data-label="指標">端到端耗時</td><td data-label="看什麼">含排隊、編排與審查</td></tr><tr><td data-label="指標">總額度消耗</td><td data-label="看什麼">含全部代理及重試</td></tr></tbody></table></div><p>第一次試用可選同一批小任務，分別使用 Luna × UltraCode 與 Sol Medium。比較驗收結果、重做次數、總時間及額度；品質沒有下降且總成本較低，才擴大使用。</p></Disclosure>
</Container>
</template>
