<script setup>
import { computed, inject } from 'vue';
import { CASES, ROLE_CHAPTERS, ROLE_KEYS, ROLES } from '../data.js';

const props = defineProps({
  chapter: { type: String, required: true },
});

const role = inject('claudeRole');
const caseKey = computed(() => ROLES[role.value].caseKeys[ROLE_CHAPTERS[props.chapter][ROLE_KEYS.indexOf(role.value)]]);
const summary = computed(() => {
  const c = CASES[caseKey.value];
  return `${ROLES[role.value].name}｜${c.title} · ${c.model}。下載素材、操作、比對解答與人工驗收。`;
});
</script>

<template>
  <div class="role-context" :data-context="chapter">
    <h4>依職務練習（行政／財務／人資）</h4>
    <p class="small context-text">{{ summary }}</p>
    <button class="btn context-go" :data-case="caseKey" type="button">前往本職務案例 →</button>
  </div>
</template>
