<script setup>
import Person from '../workflow/Person.vue';
import Robot from '../workflow/Robot.vue';
// 每個情境一組前後對照。圖裡不放字：手機上圖只有半欄寬
const props = defineProps({ mission: { type: String, required: true }, after: Boolean });
const labels = {
  'mission-pm': ['示意圖：三個人頭上是三個不同的泡泡：存草稿、通知、付款，各想各的。', '示意圖：一張清單分成三格：已確認、待決策、可驗收。待決策那格要由人決定。'],
  'mission-design': ['示意圖：手機畫面的送出鈕被底欄蓋住一半。', '示意圖：同一個手機畫面，送出鈕完整露在底欄上方。'],
  'mission-team': ['示意圖：兩個 AI 擠著改同一份檔案，其中一個沒有回覆。', '示意圖：兩個 AI 各有自己的資料夾，由人驗收。'],
};
</script>
<template>
  <svg viewBox="0 0 240 160" role="img" :aria-label="labels[props.mission][props.after ? 1 : 0]" fill="#111">
    <template v-if="mission === 'mission-pm'">
      <g v-if="!after">
        <g fill="#fff" stroke="#111" stroke-width="3">
          <path d="M6 8H74V70H50L40 84L30 70H6z" /><path d="M86 8H154V70H130L120 84L110 70H86z" /><path d="M166 8H234V70H210L200 84L190 70H166z" />
        </g>
        <path d="M22 22H52L60 30V56H22zM30 22V34H48V22M30 56V42H52V56" fill="none" stroke="#111" stroke-width="4" />
        <path d="M102 50H138C130 44 132 36 130 30C128 18 112 18 110 30C108 36 110 44 102 50zM114 56H126" fill="none" stroke="#111" stroke-width="4" />
        <circle cx="200" cy="39" r="19" fill="none" stroke="#111" stroke-width="4" /><path d="M200 27V51M208 32H196Q190 36 196 39H204Q210 43 204 46H192" fill="none" stroke="#111" stroke-width="3" />
        <Person :x="40" :y="126" :size="1.6" color="#4a4a48" /><Person :x="120" :y="126" :size="1.6" color="#4a4a48" /><Person :x="200" :y="126" :size="1.6" color="#4a4a48" />
      </g>
      <g v-else>
        <path d="M24 6H216V154H24z" fill="#f4f4f2" stroke="#111" stroke-width="4" />
        <path d="M27 57H213V103H27z" fill="#ff4a1c" />
        <path d="M24 56H216M24 104H216" stroke="#111" stroke-width="3" />
        <path d="M46 32l10 10l18-22" fill="none" stroke="#111" stroke-width="7" />
        <path d="M50 72Q50 64 60 64Q70 64 70 72Q70 78 60 82V87" fill="none" stroke="#111" stroke-width="6" /><path d="M56 92h8v8h-8z" />
        <path d="M46 116H74V144H46zM52 130l6 6l10-12" fill="none" stroke="#111" stroke-width="4" />
        <path d="M98 28H194M98 42H160M98 74H194M98 88H176M98 124H194M98 138H150" stroke="#4a4a48" stroke-width="5" />
      </g>
    </template>
    <template v-else-if="mission === 'mission-design'">
      <path d="M62 4H178V156H62z" fill="#fff" stroke="#111" stroke-width="6" />
      <path d="M76 20H164V40H76zM76 50H164V70H76z" fill="#f4f4f2" stroke="#4a4a48" stroke-width="3" />
      <g v-if="!after">
        <path d="M76 80H128" stroke="#111" stroke-width="3" />
        <path d="M76 112H164V144H76z" fill="#4a4a48" /><path d="M65 128H175V153H65z" />
        <path d="M76 128V144H164V128" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="6 5" />
        <path d="M194 128H228M194 128l14-12M194 128l14 12" fill="none" stroke="#111" stroke-width="6" />
      </g>
      <g v-else>
        <path d="M76 90H164V122H76z" fill="#4a4a48" /><path d="M106 106l8 8l18-18" fill="none" stroke="#fff" stroke-width="5" />
        <path d="M65 134H175V153H65z" />
      </g>
    </template>
    <template v-else>
      <g v-if="!after">
        <path d="M90 62H136L152 78V146H90z" fill="#f4f4f2" stroke="#111" stroke-width="4" />
        <path d="M102 94H140M102 110H140M102 126H126" stroke="#4a4a48" stroke-width="5" />
        <Robot :x="38" :y="110" :size="1.3" /><Robot :x="202" :y="110" :size="1.3" />
        <path d="M70 110H100M170 110H142" stroke="#111" stroke-width="6" />
        <path d="M108 20l26 26M134 20l-26 26" stroke="#111" stroke-width="7" />
        <path d="M172 8H234V46H212L202 60V46H172z" fill="#fff" stroke="#111" stroke-width="3" />
        <path d="M184 23h8v8h-8zM199 23h8v8h-8zM214 23h8v8h-8z" />
      </g>
      <g v-else>
        <g fill="#f4f4f2" stroke="#111" stroke-width="3">
          <path d="M6 8H46V20H106V88H6z" /><path d="M134 8H174V20H234V88H134z" />
        </g>
        <Robot :x="56" :y="60" /><Robot :x="184" :y="60" />
        <path d="M56 92L94 124M184 92L146 124" stroke="#4a4a48" stroke-width="4" stroke-dasharray="6 5" />
        <Person :x="120" :y="132" :size="1.4" />
        <path d="M156 132l10 10l20-22" fill="none" stroke="#111" stroke-width="7" />
      </g>
    </template>
  </svg>
</template>
