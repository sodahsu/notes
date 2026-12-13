<script setup>
import { ref } from 'vue'; const props=defineProps({text:{type:String,required:true}}); const field=ref(null); const status=ref(''); async function copy(){try { if(!navigator.clipboard?.writeText) throw Error(); await navigator.clipboard.writeText(props.text); status.value='已複製'; } catch { field.value.focus(); field.value.select(); status.value='請手動複製已選取的文字'; }}
</script>
<template><div class="lab-prompt"><textarea ref="field" readonly :value="text" aria-label="Prompt 原文"></textarea><button type="button" @click="copy">複製</button><span role="status">{{ status }}</span></div></template>
