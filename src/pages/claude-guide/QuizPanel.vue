<script setup>
import { ref } from 'vue';
import { QUIZ_ITEMS } from './data.js';

const revealed = ref(false);
const resultMessage = ref('');

function onSubmit() {
  revealed.value = true;
  resultMessage.value = '已展開參考答案。';
}

function onReset() {
  revealed.value = false;
  resultMessage.value = '';
}
</script>

<template>
  <section class="lab-section claude-collapsible-section">
    <div class="lab-section-meta">
      <span>04</span>
      <small>KNOWLEDGE CHECK</small>
    </div>
    <details class="lab-accordion library-panel" id="quiz-panel">
      <summary>
        <span class="library-label">
          <small>選填 / 課後練習</small>
          <strong>確認自己是否學會</strong>
          <span>13 題觀念測驗，作答後查看解答</span>
        </span>
        <span aria-hidden="true" class="lab-acc-icon" />
      </summary>
      <section class="section" id="quiz">
        <div class="section-head">
          <div>
            <p class="eyebrow">06 / KNOWLEDGE CHECK</p>
            <h2>學完請自我檢查</h2>
          </div>
          <p>可自由練習並查看參考答案，不評分。觀念練習不代表公司授權或實作通過。</p>
        </div>
        <form class="quiz-card" id="quiz-form" @submit.prevent="onSubmit" @reset="onReset">
          <div class="quiz-grid">
            <fieldset
              v-for="(item, idx) in QUIZ_ITEMS"
              :key="item.num"
              class="quiz-item"
              :data-answer="item.answer"
            >
              <legend><b>{{ item.num }}</b> {{ item.question }}</legend>
              <label v-for="(opt, optIdx) in item.options" :key="optIdx">
                <input :name="'q' + idx" type="radio" :value="String(optIdx)" />
                <span>{{ opt }}</span>
              </label>
              <p class="quiz-feedback" :hidden="!revealed">
                <strong>參考答案：{{ item.options[Number(item.answer)] }}</strong>
                {{ item.feedback }}
              </p>
            </fieldset>
          </div>
          <div class="quiz-actions">
            <button class="btn primary" type="submit">查看參考答案</button>
            <button class="btn" type="reset">清除選項</button>
            <span aria-live="polite" class="quiz-result" id="quiz-result">{{ resultMessage }}</span>
          </div>
        </form>
      </section>
    </details>
  </section>
</template>
