<script setup>
import { onMounted } from 'vue';
import content from './content.html?raw';
import { mountGuide } from './interaction.js';
import './page.css';
onMounted(mountGuide);
</script>
<template><div v-html="content"></div></template>
