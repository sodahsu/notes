<script setup>
import { computed, onMounted, ref, watch } from 'vue';
import { CASES, CHAPTER_GROUPS, ROLE_CHAPTERS, ROLE_KEYS, ROLES } from './data.js';
import { copyPromptFromButton, downloadAsset } from './actions.js';
import chaptersHtml from './chapters.html?raw';
import { includesAll, matchesChapter, readChapter, searchTerms, SUGGESTED_TERMS } from './search.js';

const props = defineProps({
  role: { type: String, required: true },
});

const emit = defineEmits(['notify', 'reveal', 'go-case', 'zoom']);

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

function syncRoleContexts() {
  const root = lessonsRef.value;
  if (!root) return;
  const roleIdx = ROLE_KEYS.indexOf(props.role);
  const roleObj = ROLES[props.role];
  root.querySelectorAll('[data-context]').forEach(el => {
    const ch = el.dataset.context;
    const caseKey = roleObj.caseKeys[ROLE_CHAPTERS[ch][roleIdx]];
    const c = CASES[caseKey];
    const textEl = el.querySelector('.context-text');
    if (textEl) textEl.textContent = `${roleObj.name}｜${c.title} · ${c.model}。下載素材、操作、比對解答與人工驗收。`;
    const btn = el.querySelector('.context-go');
    if (btn) btn.dataset.case = caseKey;
  });
  const skillBox = root.querySelector('#skill-downloads');
  if (skillBox) {
    const makeBtn = (assetId, label) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn asset-download';
      btn.dataset.asset = assetId;
      btn.textContent = label;
      return btn;
    };
    skillBox.replaceChildren(
      makeBtn(`${props.role}-skill`, `下載${roleObj.name} Skill（ZIP）`),
      makeBtn(`${props.role}-skill-tests`, '下載三組 Skill 測試資料（TXT）'),
    );
  }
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
  const el = root.querySelector(`#${CSS.escape(id)}`);
  if (!el || !el.classList.contains('lesson')) return;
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
watch(() => props.role, syncRoleContexts);
onMounted(() => {
  syncRoleContexts();
  applyFilter();
});

defineExpose({ openChapter });
</script>

<template>
  <section class="lab-section claude-collapsible-section">
    <div class="lab-section-meta">
      <span>04</span>
      <small>FULL REFERENCE</small>
    </div>
    <details class="lab-accordion library-panel" id="library">
      <summary>
        <span class="library-label">
          <small>參考 / 完整教材</small>
          <strong>完整圖解教材與功能查詢</strong>
          <span>16 章完整說明、15 張操作圖、18 組實作案例；依需求查閱。</span>
        </span>
      </summary>

      <section class="section" id="lessons">
        <div class="section-head">
          <div>
            <p class="eyebrow">完整參考</p>
            <h2>完整圖解教學</h2>
          </div>
          <p>點開需要的功能即可，不必一次學完。</p>
        </div>

        <div class="reader" id="chapter-index">
          <aside aria-label="章節索引" class="reader-nav">
            <h3>章節索引</h3>
            <label class="small" for="search">搜尋功能或關鍵字</label>
            <input class="search" id="search" ref="searchRef" v-model="searchQuery" placeholder="例如：財務、MCP、排程、Excel" type="search" autocomplete="off" />
            <p class="search-status small" id="search-status" role="status">{{ statusText }}</p>
            <div id="case-search-results" :hidden="!matchedCases.length">
              <h3>職務案例搜尋結果</h3>
              <div id="case-results-list">
                <button
                  v-for="c in matchedCases"
                  :key="c.key"
                  type="button"
                  class="case-result"
                  :data-case="c.key"
                  @click="emit('go-case', c.key)"
                >
                  {{ ROLES[c.role].name }}｜{{ c.title }}
                </button>
              </div>
            </div>
            <nav aria-label="章節導覽" class="chapter-nav">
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
                    <span>{{ ch.num }}</span>{{ ch.label }}
                  </a>
                  <ul v-if="sectionHits[ch.id]?.length" class="section-hits" :aria-label="ch.label + '命中的小節'">
                    <li v-for="section in sectionHits[ch.id]" :key="section.id">
                      <a class="section-link" :href="'#' + section.id" @click="emit('reveal', section.id)">{{ section.title }}</a>
                    </li>
                  </ul>
                </template>
              </div>
            </nav>
          </aside>

          <div class="reader-main">
            <div class="toolbar">
              <div aria-label="章節篩選" class="filters">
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
              <div class="expand-actions">
                <button class="btn" id="expand" type="button" @click="setAllLessonsOpen(true)">全部展開</button>
                <button class="btn" id="collapse" type="button" @click="setAllLessonsOpen(false)">全部收合</button>
              </div>
            </div>
            <div id="empty" class="empty" :hidden="visibleChapterIds.size > 0">
              <p>沒有符合目前篩選的章節。可以少打幾個字、切換階段、查看職務案例搜尋結果，或改搜：</p>
              <p class="suggest">
                <button v-for="term in SUGGESTED_TERMS" :key="term" type="button" class="btn" @click="suggest(term)">{{ term }}</button>
              </p>
            </div>
            <div class="lessons-list" ref="lessonsRef" v-html="chaptersHtml" @click="onLessonsClick" />
          </div>
        </div>
      </section>
    </details>
  </section>
</template>
