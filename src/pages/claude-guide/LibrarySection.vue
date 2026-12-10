<script setup>
import { computed, onMounted, ref, watch } from 'vue';
import { CASES, CHAPTER_GROUPS, ROLE_CHAPTERS, ROLE_KEYS, ROLES } from './data.js';
import { copyPromptFromButton, downloadAsset } from './actions.js';
import chaptersHtml from './chapters.html?raw';

const props = defineProps({
  role: { type: String, required: true },
});

const emit = defineEmits(['notify', 'reveal', 'go-case', 'zoom']);

const STAGES = ['全部', '初階', '進階', '參考'];
const searchQuery = ref('');
const stage = ref('全部');
const lessonsRef = ref(null);
const visibleChapterIds = ref(new Set(CHAPTER_GROUPS.flatMap(g => g.items.map(i => i.id))));

const matchedCases = computed(() => {
  const q = searchQuery.value.trim().toLocaleLowerCase();
  if (!q) return [];
  return Object.values(CASES).filter(c => {
    const stageOk = stage.value === '全部' || c.stage === stage.value;
    if (!stageOk) return false;
    const hay = [ROLES[c.role].name, ROLES[c.role].en, c.title, c.model, c.chat, c.answer].join(' ').toLocaleLowerCase();
    return hay.includes(q);
  });
});

function isGroupVisible(group) {
  return group.items.some(item => visibleChapterIds.value.has(item.id));
}

function applyFilter() {
  const root = lessonsRef.value;
  if (!root) return;
  const q = searchQuery.value.trim().toLocaleLowerCase();
  const nextVisible = new Set();
  root.querySelectorAll('.lesson').forEach(el => {
    const match = !q || el.textContent.toLocaleLowerCase().includes(q);
    const show = (stage.value === '全部' || el.dataset.stage === stage.value) && match;
    el.hidden = !show;
    if (show) nextVisible.add(el.id);
  });
  visibleChapterIds.value = nextVisible;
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
      <span>03</span>
      <small>FULL REFERENCE</small>
    </div>
    <details class="lab-accordion library-panel" id="library">
      <summary>
        <span class="library-label">
          <small>選學 / 進階與查詢</small>
          <strong>完整圖解教材與功能查詢</strong>
          <span>16 章完整說明、15 張操作圖、18 組實作案例；依需求查閱。</span>
        </span>
        <span aria-hidden="true" class="lab-acc-icon" />
      </summary>

      <section class="section" id="compare">
        <div class="section-head">
          <div>
            <p class="eyebrow">03 / WORK MODES</p>
            <h2>對話（Chat）與 Cowork 怎麼選？</h2>
          </div>
          <p>同一個 Claude、兩種工作方式，不是兩種模型。兩者都可能使用工具及產出檔案。</p>
        </div>
        <div class="compare-grid">
          <article class="compare-card">
            <header><h3>對話 Chat</h3><span>逐輪引導</span></header>
            <dl>
              <div><dt>適用目的</dt><dd>提問、討論、起草、分析、反覆修改。</dd></div>
              <div><dt>誰主導</dt><dd>你控制每輪需求並檢查結果。</dd></div>
              <div><dt>資料與工具</dt><dd>上傳核准附件，使用已授權連接器及支援的工具。</dd></div>
              <div><dt>交付方式</dt><dd>回答、草稿、表格或下載檔案。</dd></div>
              <div><dt>額度與資安</dt><dd>簡單問答通常較省用量；輸入前審查資料，核對來源。</dd></div>
            </dl>
          </article>
          <article class="compare-card cowork">
            <header><h3>Cowork</h3><span>委派完整成果</span></header>
            <dl>
              <div><dt>適用目的</dt><dd>多份檔案、跨工具與需要多步驟的工作。</dd></div>
              <div><dt>誰主導</dt><dd>你訂目標、範圍及限制；AI 規劃、執行與回報。</dd></div>
              <div><dt>資料與工具</dt><dd>在核准環境內讀寫指定資料夾、使用連接工具。</dd></div>
              <div><dt>交付方式</dt><dd>完整工作成果及可供核對的活動紀錄。</dd></div>
              <div><dt>額度與資安</dt><dd>複雜工作通常較耗量；限縮操作範圍，人工核准重要動作。</dd></div>
            </dl>
          </article>
        </div>
        <p class="callout">
          <strong>選用原則：</strong>先用對話；資料多、步驟多或需要實際操作檔案，再考慮 Cowork。若需建立可重複執行的程式工具，評估 Claude Code 並交 IT 審查。<a href="#ch8" @click="emit('reveal', 'ch8')">進入完整 Cowork 教學 →</a>
        </p>
      </section>

      <section class="section" id="lessons">
        <div class="section-head">
          <div>
            <p class="eyebrow">完整參考</p>
            <h2>完整圖解教學</h2>
          </div>
          <p>點開需要的功能即可，不必一次學完。</p>
        </div>

        <div class="reader">
          <aside aria-label="章節索引" class="reader-nav">
            <h3>章節索引</h3>
            <label class="small" for="search">搜尋功能或關鍵字</label>
            <input class="search" id="search" v-model="searchQuery" placeholder="例如：財務、MCP、排程、Excel" type="search" />
            <nav aria-label="章節導覽" class="chapter-nav">
              <div
                v-for="group in CHAPTER_GROUPS"
                :key="group.title"
                class="chapter-nav-group"
                :hidden="!isGroupVisible(group)"
              >
                <p class="chapter-nav-title">{{ group.title }}</p>
                <a
                  v-for="ch in group.items"
                  :key="ch.id"
                  class="chapter-link"
                  :data-chapter="ch.id"
                  :href="'#' + ch.id"
                  :hidden="!visibleChapterIds.has(ch.id)"
                  @click="emit('reveal', ch.id)"
                >
                  <span>{{ ch.num }}</span>{{ ch.label }}
                </a>
              </div>
            </nav>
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
            <p class="empty" id="empty" :hidden="visibleChapterIds.size > 0">
              沒有符合目前篩選的章節。可清除關鍵字、切換階段，或查看左側職務案例搜尋結果。
            </p>
            <div class="lessons-list" ref="lessonsRef" v-html="chaptersHtml" @click="onLessonsClick" />
          </div>
        </div>
      </section>
    </details>
  </section>
</template>
