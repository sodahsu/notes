<script setup>
defineProps({current:{type:String,required:true}}); const links=[['hub','學習中心','learning.html'],['claude','Claude','claude-guide.html'],['orca','Orca','index.html'],['codex','Codex','codex-models.html'],['luna','Luna','luna-ultracode-guide.html']];
</script>
<template><nav class="lab-nav" aria-label="全站導覽"><a class="lab-wordmark" href="learning.html">learn.</a><div><a v-for="[id,label,href] in links" :key="id" :href="href" :aria-current="id===current?'page':undefined">{{ label }}</a></div></nav></template>
