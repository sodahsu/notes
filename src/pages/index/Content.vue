<script setup>
import SiteLink from '../../components/SiteLink.vue';
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue';
import PageHeader from '../../components/PageHeader.vue';
import Container from '../../components/ui/Container.vue';
import Hero from '../../components/ui/Hero.vue';
import SectionTitle from '../../components/ui/SectionTitle.vue';
import Disclosure from '../../components/ui/Disclosure.vue';
import Icon from '../../components/Icon.vue';
import NextTopic from '../../components/NextTopic.vue';
import MissionArt from './MissionArt.vue';
import { missions, oldSections } from './data.js';
const selectedId = ref(missions[0].id);
const selected = computed(() => missions.find(item => item.id === selectedId.value));
const copyStatus = ref('');
// 只存在目前畫面：切換情境就回到原文，不寫入任何儲存空間。
const draft = ref(selected.value.prompt);
const promptField = ref(null);
const promptDetails = ref(null);
const tabs = ref([]);
function choose(id, focus = false) {
  if (id !== selectedId.value) draft.value = missions.find(item => item.id === id).prompt;
  selectedId.value = id;
  copyStatus.value = '';
  if (promptDetails.value) promptDetails.value.$el.open = false;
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
    await navigator.clipboard.writeText(promptField.value.value);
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
  <PageHeader title="Orca × OpenSpec" subtitle="入門情境" href="./" :links="[
    {label:'選擇工作情境',href:'#journey'},
    {label:'完整操作手冊',href:'guide.html'}, {label:'Orca 官方',href:'https://orca.dev/'}
  ]" class="max-[359px]:[&_nav]:gap-2!" />
  <!-- body 在 Vue 樹外，用 :has 變體從這裡設定整頁底色與字級 -->
  <main class="index-main [body:has(&)]:bg-bg [body:has(&)]:text-body [body:has(&)]:text-ink">
    <Hero id="hero" href="#journey" cta="選擇工作情境" art="orca" title-class="max-w-none text-[length:min(var(--text-display),10.5vw,4.5rem)]!">
      <template #title><span class="md:whitespace-nowrap">Orca × OpenSpec</span> <br>開發協作入門</template>
      <template #subtitle><span class="break-keep">Orca 讓多個 AI 分頭做事，<wbr>OpenSpec 先講好怎樣算完成。</span></template>
      <!-- md 以上留一行的高度，Hero 插畫才不會蓋到標題（HUB-32） -->
      <span class="block md:pb-7">點一個你遇過的狀況。</span>
    </Hero>

    <section id="journey" class="scroll-mt-6" aria-label="選擇工作情境">
      <Container class="pt-6 pb-8 md:pt-8 md:pb-10">
        <SectionTitle title="選擇工作情境" />
        <!-- md 以上三張卡共用列高（subgrid）讓角色、標題逐列對齊（LANDING-01）。右下箭頭只是視覺提示，讀屏由 aria-selected 得知。標題在逗號後放 wbr：WebKit 的 keep-all 不會在全形逗號後換行，整句會撐破卡片 -->
        <div class="missions grid gap-3 md:grid-cols-3 md:gap-x-6 md:gap-y-0" role="tablist" aria-label="選擇工作情境">
          <button v-for="(mission, index) in missions" :id="mission.id" :key="mission.id" ref="tabs" :class="['mission-tab group relative block min-w-0 cursor-pointer border border-ink px-4 py-3 text-left md:row-span-2 md:grid md:grid-cols-1 md:grid-rows-subgrid md:p-5', selectedId === mission.id ? 'bg-ink text-white' : 'bg-surface']" type="button" role="tab" :aria-selected="selectedId === mission.id" aria-controls="missionPanel" :tabindex="selectedId === mission.id ? 0 : -1" @click="choose(mission.id)" @keydown="moveTab($event,index)">
            <Icon :name="mission.icon" :class="['absolute top-4 right-4 m-0! lg:size-12!', { 'stroke-white!': selectedId === mission.id }]" />
            <span class="mission-n block pr-14 text-note md:max-lg:min-h-12">{{ mission.label }}</span>
            <strong class="mt-1 block break-keep text-balance pr-14 pb-2 md:max-lg:pr-0 md:max-lg:pb-7 text-lead font-bold underline-offset-4 group-hover:underline"><template v-for="part in mission.title.split(/(?<=，)/)" :key="part">{{ part }}<wbr></template></strong>
            <span class="absolute right-4 bottom-3 text-2xl/none" aria-hidden="true">{{ selectedId === mission.id ? '↓' : '→' }}</span>
          </button>
        </div>

        <div class="try-panel mt-4 border-2 border-ink bg-surface p-3 max-md:min-h-[770px] md:mt-6 md:p-6 md:max-lg:min-h-[730px]" id="missionPanel" role="tabpanel" tabindex="0" :aria-labelledby="selectedId">
          <h3 id="missionTitle" class="sr-only" aria-live="polite">{{ selected.title }}</h3>
          <p class="demo-tag inline-block border border-line-soft px-2 text-note">示範情境，不是真實執行</p>
          <div class="before-after mt-3 grid gap-1 md:grid-cols-[1fr_auto_1fr] md:items-stretch md:gap-4">
            <div class="example min-w-0 border border-line-soft p-3 md:flex md:flex-col md:p-4"><h4 class="text-note font-bold text-ink-2">現在</h4><div class="mt-2 grid grid-cols-[3fr_2fr] items-center gap-3 md:my-auto md:block"><MissionArt :mission="selected.id" class="block h-auto w-full max-w-90 md:mx-auto" /><p id="missionBefore" class="text-note md:mt-4 md:text-lead">{{ selected.before }}</p></div></div>
            <span class="rotate-90 self-center text-center text-2xl/none font-bold md:rotate-0" aria-hidden="true">→</span>
            <div class="example outcome min-w-0 bg-ink p-3 text-white md:p-4" id="missionOutcome">
              <h4 class="text-note font-bold">AI 整理後</h4>
              <div id="missionResult" class="mt-2 grid grid-cols-[3fr_2fr] items-center gap-x-3 md:block"><div :class="['bg-surface p-1', !selected.afterTitle && 'col-span-2']"><MissionArt :mission="selected.id" after class="mx-auto block h-auto w-full max-w-73" /></div><p v-show="selected.afterTitle" id="missionAfterTitle" class="text-body font-bold md:mt-3 md:text-lead">{{ selected.afterTitle }}</p><ul id="missionOutputs" class="col-span-2 mt-2 text-note md:text-body"><li v-for="([label,text]) in selected.outputs" :key="label" class="flex gap-2 border-t border-ink-2 py-1.5 md:gap-3"><b class="w-[4.5em] shrink-0">{{ label }}</b>{{ text }}</li></ul></div>
            </div>
          </div>
          <SiteLink id="missionGuide" class="mt-4 inline-flex min-h-11 items-center bg-ink px-5 font-bold text-white" :href="`guide.html?case=${encodeURIComponent(selected.guide)}#tutorialLab`">看完整 {{ selected.steps }} ↗</SiteLink>
          <Disclosure id="missionPromptDetails" ref="promptDetails" class="mt-4" title="把這段話貼給你的 AI 試試">
            <p>把提示詞（Prompt）貼到你有權使用的 AI 或 Orca Agent。只用不含機敏資訊的練習資料，不要貼客戶個資。</p>
            <label for="missionPrompt" class="block text-note font-bold">第一句 Prompt</label>
            <textarea id="missionPrompt" ref="promptField" v-model="draft" class="block min-h-28 w-full resize-y border border-ink bg-bg p-3 font-mono text-note" rows="4" spellcheck="false" autocomplete="off" aria-describedby="missionSwap"></textarea>
            <p id="missionExpect">{{ selected.expect }}</p>
            <div id="missionSwap" class="space-y-2"><p v-for="line in selected.swap.match(/[^。]+。/g)" :key="line">{{ line }}</p><p>文字框可直接改，切換情境會回到原文。</p></div>
            <div class="flex flex-wrap items-center gap-4"><button type="button" id="copyMission" class="min-h-11 cursor-pointer border border-ink px-4 font-bold" @click="copyPrompt">複製這句話</button><span id="missionCopyStatus" class="text-note" role="status" aria-live="polite">{{ copyStatus }}</span></div>
          </Disclosure>
        </div>
        <noscript data-allow-mismatch="children"><div class="mt-6"><section class="nojs-missions" aria-label="三個工作情境示範內容"><article v-for="mission in missions" :key="mission.id" class="space-y-2 border-t border-ink py-5"><h3 class="text-lead font-bold">{{ mission.title }}</h3><p>{{ mission.before }}</p><h4 v-if="mission.afterTitle" class="font-bold">{{ mission.afterTitle }}</h4><ul><li v-for="([label,text]) in mission.outputs" :key="label">{{ label }}：{{ text }}</li></ul><p>Prompt：{{ mission.prompt }}</p><p>{{ mission.expect }}</p><p>{{ mission.swap }}</p><a class="inline-flex min-h-11 items-center underline" :href="`guide.html?case=${mission.guide}#tutorialLab`">前往 {{ mission.steps }} 完整操作</a></article></section></div></noscript>
      </Container>
    </section>

    <section id="learn" class="bg-ink text-white">
      <Container class="py-6 md:flex md:items-center md:justify-between md:gap-8 md:py-8">
        <div><h2 class="text-title font-bold">想自己動手？</h2><p class="mt-3 text-body">完整手冊從安裝、第一個任務，教到多個 AI 分工。</p></div>
        <!-- 全站焦點框是黑色，黑底上要改成白色才看得見 -->
        <SiteLink class="mt-6 inline-flex min-h-13 shrink-0 items-center bg-surface px-6 font-bold text-ink focus-visible:outline-white! md:mt-0" href="guide.html#quickstart">從安裝開始 →</SiteLink>
      </Container>
    </section>
  </main>
  <Container class="py-4 md:py-8">
    <NextTopic :links="[
      {href:'claude-guide.html',title:'Claude App',description:'工作以行政、財務、人資為主時，從這裡開始。'}
    ]" />
  </Container>

  <div id="missionData" class="sr-only" aria-hidden="true">{{ JSON.stringify(missions) }}</div>
  <div id="legacyAnchorData" class="sr-only" aria-hidden="true">{{ JSON.stringify(oldSections) }}</div>
</template>
