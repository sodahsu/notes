<script setup>
import { ref } from 'vue';
import Disclosure from '../../components/ui/Disclosure.vue';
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
  <Disclosure class="library-panel border! border-ink! bg-surface px-4 max-md:-mx-5 max-md:border-x-0! md:px-6" id="quiz-panel">
      <template #summary>
        <span class="library-label min-w-0 py-2">
          <strong class="block text-card font-bold text-balance">確認自己是否學會</strong>
          <span class="block text-body font-normal text-ink-2">13 題觀念測驗，作答後查看解答</span>
        </span>
      </template>
      <section class="section" id="quiz">
        <h2 class="sr-only">學完請自我檢查</h2>
        <p class="mb-4">可自由練習並查看參考答案，不評分。觀念練習不代表公司授權或實作通過。</p>
        <form class="quiz-card" id="quiz-form" @submit.prevent="onSubmit" @reset="onReset">
          <div class="quiz-grid grid gap-x-6 gap-y-5 lg:grid-cols-2">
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
          <div class="quiz-actions mt-6 flex flex-wrap items-center gap-3">
            <button class="btn primary" type="submit">查看參考答案</button>
            <button class="btn" type="reset">清除選項</button>
            <span aria-live="polite" class="quiz-result text-note font-semibold" id="quiz-result">{{ resultMessage }}</span>
          </div>
        </form>
      </section>
  </Disclosure>
</template>
