<script setup>
// 有 href 是連結，沒有就是按鈕；inverted 用在黑底區塊上。
defineProps({ href: String, primary: Boolean, inverted: Boolean });
</script>

<template>
  <component :is="href ? 'a' : 'button'" class="btn inline-flex min-h-11 cursor-pointer items-center border px-4 py-2 font-semibold no-underline disabled:opacity-45" :class="inverted ? 'primary border-white bg-white text-ink' : primary ? 'primary border-ink bg-ink text-white' : 'border-ink'" :href="href"><slot /></component>
</template>
