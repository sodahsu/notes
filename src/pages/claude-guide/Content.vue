<script setup>
import { nextTick, onMounted, onUnmounted, reactive, ref } from 'vue';
import PageHeader from '../../components/PageHeader.vue';
import Hero from '../../components/Hero.vue';
import NextTopic from '../../components/NextTopic.vue';
import FlowMap from '../../components/FlowMap.vue';
import OfficeSafety from './OfficeSafety.vue';
import ModeCompare from './ModeCompare.vue';
import GuideFlow from './GuideFlow.vue';
import AdvancedPanel from './AdvancedPanel.vue';
import LibrarySection from './LibrarySection.vue';
import QuizPanel from './QuizPanel.vue';
import { CASES } from './data.js';
import fallback from './fallback.html?raw';
import { caseSwapLine } from './case-swap.js';
import heroArt from './hero-art.html?raw';
// 無 JavaScript 版的 18 個案例在提示詞下方補同一句替換說明，不在 fallback.html 重寫 18 次。
const fallbackHtml = Object.values(CASES).reduce(
  (html, c) => html.replace(`<pre>${c.cowork}</pre></div>`, match => `${match}<p class="case-swap">${caseSwapLine(c)}</p>`),
  fallback,
);
const menu = [
  { href: '#office-safety', label: '安全入門' },
  { href: '#compare', label: 'Chat 或 Cowork' },
  { href: '#guide', label: '跟著學' },
  { href: '#advanced', label: '進階選學' },
  { href: '#library', label: '完整教材' },
];
const next = [
  {
    href: 'codex-models.html',
    title: 'Codex 模型與派工',
    description: '工作開始碰到切版、開發功能或除錯時再讀：這是另一套工具 Codex，說明怎麼依工作選模型、調推理。',
  },
];

const state = reactive({ role: 'admin', selection: {}, mode: 'chat', guideStep: 0 });
const guideRef = ref(null);
const libraryRef = ref(null);
const dialogRef = ref(null);
const closeBtnRef = ref(null);

const toastText = ref('');
const toastVisible = ref(false);
let toastTimer;

const zoomTitle = ref('操作示意圖');
const zoomSrc = ref('');
const zoomAlt = ref('');
let imageTrigger = null;

function notify(msg) {
  toastText.value = msg;
  toastVisible.value = true;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastVisible.value = false;
  }, 2600);
}

function reveal(id) {
  if (!id) return;
  if (id === 'roles') {
    guideRef.value?.setStep(0, false);
    return;
  }
  if (id === 'practice') {
    guideRef.value?.setStep(7, false);
    return;
  }
  if (id === 'guide') return;
  // 比較表預設收合；從本頁選單進入代表讀者就是要比較，直接展開。
  if (id === 'compare') {
    const table = document.getElementById('compare-table');
    if (table) table.open = true;
    return;
  }
  const target = document.getElementById(id);
  if (target) {
    let parent = target.parentElement;
    while (parent) {
      if (parent.tagName === 'DETAILS') parent.open = true;
      parent = parent.parentElement;
    }
    if (target.tagName === 'DETAILS') target.open = true;
  }
  libraryRef.value?.openChapter(id);
}

function openAdvanced() {
  const el = document.getElementById('advanced');
  if (el) {
    el.open = true;
    el.scrollIntoView({ block: 'start' });
    el.querySelector(':scope > summary')?.focus({ preventScroll: true });
  }
}

function goCase(caseId) {
  if (!Object.hasOwn(CASES, caseId)) return;
  state.role = CASES[caseId].role;
  state.selection[state.role] = caseId;
  guideRef.value?.setStep(7, true);
}

async function openZoom({ trigger, src, alt, title }) {
  imageTrigger = trigger;
  zoomSrc.value = src;
  zoomAlt.value = alt || '';
  zoomTitle.value = title || '操作示意圖';
  await nextTick();
  dialogRef.value?.showModal();
  closeBtnRef.value?.focus();
}

function closeZoom() {
  dialogRef.value?.close();
}

function onDialogClose() {
  if (imageTrigger) imageTrigger.focus();
  imageTrigger = null;
  zoomSrc.value = '';
}

function onRootClick(event) {
  const link = event.target.closest('.claude-page a[href^="#"]');
  if (!link) return;
  const hash = link.getAttribute('href').slice(1);
  reveal(hash);
  if (link.classList.contains('skip')) {
    document.getElementById('main')?.focus({ preventScroll: true });
  }
}

const onHashChange = () => reveal(location.hash.slice(1));

onMounted(() => {
  document.addEventListener('click', onRootClick);
  window.addEventListener('hashchange', onHashChange);
  if (location.hash) onHashChange();
});

onUnmounted(() => {
  document.removeEventListener('click', onRootClick);
  window.removeEventListener('hashchange', onHashChange);
  clearTimeout(toastTimer);
});
</script>

<template>
  
    
    
    <PageHeader title="Claude App" subtitle="引導式自學 · v3.0" href="#top" :links="menu" />
    <main id="main" class="lab-container" tabindex="-1">
      <div id="top">
        <Hero
          eyebrow="CLAUDE LEARNING HUB / 2026.12"
          title="Claude App"
          subtitle="辦公應用入門"
          description="給行政、財務、人資的入門教材。從第一次對話開始，依職務選擇練習。"
          description-secondary="不必依序完成；初階約 50 分鐘，進階依需求選學。"
          :hero-words="['Claude']"
          marker="CLAUDE / LEARNING HUB"
          href="#guide"
          cta="開始學習 →"
        >
          <div class="hero-links">
            <a href="https://claude.ai" rel="noopener noreferrer" target="_blank">開啟 Claude 網頁版 ↗</a>
          </div>
          <div class="legacy-art" aria-hidden="true" v-html="heroArt" />
        </Hero>
      </div>

      <div class="page-flow">
        <FlowMap
          label="你準備核准的資料，交給 Claude 整理，最後由你核對結果"
          from="你|準備核准資料"
          :items="['Claude|整理']"
          to="你|核對結果"
          people
        />
      </div>

      <OfficeSafety @notify="notify" />

      <ModeCompare @reveal="reveal" />

      <GuideFlow
        ref="guideRef"
        :state="state"
        @notify="notify"
        @reveal="reveal"
        @zoom="openZoom"
        @open-advanced="openAdvanced"
      />

      <noscript v-html="fallbackHtml" />

      <AdvancedPanel @reveal="reveal" />

      <LibrarySection
        ref="libraryRef"
        :role="state.role"
        @notify="notify"
        @reveal="reveal"
        @go-case="goCase"
        @zoom="openZoom"
      />

      <QuizPanel />

      <NextTopic class-name="lab-next" :links="next" />
    </main>

    

    <div class="toast" id="toast" role="status" :hidden="!toastVisible">{{ toastText }}</div>
    <dialog ref="dialogRef" aria-labelledby="image-dialog-title" id="image-dialog" @close="onDialogClose">
      <div class="zoom-head">
        <h2 id="image-dialog-title">{{ zoomTitle }}</h2>
        <button ref="closeBtnRef" class="btn" id="close-image" type="button" @click="closeZoom">關閉（Esc）</button>
      </div>
      <img id="zoomed-image" :src="zoomSrc || undefined" :alt="zoomAlt" />
      <p class="small">重繪示意，非實機截圖。實際功能依版本及帳號而異。</p>
    </dialog>
</template>
