<script setup>
import { nextTick, onMounted, onUnmounted, reactive, ref } from 'vue';
import PageHeader from '../../components/PageHeader.vue';
import NextTopic from '../../components/NextTopic.vue';
import Container from '../../components/ui/Container.vue';
import Hero from '../../components/ui/Hero.vue';
import RoleStart from './RoleStart.vue';
import OfficeSafety from './OfficeSafety.vue';
import ModeCompare from './ModeCompare.vue';
import GuideFlow from './GuideFlow.vue';
import AdvancedPanel from './AdvancedPanel.vue';
import LibrarySection from './LibrarySection.vue';
import QuizPanel from './QuizPanel.vue';
import { CASES } from './data.js';
import fallback from './fallback.html?raw';
import { buildNoscript } from './noscript.js';
const fallbackHtml = buildNoscript(fallback);
const menu = [
  { href: '#office-safety', label: '安全入門' },
  { href: '#guide', label: '跟著學' },
  { href: '#compare', label: '提問或交辦' },
  { href: '#advanced', label: '進階選學' },
  { href: '#library', label: '完整教材' },
];
const next = [
  {
    href: 'codex-models.html',
    title: 'Codex 模型與派工',
    description: '要做網頁畫面、寫程式或抓程式錯誤時再讀：這是另一套工具 Codex，說明怎麼依工作選模型、調思考程度。',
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

function startRole(role) {
  state.role = role;
  // 第 4 步是第一次送出提示詞，也就是第一個動手練習。
  guideRef.value?.setStep(3, true);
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
    <main id="main" class="claude-main" tabindex="-1">
      <div id="top">
        <Hero href="#start" cta="先試一次" art="claude">
          <template #title>Claude App</template>
          <template #subtitle>辦公應用入門</template>
          Claude 是聽得懂中文的 AI 助理，會寫信、整理表格、讀文件。選你的職務，馬上試第一句。
        </Hero>
      </div>

      <RoleStart @start="startRole" />

      <OfficeSafety @notify="notify" />

      <GuideFlow
        ref="guideRef"
        :state="state"
        @notify="notify"
        @reveal="reveal"
        @zoom="openZoom"
        @open-advanced="openAdvanced"
      />

      <Container><noscript v-html="fallbackHtml" /></Container>

      <ModeCompare @reveal="reveal" />

      <Container class="space-y-4 border-t border-ink py-10 md:py-14">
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
      </Container>

      <Container class="pb-10">
        <NextTopic class-name="lab-next" :links="next" />
      </Container>
    </main>

    <div class="toast fixed right-5 bottom-5 z-50 max-w-[calc(100vw-40px)] border border-white bg-ink px-4 py-3 text-note text-white" id="toast" role="status" :hidden="!toastVisible">{{ toastText }}</div>
    <dialog ref="dialogRef" class="m-auto max-h-[92vh] w-[min(96vw,1140px)] overflow-auto border border-ink bg-surface p-4 text-ink backdrop:bg-[#111111c7] md:p-5" aria-labelledby="image-dialog-title" id="image-dialog" @close="onDialogClose">
      <div class="zoom-head sticky left-0 mb-3 flex items-center justify-between gap-3">
        <h2 class="text-body font-bold" id="image-dialog-title">{{ zoomTitle }}</h2>
        <button ref="closeBtnRef" class="btn" id="close-image" type="button" @click="closeZoom">關閉（Esc）</button>
      </div>
      <!-- 手機把圖放大到比螢幕寬，左右滑動才看得清楚介面文字 -->
      <img class="w-full max-w-none! border border-ink max-md:w-180" id="zoomed-image" :src="zoomSrc || undefined" :alt="zoomAlt" />
      <p class="small sticky left-0 mt-2">重繪示意，非實機截圖。實際功能依版本及帳號而異。</p>
    </dialog>
</template>
