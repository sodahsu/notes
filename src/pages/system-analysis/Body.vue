<script setup>
import CodeBlock from '../../components/CodeBlock.vue';
import SiteLink from '../../components/SiteLink.vue';
import Table from './Table.vue';
import Text from './Text.vue';
// 一個 block 的內容：段落、清單、表格、指令框、連結，有哪個畫哪個
defineProps({ block: { type: Object, required: true } });
</script>
<template>
  <p v-if="block.p"><Text :text="block.p" /></p>
  <ol v-if="block.ol"><li v-for="item in block.ol" :key="item"><Text :text="item" /></li></ol>
  <ul v-if="block.ul"><li v-for="item in block.ul" :key="item"><Text :text="item" /></li></ul>
  <Table v-if="block.table" v-bind="block.table" />
  <CodeBlock v-if="block.code" :code="block.code" class="overflow-x-auto break-words whitespace-pre-wrap text-note" />
  <p v-if="block.link"><SiteLink :href="block.link.href" class="inline-flex min-h-11 items-center underline">{{ block.link.text }}</SiteLink></p>
</template>
