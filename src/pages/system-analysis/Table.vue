<script setup>
import SiteLink from '../../components/SiteLink.vue';
import Text from './Text.vue';
// data-label 給手機的卡片式排版用（main.css 的三欄以上表格）
defineProps({ caption: { type: String, required: true }, head: { type: Array, required: true }, rows: { type: Array, required: true } });
</script>
<template>
  <div class="lab-table" role="region" tabindex="0" :aria-label="caption">
    <span class="table-scroll-hint" aria-hidden="true">← 左右滑動查看表格 →</span>
    <table class="w-full text-left">
      <caption class="sr-only">{{ caption }}</caption>
      <thead><tr><th v-for="name in head" :key="name" scope="col" :class="{ 'whitespace-nowrap': name.length <= 4 }">{{ name }}</th></tr></thead>
      <tbody>
        <tr v-for="(row, i) in rows" :key="i">
          <td v-for="(cell, j) in row" :key="j" :data-label="head[j]" :class="['align-top', { 'whitespace-nowrap': cell.length <= 6 }]">
            <SiteLink v-if="cell.href" :href="cell.href" class="inline-flex min-h-11 items-center underline">{{ cell.text }}</SiteLink>
            <Text v-else :text="cell" />
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
