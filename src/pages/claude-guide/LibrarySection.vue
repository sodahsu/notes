<script setup>
import { computed, onMounted, provide, ref, toRef, watch } from 'vue';
import Disclosure from '../../components/ui/Disclosure.vue';
import { CASES, CHAPTER_GROUPS, ROLES } from './data.js';
import { copyPromptFromButton, downloadAsset } from './actions.js';
import Ch01 from './chapters/Ch01.vue';
import Ch02 from './chapters/Ch02.vue';
import Ch03 from './chapters/Ch03.vue';
import Ch04 from './chapters/Ch04.vue';
import Ch05 from './chapters/Ch05.vue';
import Ch06 from './chapters/Ch06.vue';
import Ch07 from './chapters/Ch07.vue';
import Ch08 from './chapters/Ch08.vue';
import Ch09 from './chapters/Ch09.vue';
import Ch10 from './chapters/Ch10.vue';
import Ch11 from './chapters/Ch11.vue';
import Ch12 from './chapters/Ch12.vue';
import Ch13 from './chapters/Ch13.vue';
import Ch14 from './chapters/Ch14.vue';
import Ch15 from './chapters/Ch15.vue';
import Ch16 from './chapters/Ch16.vue';
import { includesAll, matchesChapter, readChapter, searchTerms, SUGGESTED_TERMS } from './search.js';

const props = defineProps({
  role: { type: String, required: true },
});

const emit = defineEmits(['notify', 'reveal', 'go-case', 'zoom']);

// 章節內的職務練習與 Skill 下載依目前職務顯示。
provide('claudeRole', toRef(props, 'role'));

const CHAPTERS = [Ch01, Ch02, Ch03, Ch04, Ch05, Ch06, Ch07, Ch08, Ch09, Ch10, Ch11, Ch12, Ch13, Ch14, Ch15, Ch16];
const STAGES = ['全部', '初階', '進階', '參考'];
const searchQuery = ref('');
const stage = ref('全部');
const lessonsRef = ref(null);
const visibleChapterIds = ref(new Set(CHAPTER_GROUPS.flatMap(g => g.items.map(i => i.id))));

const searchRef = ref(null);
// 各章命中的小節，只在有輸入時產生。
const sectionHits = ref({});

const statusText = computed(() => searchTerms(searchQuery.value).length
  ? `找到 ${visibleChapterIds.value.size} 章、${matchedCases.value.length} 個職務案例`
  : '');

function suggest(term) {
  searchQuery.value = term;
  stage.value = '全部';
  searchRef.value?.focus();
}

const matchedCases = computed(() => {
  const terms = searchTerms(searchQuery.value);
  if (!terms.length) return [];
  return Object.values(CASES).filter(c => {
    const stageOk = stage.value === '全部' || c.stage === stage.value;
    if (!stageOk) return false;
    const hay = [ROLES[c.role].name, ROLES[c.role].en, c.title, c.model, c.chat, c.answer].join(' ').toLocaleLowerCase();
    return includesAll(hay, terms);
  });
});

const plainLabel = label => label.replaceAll('|', '');
// 冒號前是名稱、後是說明，分兩層排；各自再依 | 切開放 <wbr>。
function labelLayers(label) {
  const [name, desc] = label.split('：');
  return { name: name.split('|'), desc: desc?.split('|') };
}

function isGroupVisible(group) {
  return group.items.some(item => visibleChapterIds.value.has(item.id));
}

function applyFilter() {
  const root = lessonsRef.value;
  if (!root) return;
  const terms = searchTerms(searchQuery.value);
  const nextVisible = new Set();
  const nextHits = {};
  root.querySelectorAll('.lesson').forEach(el => {
    const chapter = terms.length ? readChapter(el) : null;
    const match = !chapter || matchesChapter(chapter.text, el.id, terms);
    const show = (stage.value === '全部' || el.dataset.stage === stage.value) && match;
    el.hidden = !show;
    if (!show) return;
    nextVisible.add(el.id);
    if (chapter) nextHits[el.id] = chapter.sections.filter(section => section.id && includesAll(section.text, terms));
  });
  visibleChapterIds.value = nextVisible;
  sectionHits.value = nextHits;
}

function setAllLessonsOpen(open) {
  const root = lessonsRef.value;
  if (!root) return;
  root.querySelectorAll('.lesson').forEach(el => {
    if (!el.hidden) el.open = open;
  });
}

function openChapter(id) {
  const root = lessonsRef.value;
  if (!root) return;
  // 小節錨點可能被篩選藏在某一章裡，要找到所屬章節才能展開。
  const el = root.querySelector(`#${CSS.escape(id)}`)?.closest('.lesson');
  if (!el) return;
  if (el.hidden) {
    searchQuery.value = '';
    stage.value = '全部';
    applyFilter();
  }
  el.open = true;
}

function onLessonsClick(event) {
  const link = event.target.closest('a[href^="#"]');
  if (link) {
    emit('reveal', link.getAttribute('href').slice(1));
  }
  const btn = event.target.closest('button');
  if (!btn) return;
  if (btn.classList.contains('copy')) {
    copyPromptFromButton(btn, msg => emit('notify', msg));
  } else if (btn.dataset.asset) {
    downloadAsset(btn.dataset.asset, msg => emit('notify', msg));
  } else if (btn.dataset.case) {
    emit('go-case', btn.dataset.case);
  } else if (btn.classList.contains('zoom-image')) {
    const img = btn.querySelector('img');
    const heading = btn.closest('figure')?.querySelector('.screen-heading')?.textContent?.replace(' · 點圖放大', '') || '操作示意圖';
    if (img) {
      emit('zoom', { trigger: btn, src: img.src, alt: img.alt, title: heading });
    }
  }
}

watch([searchQuery, stage], applyFilter);
onMounted(applyFilter);

defineExpose({ openChapter });
</script>

<template>
  <Disclosure class="library-panel chapter-row" id="library">
      <template #summary><h2>16 章完整教材（可搜尋）</h2><span>依需要查，不用從頭讀</span></template>

      <section class="section" id="lessons">
        <p class="mb-4">共 15 張操作圖、18 組實作案例。操作圖依官方文件重繪，位置及外觀非實機截圖。</p>

        <div class="reader scroll-mt-6 lg:grid lg:grid-cols-[216px_minmax(0,1fr)] lg:items-start lg:gap-6" id="chapter-index">
          <aside aria-label="章節索引" class="reader-nav border-t border-ink py-4 max-lg:mb-4 lg:sticky lg:top-4 lg:max-h-[calc(100vh-2rem)] lg:overflow-auto">
            <h3 class="mb-2 font-bold">章節索引</h3>
            <label class="small mb-1 block" for="search">搜尋功能或關鍵字</label>
            <input class="search min-h-11 w-full border border-ink bg-bg px-3 text-body" id="search" ref="searchRef" v-model="searchQuery" placeholder="例如：財務、MCP、排程、Excel" type="search" autocomplete="off" />
            <p class="search-status small not-empty:mt-2" id="search-status" role="status">{{ statusText }}</p>
            <div id="case-search-results" class="mt-4 border-t border-ink pt-3" :hidden="!matchedCases.length">
              <h3 class="font-bold">職務案例搜尋結果</h3>
              <div id="case-results-list" class="max-h-60 overflow-auto">
                <button
                  v-for="c in matchedCases"
                  :key="c.key"
                  type="button"
                  class="case-result mt-2 block min-h-11 w-full border border-line-soft bg-bg px-3 py-2 text-left text-note hover:border-ink"
                  :data-case="c.key"
                  @click="emit('go-case', c.key)"
                >
                  {{ ROLES[c.role].name }}｜{{ c.title }}
                </button>
              </div>
            </div>
            <nav aria-label="章節導覽" class="chapter-nav mt-4 grid gap-6 md:max-lg:grid-cols-3 md:max-lg:gap-x-4" :class="{ searching: statusText }">
              <div
                v-for="group in CHAPTER_GROUPS"
                :key="group.title"
                class="chapter-nav-group"
                :hidden="!isGroupVisible(group)"
              >
                <p class="chapter-nav-title">{{ group.title }}</p>
                <template v-for="ch in group.items" :key="ch.id">
                  <a
                    class="chapter-link"
                    :data-chapter="ch.id"
                    :href="'#' + ch.id"
                    :hidden="!visibleChapterIds.has(ch.id)"
                    @click="emit('reveal', ch.id)"
                  >
                    <span class="chapter-num">{{ ch.num }}</span>
                    <span class="chapter-title">
                      <template v-for="layer in [labelLayers(ch.label)]" :key="ch.id">
                        <span class="chapter-name"><template v-for="(part, i) in layer.name" :key="i"><wbr v-if="i" />{{ part }}</template></span>
                        <template v-if="layer.desc">
                          <span class="sr-only">：</span><span class="chapter-desc max-md:sr-only"><template v-for="(part, i) in layer.desc" :key="i"><wbr v-if="i" />{{ part }}</template></span>
                        </template>
                      </template>
                    </span>
                  </a>
                  <ul v-if="sectionHits[ch.id]?.length" class="section-hits" :aria-label="plainLabel(ch.label) + '命中的小節'">
                    <li v-for="section in sectionHits[ch.id]" :key="section.id">
                      <a class="section-link" :href="'#' + section.id" @click="emit('reveal', section.id)">{{ section.title }}</a>
                    </li>
                  </ul>
                </template>
              </div>
            </nav>
          </aside>

          <div class="reader-main min-w-0">
            <div class="toolbar mb-4 flex flex-wrap justify-between gap-2">
              <div aria-label="章節篩選" class="filters flex flex-wrap gap-2">
                <button
                  v-for="s in STAGES"
                  :key="s"
                  type="button"
                  class="filter"
                  :data-stage="s"
                  :aria-pressed="String(stage === s)"
                  @click="stage = s"
                >
                  {{ s }}
                </button>
              </div>
              <div class="expand-actions flex flex-wrap gap-2">
                <button class="btn" id="expand" type="button" @click="setAllLessonsOpen(true)">全部展開</button>
                <button class="btn" id="collapse" type="button" @click="setAllLessonsOpen(false)">全部收合</button>
              </div>
            </div>
            <div id="empty" class="empty border-t border-ink py-5 text-ink-2" :hidden="visibleChapterIds.size > 0">
              <p>沒有符合目前篩選的章節。可以少打幾個字、切換階段、查看職務案例搜尋結果，或改搜：</p>
              <p class="suggest mt-3 flex flex-wrap gap-2 [&>.btn]:min-w-11">
                <button v-for="term in SUGGESTED_TERMS" :key="term" type="button" class="btn" @click="suggest(term)">{{ term }}</button>
              </p>
            </div>
            <div class="lessons-list" ref="lessonsRef" @click="onLessonsClick">
              <component :is="chapter" v-for="(chapter, i) in CHAPTERS" :key="i" />
            </div>
          </div>
        </div>
      </section>
  </Disclosure>
</template>
