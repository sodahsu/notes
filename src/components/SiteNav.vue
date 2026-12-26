<script setup>
import { topicLinks as links } from '../navigation.js';
defineProps({current:{type:String,required:true},legacy:Boolean});
// 根節點是連結加導覽兩個，頁面傳進來的 class 要指定給導覽。
// 只有 404 頁沒有目前位置（HUB-39）；它有 <base>，只寫 #main 會跳到首頁。
defineOptions({inheritAttrs:false});
</script>
<template><a class="skip fixed -top-20 left-4 z-100 bg-ink px-4 py-3 text-white focus:top-4" :href="current?'#main':'404.html#main'">跳至主要內容</a><nav v-if="legacy" class="site-nav" v-bind="$attrs" aria-label="全站導覽"><a v-for="[id,label,href] in links" :key="id" :href="href" :aria-current="id===current?'page':undefined">{{ label }}</a></nav><nav v-else class="lab-nav" v-bind="$attrs" aria-label="全站導覽"><a class="lab-wordmark" href="learning.html">learn.</a><div><a v-for="[id,label,href] in links" :key="id" :href="href" :aria-current="id===current?'page':undefined">{{ label }}</a></div></nav></template>
