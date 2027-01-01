<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import SiteLink from '../../components/SiteLink.vue';
import Container from '../../components/ui/Container.vue';
import Hero from '../../components/ui/Hero.vue';
import Robot from '../workflow/Robot.vue';
import { topicLinks } from '../../navigation.js';

// 出口直接取自全站導覽：學習中心放在橘帶，其餘每個入口由一台機器人負責找。
// 系統分析入門不另放卡，四張卡才能維持在第一屏（HUB-39）。
const [, homeLabel, homeHref] = topicLinks.find(([id]) => id === 'hub');
const crew = topicLinks.filter(([id]) => !['hub', 'system-analysis'].includes(id)).map(([id, label, href]) => ({ id, label, href }));

// 四台依序回報，最後一台隔同樣時間下結論，全程 4.5 秒。
const STEP = 900;
const phase = ref('idle');
const reported = ref(0);
let timers = [];

const stop = () => { timers.forEach(clearTimeout); timers = []; };
const finish = () => { stop(); reported.value = crew.length; phase.value = 'done'; };
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function dispatch() {
  // 不用 disabled：按鈕停用時鍵盤焦點會掉。
  if (phase.value === 'searching') return;
  if (reducedMotion()) return finish();
  reported.value = 0;
  phase.value = 'searching';
  timers = crew.map((_, i) => setTimeout(() => { reported.value = i + 1; }, STEP * (i + 1)));
  timers.push(setTimeout(finish, STEP * (crew.length + 1)));
}

const stateOf = i => i < reported.value ? 'done' : phase.value === 'searching' && i === reported.value ? 'searching' : 'idle';
const words = { idle: '待命', searching: '尋找中…', done: '我這邊沒有' };
const button = computed(() => ({ idle: '派機器人去找', searching: '尋找中…', done: '再派一次' })[phase.value]);
const message = computed(() => {
  if (phase.value === 'done') return '結論：這一頁不存在。請從站上的入口繼續。';
  if (phase.value === 'idle') return '';
  return reported.value ? `${crew[reported.value - 1].label}：我這邊沒有。` : '出發了，分頭去找。';
});

onMounted(() => { if (reducedMotion()) finish(); });
onBeforeUnmount(stop);
</script>

<template>
  <main class="nf-main [body:has(&)]:bg-bg [body:has(&)]:text-body">
    <Hero :href="homeHref" :cta="`回${homeLabel}`" art="guide">
      <template #title>找不到<wbr>這一頁</template>
      <template #subtitle>網址可能打錯，或頁面已經搬走。</template>
    </Hero>

    <!-- 手機依序是按鈕、入口、結果；640px 起結果排在按鈕旁，出現時入口不會被往下推 -->
    <Container class="nf-search grid gap-3 pt-4 pb-8 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center md:gap-x-6 md:gap-y-4 md:pt-8 md:pb-16">
      <!-- 減少動態時結果直接列出，沒有東西可以重播 -->
      <button type="button" class="nf-dispatch lab-button bg-ink text-white motion-reduce:hidden!" :aria-disabled="phase === 'searching'" @click="dispatch">{{ button }}</button>
      <p class="nf-verdict order-last flex items-center gap-3 font-bold text-ink sm:order-none" role="status" aria-live="polite" :data-phase="phase">
        <!-- 最後一台機器人只在下結論時出現 -->
        <svg v-if="phase === 'done'" class="shrink-0 fill-ink" width="36" height="37" viewBox="-28 -36 56 58" aria-hidden="true"><Robot /></svg>
        <span class="text-balance">{{ message }}</span>
      </p>
      <nav class="nf-crew sm:col-span-2" aria-label="站上的主要入口">
        <ul class="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <li v-for="(member, i) in crew" :key="member.id">
            <SiteLink class="nf-post group grid h-full min-h-16 grid-cols-[auto_minmax(0,1fr)] content-center items-center gap-x-2 border border-ink bg-surface p-2 text-ink data-[state=searching]:bg-ink data-[state=searching]:text-white md:min-h-24 md:p-4" :href="member.href" :data-state="stateOf(i)">
              <!-- 反白時圖示留在淺色底上，臉才看得見 -->
              <svg class="row-span-2 fill-ink group-data-[state=searching]:bg-surface" width="40" height="41" viewBox="-28 -36 56 58" aria-hidden="true"><Robot /></svg>
              <span class="whitespace-nowrap group-hover:underline">{{ member.label }} <span aria-hidden="true">→</span></span>
              <span class="nf-report whitespace-nowrap text-note text-ink-2 group-data-[state=done]:text-ink group-data-[state=searching]:text-white">{{ words[stateOf(i)] }}</span>
            </SiteLink>
          </li>
        </ul>
      </nav>
    </Container>
  </main>
</template>
