<script setup>
// 職務卡上的成果預覽。卡片是一個連結，圖對輔助科技隱藏，免得改掉連結名稱
defineProps({ role: { type: String, required: true } });
</script>
<template>
  <svg viewBox="0 0 160 104" aria-hidden="true" font-size="15" fill="#111" class="h-auto">
    <path d="M2 2h156v100H2z" fill="#fff" stroke="#111" stroke-width="2" />
    <template v-if="role === 'admin'">
      <text x="14" y="27" font-weight="700">主旨：工作報告</text>
      <path d="M4 38h152" stroke="#111" stroke-width="2" />
      <path d="M14 54h128M14 68h128M14 84h60" stroke="#4a4a48" stroke-width="3" />
      <path d="M88 76h62v20H88z" /><text x="119" y="91" text-anchor="middle" fill="#fff">週五前</text>
    </template>
    <template v-else-if="role === 'finance'">
      <path d="M4 27h152M4 52h152" stroke="#4a4a48" stroke-width="1.5" />
      <path d="M4 77h152v23H4z" />
      <text x="14" y="20">文具</text><text x="14" y="45">交通</text><text x="14" y="70">文具</text>
      <g text-anchor="end"><text x="146" y="20">350</text><text x="146" y="45">180</text><text x="146" y="70">420</text></g>
      <g fill="#fff" font-weight="700"><text x="14" y="94">合計</text><text x="146" y="94" text-anchor="end">950</text></g>
    </template>
    <template v-else>
      <path d="M4 4h152v30H4z" />
      <text x="14" y="25" fill="#fff" font-weight="700">新人報到通知</text>
      <text x="14" y="62">時間：待確認</text><text x="14" y="88">地點：待確認</text>
    </template>
  </svg>
</template>
