<script setup>
defineProps({model:String,reasoning:String,collaboration:String,id:{type:String,default:'frame-title'}});
</script>
<template><div class="frame-table lab-table mt-10" role="region" tabindex="0" :aria-labelledby="id"><h3 :id="id" class="mb-3 text-lead font-bold">模型、推理、協作：三件不同的事</h3><span class="table-scroll-hint">← 左右滑動查看表格 →</span><table class="w-full text-left" aria-label="模型、推理、協作：三件不同的事"><thead><tr><th scope="col">模型</th><th scope="col">推理</th><th scope="col">協作</th></tr></thead><tbody><tr><td data-label="模型">{{ model }}</td><td data-label="推理">{{ reasoning }}</td><td data-label="協作">{{ collaboration }}</td></tr></tbody></table></div></template>
