<script setup>
import Person from '../workflow/Person.vue';
import Robot from '../workflow/Robot.vue';
// 圖裡不放字：手機上圖只佔卡片一半寬，有字會小到看不清
defineProps({ name: { type: String, required: true } });
const labels = {
  claude: '示意圖：一疊文件交給 AI，整理成一張表格。',
  orca: '示意圖：一個人看著三個 AI，各自做不同的工作。',
  codex: '示意圖：小、中、大三種工作，分別交給小、中、大三種模型。',
};
</script>
<template>
  <svg :viewBox="name === 'claude' ? '6 18 188 108' : name === 'orca' ? '6 4 192 144' : '6 4 192 146'" role="img" :aria-label="labels[name]" fill="#111">
    <g v-if="name === 'claude'">
      <g fill="#f4f4f2" stroke="#111" stroke-width="2">
        <path d="M8 20H60V92H8z" /><path d="M20 34H72V106H20z" /><path d="M32 48H84V120H32z" />
      </g>
      <path d="M42 66H74M42 82H74M42 98H62" stroke="#4a4a48" stroke-width="3" />
      <path d="M92 72H110" stroke="#111" stroke-width="3" /><path d="M108 63 L120 72 L108 81z" />
      <path d="M130 34H192V112H130z" fill="#fff" stroke="#111" stroke-width="2" />
      <path d="M130 34H192V52H130z" />
      <path d="M130 72H192M130 92H192M152 52V112" stroke="#111" stroke-width="2" />
    </g>
    <g v-else-if="name === 'orca'">
      <path d="M46 70L76 28M50 80H76M46 90L76 130" stroke="#4a4a48" stroke-width="2" stroke-dasharray="6 5" />
      <Person :x="28" :y="80" :size="1.4" />
      <Robot :x="104" :y="30" :size="0.8" /><Robot :x="104" :y="82" :size="0.8" /><Robot :x="104" :y="132" :size="0.8" />
      <g fill="#f4f4f2" stroke="#111" stroke-width="2">
        <path d="M148 8H196V44H148z" /><path d="M148 60H196V96H148z" /><path d="M148 110H196V146H148z" />
      </g>
      <path d="M157 18H187M157 27H187M157 35H175" stroke="#111" stroke-width="2" />
      <path d="M156 68H188V88H156z M156 75H188" fill="none" stroke="#111" stroke-width="2" />
      <path d="M165 120l-9 8l9 8M179 120l9 8l-9 8" fill="none" stroke="#111" stroke-width="2" />
    </g>
    <g v-else>
      <!-- 三列中心是 22、65、120；機器人含天線的中心比座標高 7.5 倍率 -->
      <path d="M22 14H38V30H22zM16 51H44V79H16zM8 98H52V142H8z" />
      <g stroke="#111" stroke-width="3">
        <path d="M70 22H108M70 65H108M70 120H108" />
      </g>
      <path d="M106 14.5 L118 22 L106 29.5zM106 57.5 L118 65 L106 72.5zM106 112.5 L118 120 L106 127.5z" />
      <Robot :x="164" :y="26" :size="0.55" /><Robot :x="164" :y="70.6" :size="0.75" /><Robot :x="164" :y="127.5" />
    </g>
  </svg>
</template>
