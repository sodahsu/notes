<script setup>
import { ref } from 'vue'; const props=defineProps({title:String,initialOpen:Boolean}); const open=ref(props.initialOpen);
</script>
<template><section class="lab-accordion"><button type="button" :aria-expanded="open" @click="open=!open">{{ title }}<span aria-hidden="true">{{ open ? '−' : '+' }}</span></button><div v-show="open"><slot /></div></section></template>
