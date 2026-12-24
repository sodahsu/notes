<script setup>
import Person from '../../workflow/Person.vue';
import Folder from './Folder.vue';
</script>
<template>
  <svg viewBox="0 0 320 156" role="img" aria-label="示意圖：changes 資料夾放想改的，specs 資料夾放現在的規定。做完、驗過、由人確認，才從左邊搬到右邊。" class="art art-mid" font-size="15" fill="#111">
    <Folder :x="2" :y="22" :width="112" :height="130" />
    <Folder :x="206" :y="22" :width="112" :height="130" />
    <g text-anchor="middle">
      <text x="58" y="52" font-weight="700">changes/</text><text x="262" y="52" font-weight="700">specs/</text>
      <text x="58" y="140">想改的</text><text x="262" y="140">現在的規定</text>
      <text x="160" y="116">做完驗過</text><text x="160" y="137">才搬</text>
    </g>
    <path d="M32 66h52v54H32z" fill="none" stroke="#111" stroke-width="2" stroke-dasharray="7 5" />
    <path d="M42 80h32M42 94h32M42 108h20" stroke="#4a4a48" stroke-width="2" />
    <path d="M236 66h52v54h-52z" fill="#fff" stroke="#111" stroke-width="2" />
    <path d="M246 80h32M246 94h32M246 108h20" stroke="#111" stroke-width="2" />
    <path d="M122 88h66M174 76l14 12-14 12" fill="none" stroke="#111" stroke-width="3" />
    <Person :x="156" :y="45" :size="1.1" />
  </svg>
</template>
