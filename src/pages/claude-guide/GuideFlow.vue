<script setup>
import { computed, nextTick, ref, watch } from 'vue';
import SectionHeading from '../../components/SectionHeading.vue';
import {
  ASSETS,
  CASES,
  FIRST_PROMPTS,
  GUIDE_STEPS,
  GUIDED_STAGES,
  ROLE_KEYS,
  ROLES,
  STAGE_LABELS,
} from './data.js';
import { copyPromptFromButton, downloadAsset } from './actions.js';
import { caseSwapLine } from './case-swap.js';

const props = defineProps({
  state: { type: Object, required: true },
});

const emit = defineEmits(['notify', 'reveal', 'zoom', 'open-advanced']);

const stepTitleRef = ref(null);
const helpRef = ref(null);
const caseAnswerRef = ref(null);
const coworkNotesRef = ref(null);
const stageButtonsRef = ref([]);

const currentRole = computed(() => ROLES[props.state.role]);
const currentCaseKey = computed(() => props.state.selection[props.state.role] || currentRole.value.caseKeys[0]);
const currentCase = computed(() => CASES[currentCaseKey.value]);
const currentStep = computed(() => GUIDE_STEPS[props.state.guideStep]);
const currentFirstPrompt = computed(() => FIRST_PROMPTS[props.state.role]);
const stageIndex = computed(() => GUIDED_STAGES.findIndex(group => group.includes(props.state.guideStep)));
const isPracticeStep = computed(() => props.state.guideStep >= 7 && props.state.guideStep <= 9);
const showInstructions = computed(() => props.state.guideStep !== 0 && !isPracticeStep.value);

watch(currentCaseKey, () => {
  if (caseAnswerRef.value) caseAnswerRef.value.open = false;
});
watch(() => props.state.mode, () => {
  if (coworkNotesRef.value) coworkNotesRef.value.open = false;
});

function selectRole(roleKey) {
  props.state.role = roleKey;
}

function selectMode(mode) {
  props.state.mode = mode;
}

function onCaseChange(event) {
  const id = event.target.value;
  if (!Object.hasOwn(CASES, id)) return;
  props.state.role = CASES[id].role;
  props.state.selection[props.state.role] = id;
}

async function setStep(index, move = false) {
  props.state.guideStep = Math.max(0, Math.min(10, index));
  if (helpRef.value) helpRef.value.open = false;
  if (move) {
    try {
      history.replaceState(null, '', '#guide');
    } catch {
      // Ignore history restrictions on file:// URLs.
    }
    await nextTick();
    document.getElementById('guide')?.scrollIntoView({ block: 'start' });
    stepTitleRef.value?.focus({ preventScroll: true });
  }
}

function onStageClick(idx) {
  setStep(GUIDED_STAGES[idx][0], true);
}

function onStageKeydown(event, idx) {
  let target = null;
  if (event.key === 'ArrowRight') target = (idx + 1) % STAGE_LABELS.length;
  else if (event.key === 'ArrowLeft') target = (idx - 1 + STAGE_LABELS.length) % STAGE_LABELS.length;
  else if (event.key === 'Home') target = 0;
  else if (event.key === 'End') target = STAGE_LABELS.length - 1;
  if (target === null) return;
  event.preventDefault();
  stageButtonsRef.value[target]?.focus();
  setStep(GUIDED_STAGES[target][0], false);
}

function onNext() {
  if (props.state.guideStep < 10) {
    setStep(props.state.guideStep + 1, true);
  } else {
    emit('open-advanced');
  }
}

function onDownload(assetId) {
  downloadAsset(assetId, msg => emit('notify', msg));
}

function onCopy(event) {
  copyPromptFromButton(event.currentTarget, msg => emit('notify', msg));
}

function onZoomStepImage(event) {
  if (!currentStep.value.image) return;
  emit('zoom', {
    trigger: event.currentTarget,
    src: currentStep.value.image.src,
    alt: currentStep.value.image.alt,
    title: `${currentStep.value.image.title || currentStep.value.title}｜介面示意`,
  });
}

defineExpose({ setStep });
</script>

<template>
  <section id="guide" class="lab-section guide-shell" aria-labelledby="guide-title">
    <span id="guide-title" class="sr-only">從第一次操作開始</span>
    <SectionHeading number="02" eyebrow="GUIDED LEARNING" title="從第一次操作開始" />

    <div class="guide-column">
      <div class="callout warning">
        <strong>先確認資料安全：</strong>使用公司核准帳號及本頁虛構素材。勿上傳未核准資料。圖解為重繪示意，非實機截圖；請以實際 App 為準。
      </div>

      <div aria-label="教學主題" class="guide-stages" id="guide-stages">
        <button
          v-for="(label, idx) in STAGE_LABELS"
          :key="label"
          :ref="el => { if (el) stageButtonsRef[idx] = el; }"
          type="button"
          class="btn"
          :class="{ current: idx === stageIndex }"
          :data-guide-stage="idx"
          :aria-current="idx === stageIndex ? 'step' : undefined"
          @click="onStageClick(idx)"
          @keydown="onStageKeydown($event, idx)"
        >
          <span>0{{ idx + 1 }}</span>
          <strong>{{ label }}</strong>
        </button>
      </div>

      <article class="guide-card" id="guide-card">
        <div class="guide-heading">
          <span class="guide-kicker" id="guide-kicker">{{ STAGE_LABELS[stageIndex] }}</span>
          <h3 id="step-title" ref="stepTitleRef" tabindex="-1">{{ currentStep.title }}</h3>
          <p id="step-desc">{{ currentStep.desc }}</p>
        </div>

        <div id="guide-body">
          <section class="guide-role-panel" id="roles" :hidden="state.guideStep !== 0">
            <div aria-label="職務選擇" class="role-grid">
              <button
                v-for="roleKey in ROLE_KEYS"
                :key="roleKey"
                type="button"
                class="role-card"
                :data-role="roleKey"
                :aria-pressed="String(state.role === roleKey)"
                @click="selectRole(roleKey)"
              >
                <span class="role-icon">
                  <svg v-if="roleKey === 'admin'" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" viewBox="0 0 24 24">
                    <path d="M3 7h18v13H3z M8 7V4h8v3 M3 12h18 M10 12v2h4v-2" />
                  </svg>
                  <svg v-else-if="roleKey === 'finance'" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" viewBox="0 0 24 24">
                    <path d="M5 3h14v18H5z M8 7h8 M8 11h2 M14 11h2 M8 15h2 M14 15h2 M8 18h2 M14 18h2" />
                  </svg>
                  <svg v-else aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" viewBox="0 0 24 24">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M20 21v-2a4 4 0 0 0-3-4 M17 3a4 4 0 0 1 0 8" />
                  </svg>
                </span>
                <span>
                  <strong>{{ ROLES[roleKey].name }}</strong>
                  <span>{{ ROLES[roleKey].tag }}</span>
                </span>
                <span aria-hidden="true" class="role-selected">✓</span>
              </button>
            </div>
            <div class="role-brief">
              <p id="role-intro">{{ currentRole.intro }}</p>
            </div>
          </section>

          <section class="guide-practice-panel" id="practice" :hidden="!isPracticeStep">
            <article class="case-box">
              <div class="case-header">
                <div>
                  <p class="eyebrow" id="case-role">{{ currentRole.en }} / {{ currentRole.name }}實作</p>
                  <h3 id="case-title">{{ currentCase.title }}</h3>
                </div>
                <span class="pill">虛構資料 · 安全練習</span>
              </div>
              <div class="case-body">
                <div class="practice-substep" id="practice-download" :hidden="state.guideStep !== 7">
                  <p class="guide-instruction">先下載本次練習的虛構資料，存到方便找到的位置，例如「下載」資料夾。</p>
                  <div class="guide-assets">
                    <div class="data-buttons">
                      <span class="data-buttons" id="case-downloads" :hidden="state.mode === 'cowork'">
                        <button
                          v-for="assetId in currentCase.files"
                          :key="assetId"
                          type="button"
                          class="btn asset-download"
                          :data-asset="assetId"
                          @click="onDownload(assetId)"
                        >
                          下載 {{ ASSETS[assetId].name }}
                        </button>
                      </span>
                      <button
                        class="btn"
                        id="case-bundle"
                        type="button"
                        :hidden="state.mode !== 'cowork'"
                        :data-asset="currentCase.zip"
                        @click="onDownload(currentCase.zip)"
                      >
                        下載完整練習資料夾（ZIP）
                      </button>
                    </div>
                  </div>
                  <details class="lab-accordion guide-options">
                    <summary><span>選擇其他案例或工作方式（Cowork）</span></summary>
                    <div class="guide-options-body">
                      <div class="practice-select">
                        <label for="case-select"><strong>選擇練習（先做初階）</strong></label>
                        <select class="search" id="case-select" :value="currentCaseKey" @change="onCaseChange">
                          <option v-for="ck in currentRole.caseKeys" :key="ck" :value="ck">
                            {{ CASES[ck].stage }}｜{{ CASES[ck].title }}
                          </option>
                        </select>
                        <p class="small" id="case-recommend">{{ currentCase.stage }} · 建議 {{ currentCase.model }} · 完成後比對參考解答</p>
                      </div>
                      <p class="small">第一次練習先使用對話（Chat）。熟悉後若想試用 Cowork，再下載對應的完整練習資料夾。</p>
                      <div aria-label="練習工作方式" class="segmented">
                        <button type="button" data-mode="chat" :aria-pressed="String(state.mode === 'chat')" @click="selectMode('chat')">對話 Chat</button>
                        <button type="button" data-mode="cowork" :aria-pressed="String(state.mode === 'cowork')" @click="selectMode('cowork')">Cowork</button>
                      </div>
                      <details class="lab-accordion optional-notes" id="cowork-notes" ref="coworkNotesRef" :hidden="state.mode !== 'cowork'">
                        <summary><span>進階：Cowork 資料夾與工作流程</span></summary>
                        <div class="optional-notes-body">
                          <div class="callout warning">
                            Cowork：解壓 ZIP，僅授權該 <strong>claude-practice-…</strong> 父資料夾。input 為來源副本（不得修改）；output 為成果。先用手動核准、確認計畫，禁止讀取其他位置及正式系統。Chat 則上傳 input 內相同素材。
                          </div>
                          <div aria-label="可重複工作流程" class="flow">
                            <span>核准資料</span><i aria-hidden="true">→</i><span id="role-skill">{{ currentRole.skill }}</span><i aria-hidden="true">→</i><span>人工驗收</span><i aria-hidden="true">→</i><span id="role-schedule">{{ currentRole.schedule }}</span>
                          </div>
                        </div>
                      </details>
                    </div>
                  </details>
                </div>

                <div class="practice-substep" id="practice-prompt" :hidden="state.guideStep !== 8">
                  <p class="guide-instruction">回到 Claude，依下方步驟加入練習資料，再複製提示詞貼上並送出。</p>
                  <p class="small" id="mode-help">
                    {{ state.mode === 'chat'
                      ? '開啟 Claude 新對話，按 ＋ 上傳剛下載的檔案，再貼上指令。'
                      : '解壓 ZIP，只授權練習資料夾。先看執行計畫，再確認輸出；不要修改 input 原檔。' }}
                  </p>
                  <div class="prompt">
                    <div class="prompt-head">
                      <span>貼到 Claude 的指令</span>
                      <button class="copy" type="button" @click="onCopy">複製</button>
                    </div>
                    <pre id="role-prompt">{{ currentCase[state.mode] }}</pre>
                  </div>
                  <p class="case-swap" id="role-swap">{{ caseSwapLine(currentCase) }}</p>
                </div>

                <div class="practice-substep" id="practice-check" :hidden="state.guideStep !== 9">
                  <p class="guide-instruction">先閱讀 Claude 的回答或產出檔案，再開啟參考答案。逐項核對結果。</p>
                  <aside class="case-side">
                    <h4>3. 核對成果</h4>
                    <ul id="role-checks">
                      <li v-for="item in currentCase.checks" :key="item">{{ item }}</li>
                    </ul>
                    <details class="lab-accordion answer-box" id="case-answer" ref="caseAnswerRef">
                      <summary><span>查看參考答案（可直接查看）</span></summary>
                      <div class="answer-box-body">
                        <p id="expected-answer">{{ currentCase.answer }}</p>
                        <h4>常見錯誤</h4>
                        <p id="case-errors">{{ currentCase.errors }}</p>
                      </div>
                    </details>
                    <details class="lab-accordion optional-notes">
                      <summary><span>這項練習的資安限制</span></summary>
                      <div class="optional-notes-body">
                        <p id="role-risk">{{ currentCase.risk }}</p>
                      </div>
                    </details>
                  </aside>
                </div>
              </div>
            </article>
          </section>

          <div id="guide-instructions" :hidden="!showInstructions">
            <template v-if="state.guideStep === 1">
              <ol class="guide-actions-list">
                <li>使用官方安裝程式，依公司規定安裝 Claude Desktop。</li>
                <li>開啟程式，以公司核准的帳號登入。</li>
                <li>若介面提供繁體中文：點左下角帳號 → 語言 → 中文（繁體）。</li>
              </ol>
              <a class="btn" href="https://claude.com/download" target="_blank" rel="noopener noreferrer">官方下載 ↗</a>
              <p class="small guide-margin">Windows 可用 Win + 方向鍵將本頁與 Claude 並排。若公司禁止安裝，先依 IT 指示使用網頁版；部分進階功能可能不同。</p>
            </template>

            <template v-else-if="state.guideStep === 2">
              <div class="guide-safety">
                <strong>練習用：本頁虛構資料</strong>
                <p>正式文件先確認公司核准範圍；個資、薪資、未公開財務或合約不得自行上傳。密碼、API Key、登入憑證不可貼入對話。</p>
                <p id="guide-role-risk">{{ currentRole.risks }}</p>
              </div>
              <p class="small">使用 Claude 不代表取得公司資料授權；不將資料用於模型訓練，也不等於資料沒有傳送至外部服務。</p>
            </template>

            <template v-else-if="state.guideStep === 3">
              <ol class="guide-actions-list">
                <li>開啟「新對話」，使用一般對話工作方式。</li>
                <li>複製下方練習指令，貼入訊息框，按送出。</li>
                <li>閱讀 Claude 的回答，先不要拿去正式使用。</li>
              </ol>
            </template>

            <template v-else-if="state.guideStep === 4">
              <ol class="guide-actions-list">
                <li>把下方指令貼到同一個對話，再送出。</li>
                <li>比較修改前後的回答。</li>
                <li id="guide-verify-first">{{ currentFirstPrompt.verify }}</li>
              </ol>
            </template>

            <template v-else-if="state.guideStep === 5">
              <div class="guide-models">
                <div><strong>Haiku</strong><span>快速問答、簡單翻譯</span></div>
                <div class="guide-recommended"><strong>Sonnet</strong><span>日常主力：Email、文件、表格</span></div>
                <div><strong>Opus</strong><span>複雜比對、深度分析</span></div>
                <div><strong>Fable</strong><span>特別複雜的長程工作（如可用）</span></div>
              </div>
              <p class="guide-margin">在對話輸入框附近的模型選單，若可選擇，先選 Sonnet；「推理程度（Effort）」先使用預設值（介面上標示為「努力程度」）。不是每個方案都有所有模型或程度。</p>
            </template>

            <template v-else-if="state.guideStep === 6">
              <div class="guide-quota">
                <div><strong>5 小時額度</strong><p>短時間內的使用量，依帳號顯示的時間重設。</p></div>
                <div><strong>每週額度</strong><p>整週累積用量；短期額度恢復，不代表每週額度也恢復。</p></div>
              </div>
              <p class="guide-margin">打開設定 → 使用量（Usage），查看剩餘用量與重設時間。Chat、Cowork、Code 可能共用訂閱用量；不同方案另有例外。</p>
            </template>

            <template v-else-if="state.guideStep === 10">
              <p>依工作需求選讀進階功能，不必一次學完。</p>
              <a href="#advanced" class="btn guide-margin" @click="emit('reveal', 'advanced')">直接查看進階選學 →</a>
            </template>
          </div>
        </div>

        <div class="guide-visual" :class="{ 'first-step': state.guideStep === 0 }" id="guide-visual" :hidden="!currentStep.image">
          <button class="guide-image" id="guide-image" type="button" @click="onZoomStepImage">
            <img id="guide-image-src" :src="currentStep.image?.src" :alt="currentStep.image?.alt || ''" />
            <span>點圖放大 ↗</span>
          </button>
          <p class="small" id="guide-image-caption">{{ currentStep.image?.caption || '操作介面示意｜非實機截圖；點圖放大。' }}</p>
        </div>

        <div class="prompt" id="guide-prompt" :hidden="!currentStep.prompt">
          <div class="prompt-head">
            <span>複製後貼到 Claude</span>
            <button class="copy" type="button" @click="onCopy">複製提示詞</button>
          </div>
          <pre id="guide-prompt-text">{{ currentStep.prompt ? currentFirstPrompt[currentStep.prompt] : '' }}</pre>
        </div>

        <div class="guide-footer">
          <button class="btn" id="guide-back" type="button" :disabled="state.guideStep === 0" @click="setStep(state.guideStep - 1, true)">← 上一步</button>
          <button class="btn primary" id="guide-next" type="button" @click="onNext">{{ state.guideStep === 10 ? '查看進階選學 →' : '下一步 →' }}</button>
        </div>

        <details class="lab-accordion guide-help" id="guide-help" ref="helpRef">
          <summary><span>遇到操作問題？查看提示</span></summary>
          <div class="guide-help-body">
            <p id="guide-help-text">{{ currentStep.help }}</p>
            <a class="simple-link" :href="'#' + currentStep.ref" id="guide-reference" @click="emit('reveal', currentStep.ref)">打開完整圖解教學 →</a>
          </div>
        </details>
      </article>

      <p class="guide-footnote">可自由切換教學；本頁不讀取 Claude 對話。</p>
    </div>
  </section>
</template>
