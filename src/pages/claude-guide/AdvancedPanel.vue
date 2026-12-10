<script setup>
import { ADVANCED_TOPICS } from './data.js';

const emit = defineEmits(['reveal']);
</script>

<template>
  <section class="lab-section claude-collapsible-section">
    <div class="lab-section-meta">
      <span>02</span>
      <small>ADVANCED</small>
    </div>
    <details class="lab-accordion library-panel advanced-panel" id="advanced">
      <summary>
        <span class="library-label">
          <small>第 5 階段 / 選學</small>
          <strong>依工作需要選學進階功能</strong>
          <span>依工作需求選擇功能，不必先完成初階。</span>
        </span>
        <span aria-hidden="true" class="lab-acc-icon" />
      </summary>
      <div class="advanced-content">
        <p>先選一個工作上需要的功能，閱讀操作圖解及資安提醒。再跟著章內練習操作，對照參考成果核對。不必一次學完。</p>
        <div class="advanced-grid" id="advanced-grid">
          <a
            v-for="topic in ADVANCED_TOPICS"
            :key="topic.id"
            :href="'#' + topic.id"
            class="advanced-choice"
            @click="emit('reveal', topic.id)"
          >
            <span class="advanced-task">{{ topic.task }}</span>
            <strong>{{ topic.name }}</strong>
            <span class="small">{{ topic.desc }}</span>
            <span class="simple-link">跟著做 →</span>
          </a>
        </div>
        <div class="callout warning">
          進階功能可能讀寫資料、執行程式或操作外部工具。使用前先確認公司授權與手動核准方式；未通過測試，不要直接處理正式資料。
        </div>
      </div>
    </details>
  </section>
</template>
