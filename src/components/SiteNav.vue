<script setup>
import { topicLinks as links } from '../navigation.js';
defineProps({current:{type:String,required:true},legacy:Boolean});
</script>
<template><nav v-if="legacy" class="site-nav" aria-label="全站導覽"><a v-for="[id,label,href] in links" :key="id" :href="href" :aria-current="id===current?'page':undefined">{{ label }}</a></nav><nav v-else class="lab-nav" aria-label="全站導覽"><a class="lab-wordmark" href="learning.html">learn.</a><div><a v-for="[id,label,href] in links" :key="id" :href="href" :aria-current="id===current?'page':undefined">{{ label }}</a></div></nav></template>
