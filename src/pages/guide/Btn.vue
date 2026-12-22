<script setup>
// 有 href 是連結，沒有就是按鈕；inverted 用在黑底區塊上。
defineProps({ href: String, primary: Boolean, inverted: Boolean });
</script>

<template>
  <component :is="href ? 'a' : 'button'" class="btn" :class="inverted ? 'primary border-white bg-white text-ink' : primary ? 'primary bg-ink text-white' : ''" :href="href"><slot /></component>
</template>
