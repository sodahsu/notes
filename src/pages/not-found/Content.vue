<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import SiteLink from '../../components/SiteLink.vue';
import Container from '../../components/ui/Container.vue';
import Hero from '../../components/ui/Hero.vue';
import Robot from '../workflow/Robot.vue';
import { topicLinks } from '../../navigation.js';

// 出口直接取自全站導覽：學習中心放在橘帶，其餘每個入口由一台機器人負責找。
const [, homeLabel, homeHref] = topicLinks.find(([id]) => id === 'hub');
const crew = topicLinks.filter(([id]) => id !== 'hub').map(([id, label, href]) => ({ id, label, href }));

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

    <Container class="nf-search">
      <button type="button" class="nf-dispatch lab-button" :aria-disabled="phase === 'searching'" @click="dispatch">{{ button }}</button>
      <p class="nf-verdict" role="status" aria-live="polite" :data-phase="phase">
        <!-- 最後一台機器人只在下結論時出現 -->
        <svg v-if="phase === 'done'" class="nf-robot" viewBox="-28 -36 56 58" aria-hidden="true"><Robot /></svg>
        <span>{{ message }}</span>
      </p>
      <nav class="nf-crew" aria-label="站上的主要入口">
        <ul class="nf-list">
          <li v-for="(member, i) in crew" :key="member.id">
            <SiteLink class="nf-post" :href="member.href" :data-state="stateOf(i)">
              <svg class="nf-robot" viewBox="-28 -36 56 58" aria-hidden="true"><Robot /></svg>
              <span class="nf-name">{{ member.label }} <span aria-hidden="true">→</span></span>
              <span class="nf-report">{{ words[stateOf(i)] }}</span>
            </SiteLink>
          </li>
        </ul>
      </nav>
    </Container>
  </main>
</template>
