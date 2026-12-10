<script setup>
defineProps({title:String,subtitle:String,href:String,links:{type:Array,default:()=>[]}});
</script>
<template><header class="lab-page-header"><a :href="href"><strong>{{ title }}</strong><small>{{ subtitle }}</small></a><nav aria-label="本頁選單"><a v-for="link in links" :key="link.href" :href="link.href">{{ link.label }}</a></nav></header></template>
