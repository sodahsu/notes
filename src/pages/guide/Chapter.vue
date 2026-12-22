<script setup>
import Container from '../../components/ui/Container.vue';
// 章首與章末返回連結每章相同（HUB-12、HUB-22）。
defineProps({ id: String, group: String, title: String, subtitle: String });
</script>

<template>
  <section :id="id" class="section mt-16 md:mt-24">
    <Container class="section-card border-t border-ink pt-6 md:pt-12 [:where(&>*+*)]:mt-6">
      <div class="section-head">
        <div><p class="chapter-group text-note font-bold text-accent-ink">{{ group }}</p><h2 class="text-title font-bold">{{ title }}</h2><p class="chapter-subtitle mt-2 text-lead text-ink-2">{{ subtitle }}</p></div>
        <slot name="lead" />
      </div>
      <slot />
      <p class="chapter-back"><a class="inline-flex min-h-11 items-center font-bold" href="#chapter-toc">回本頁目錄</a></p>
    </Container>
  </section>
</template>
