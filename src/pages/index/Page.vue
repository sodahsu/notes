<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue';
import SiteNav from '../../components/SiteNav.vue';
import PageHeader from '../../components/PageHeader.vue';
import Hero from '../../components/Hero.vue';
import SectionHeading from '../../components/SectionHeading.vue';
import Callout from '../../components/Callout.vue';
import NextTopic from '../../components/NextTopic.vue';
import SiteFooter from '../../components/SiteFooter.vue';
import { missions, oldSections } from './data.js';
import './page.css';

const selectedId = ref(missions[0].id);
const selected = computed(() => missions.find(item => item.id === selectedId.value));
const expanded = ref(false);
const copyStatus = ref('');
const promptField = ref(null);
const promptDetails = ref(null);
const tabs = ref([]);
function choose(id, focus = false) {
  selectedId.value = id;
  expanded.value = false;
  copyStatus.value = '';
  if (promptDetails.value) promptDetails.value.open = false;
  if (focus) nextTick(() => tabs.value.find(tab => tab?.id === id)?.focus());
}
function moveTab(event, index) {
  const keys = ['ArrowRight', 'ArrowLeft', 'Home', 'End'];
  if (!keys.includes(event.key)) return;
  event.preventDefault();
  const next = event.key === 'Home' ? 0 : event.key === 'End' ? missions.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : -1) + missions.length) % missions.length;
  choose(missions[next].id, true);
}
async function copyPrompt() {
  const previous = selectedId.value;
  try {
    if (!navigator.clipboard?.writeText) throw new Error('clipboard unavailable');
    await navigator.clipboard.writeText(selected.value.prompt);
    if (previous === selectedId.value) copyStatus.value = '已複製，可以貼到 Agent。';
  } catch {
    if (previous === selectedId.value) {
      promptField.value?.focus();
      promptField.value?.select();
      copyStatus.value = '無法自動複製；已選取全文，請手動複製。';
    }
  }
}
function forwardLegacyAnchor() {
  let id = '';
  try { id = decodeURIComponent(window.location.hash.slice(1)); } catch { return; }
  if (oldSections.includes(id) || id.startsWith('role-')) window.location.replace('guide.html' + window.location.hash);
}
onMounted(() => { forwardLegacyAnchor(); window.addEventListener('hashchange', forwardLegacyAnchor); });
onBeforeUnmount(() => window.removeEventListener('hashchange', forwardLegacyAnchor));
</script>

<template>
  <div id="top" class="index-page">
  <SiteNav current="orca" />
  <PageHeader title="ORCA" subtitle="開發協作指南" href="./" :links="[
    {label:'AI 學習中心',href:'learning.html'}, {label:'看案例',href:'#journey'},
    {label:'完整操作手冊',href:'guide.html'}, {label:'Orca 官方',href:'https://www.onorca.dev/'}
  ]" />
  <div class="index-hero-wrap" aria-labelledby="heroTitle"><span class="sr-only" id="heroTitle">AI 開發協作與工作流程</span>
  <Hero eyebrow="ORCA × AI WORKFLOW" title="AI 開發協作與工作流程" marker="ORCA / LEARN MATERIALS 2026" href="#journey" cta="瀏覽應用案例" :hero-words="['Orca']">
    <p class="hero-lede">需求沒講清楚、手機畫面需要修改，或同時開了好幾個 AI 不知如何管理？先看 Orca 如何協助處理這三種工作，再到完整手冊學習 Worktree、Worker 與 OpenSpec。</p>
    <div class="hero-actions"><a href="guide.html#quickstart">快速入門 →</a><Callout>這是可互動的情境示範，不會真的操作你的專案。</Callout></div>
  </Hero></div>

  <main class="lab-container">
    <section id="journey" class="lab-section index-journey" aria-labelledby="missionHeading">
      <SectionHeading number="01" eyebrow="APPLICATION SCENARIOS" title="選擇工作情境" />
      <span class="sr-only" id="missionHeading">選擇工作情境</span>
      <p class="section-desc">選一個你遇過的問題，看看整理前後的差異。這個示範不需要安裝工具。</p>
      <div class="missions" role="tablist" aria-label="選擇工作情境">
        <button v-for="(mission, index) in missions" :id="mission.id" :key="mission.id" ref="tabs" class="mission-tab" type="button" role="tab" :aria-selected="selectedId === mission.id" aria-controls="missionPanel" :tabindex="selectedId === mission.id ? 0 : -1" @click="choose(mission.id)" @keydown="moveTab($event,index)">
          <span class="mission-n">0{{ index + 1 }} · {{ mission.label }}</span><strong>{{ mission.title }}</strong><small>{{ mission.hint }}</small>
        </button>
      </div>
      <div class="try-panel" id="missionPanel" role="tabpanel" tabindex="0" :aria-labelledby="selectedId">
        <div class="panel-head"><h3 id="missionTitle" aria-live="polite">{{ selected.title }}</h3><span class="demo-tag">示範情境，不是真實執行</span></div>
        <div class="before-after">
          <div class="example"><h4>現在卡住的樣子</h4><p id="missionBefore" class="before-text">{{ selected.before }}</p></div>
          <div class="example outcome" id="missionOutcome">
            <h4>AI 可以先整理成…</h4>
            <div id="missionWaiting" v-show="!expanded"><div class="skeleton"></div><div class="skeleton"></div><div class="skeleton"></div><p class="small-note">按下方按鈕，看看示範成果。</p></div>
            <div id="missionResult" v-show="expanded"><p id="missionAfterTitle" class="outcome-title">{{ selected.afterTitle }}</p><ul id="missionOutputs"><li v-for="([label,text]) in selected.outputs" :key="label"><b>{{ label }}</b>{{ text }}</li></ul></div>
          </div>
        </div>
        <div class="panel-actions"><button id="revealMission" type="button" class="result-button" aria-controls="missionResult" :aria-expanded="expanded" @click="expanded = !expanded">{{ expanded ? '收起示範成果　↑' : '看看整理後的成果　→' }}</button><a id="missionGuide" class="more-guide" :href="`guide.html?case=${encodeURIComponent(selected.guide)}#tutorialLab`">想真的做一次？看完整 {{ selected.steps }} ↗</a></div>
        <details id="missionPromptDetails" ref="promptDetails" class="lab-accordion prompt-details">
          <summary>查看可複製的 AI 指令<span aria-hidden="true">+</span></summary>
          <div>
            <p>複製下方提示詞（Prompt），貼到你有權使用的 AI 或 Orca Agent。請改用不含機敏資訊的練習資料，不要貼入客戶個資。</p>
            <label for="missionPrompt" class="section-eyebrow">第一句 Prompt</label>
            <textarea id="missionPrompt" ref="promptField" readonly rows="4" spellcheck="false" :value="selected.prompt"></textarea>
            <div class="prompt-actions"><button type="button" id="copyMission" class="copy-btn" @click="copyPrompt">複製這句話</button><span id="missionCopyStatus" class="copy-status" role="status" aria-live="polite">{{ copyStatus }}</span></div>
          </div>
        </details>
      </div>
      <noscript data-allow-mismatch="children"><section class="nojs-missions" aria-label="三個工作情境示範內容"><article v-for="mission in missions" :key="mission.id"><h3>{{ mission.title }}</h3><p>{{ mission.before }}</p><h4>{{ mission.afterTitle }}</h4><ul><li v-for="([label,text]) in mission.outputs" :key="label">{{ label }}：{{ text }}</li></ul><p>Prompt：{{ mission.prompt }}</p><a :href="`guide.html?case=${mission.guide}#tutorialLab`">前往 {{ mission.steps }} 完整操作</a></article></section></noscript>
    </section>
    <section class="index-next-step" id="learn">
      <SectionHeading number="02" eyebrow="NEXT STEP" title="完整操作與進階教學" />
      <p>想實際做一次？完整手冊提供依職能選擇的操作步驟（12 種職能、13 步互動教學），以及多 AI 協作等進階內容。</p>
      <a class="primary-link" href="guide.html">查看完整操作手冊 →</a>
    </section>
  </main>
  <NextTopic :links="[
    {href:'guide.html#quickstart',title:'第一次開始',description:'準備動手時，從安裝 Orca、準備 Agent、加入既有專案三步開始；第一次先用測試專案或低風險任務。'},
    {href:'claude-guide.html',title:'Claude App 辦公應用入門',description:'工作以行政、財務、人資事務為主時，從 Claude App 的第一次對話開始練習。'}
  ]" />
  <SiteFooter><span>Orca 是 AI coding-agent 的工作環境；本頁為虛構情境示範，無執行、無登入、無資料傳送。</span><a href="https://www.onorca.dev/" target="_blank" rel="noopener noreferrer">Orca 官方網站 ↗</a></SiteFooter>
  <div id="missionData" class="sr-only" aria-hidden="true">{{ JSON.stringify(missions) }}</div>
  <div id="legacyAnchorData" class="sr-only" aria-hidden="true">{{ JSON.stringify(oldSections) }}</div>
  </div>
</template>
