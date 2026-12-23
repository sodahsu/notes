<script setup>
import Disclosure from '../../components/ui/Disclosure.vue';
// 一章是一條章節列（HUB-12、HUB-22）。id 放在 details 本身：client.js 只展開目標自己或外層的 details。
defineProps({ id: String, title: String, description: String });
// 收合、捲回這一列、焦點放回標題列；沒有 JavaScript 時只是連到自己這章。
// stop：網址已是本章時，client.js 會把同一個錨點連結當成要重新展開。
function close(event) {
  const chapter = event.currentTarget.closest('details');
  chapter.open = false;
  chapter.querySelector(':scope > summary').focus({ preventScroll: true });
  chapter.scrollIntoView({ block: 'start' });
}
</script>

<template>
  <Disclosure :id="id" class="ui-page chapter-row">
    <template #summary><h2>{{ title }}</h2><span>{{ description }}</span></template>
    <slot />
    <p class="chapter-back"><a :href="'#' + id" @click.prevent.stop="close">收起這章 ↑</a></p>
  </Disclosure>
</template>
