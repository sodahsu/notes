<script setup>
import Icon from '../Icon.vue';
import SiteLink from '../SiteLink.vue';
// 入口卡：整張可點，但只放一個連結，鍵盤與朗讀器不會聽到重複入口。
defineProps({ icon: String, title: String, what: String, question: String, audience: String, action: String, href: String });
</script>

<template>
  <article class="topic-card group relative flex min-w-0 flex-col border border-ink bg-surface">
    <div class="flex flex-1 flex-col p-5 md:p-6">
      <Icon :name="icon" class="absolute top-5 right-5 m-0! size-12! md:top-6 md:right-6 lg:size-14!" />
      <h4 class="min-h-14 text-balance break-keep pr-16 text-card font-bold underline-offset-4 group-hover:underline">{{ title }}</h4>
      <p class="what text-body text-ink-2">{{ what }}</p>
      <!-- 每個頓號段落各自成塊，換行才落在頓號後面。不用 break-keep：WebKit 在 keep-all 下不會在全形標點後換行，會撐出卡片 -->
      <p class="question mt-2 mb-6 text-lg/relaxed font-bold"><span v-for="part in question.split(/(?<=、)/)" :key="part" class="inline-block">{{ part }}</span></p>
      <!-- 分隔線放外層：段落有 36em 行長上限，線掛在段落上會拉不滿 -->
      <div class="mt-auto border-t border-line-soft pt-4 text-body text-ink-2">
        <p class="audience">{{ audience }}</p>
      </div>
    </div>
    <SiteLink class="topic-link flex min-h-14 items-center justify-between gap-3 bg-ink px-5 text-body font-bold text-white after:absolute after:inset-0 md:px-6" :href="href">{{ action }}<span class="text-2xl transition-transform group-hover:translate-x-1" aria-hidden="true">→</span></SiteLink>
  </article>
</template>
