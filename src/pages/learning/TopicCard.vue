<script setup>
import SiteLink from '../../components/SiteLink.vue';
import TopicArt from './TopicArt.vue';
// 入口卡：整張可點，但只放一個連結，鍵盤與朗讀器不會聽到重複入口。
// lg 以下卡片很寬或很長，圖和字左右並排省高度。
defineProps({ art: String, title: String, what: String, question: String, audience: String, action: String, href: String });
</script>

<template>
  <article class="topic-card group relative flex min-w-0 flex-col border border-ink bg-surface">
    <div class="grid flex-1 grid-cols-[3fr_2fr] grid-rows-[auto_auto_1fr_auto] gap-x-3 p-4 md:p-5 lg:flex lg:flex-col">
      <div class="col-start-1 row-span-2 row-start-2 self-center"><TopicArt :name="art" class="mx-auto block h-auto w-full max-w-56 lg:mb-3 lg:h-36" /></div>
      <h4 class="col-span-2 row-start-1 mb-2 text-balance break-keep text-card font-bold underline-offset-4 group-hover:underline lg:order-first lg:mb-3">{{ title }}</h4>
      <p class="what col-start-2 row-start-2 text-body text-ink-2">{{ what }}</p>
      <!-- 每個頓號段落各自成塊，換行才落在頓號後面。不用 break-keep：WebKit 在 keep-all 下不會在全形標點後換行，會撐出卡片 -->
      <p class="question col-start-2 row-start-3 mt-2 text-body font-bold lg:mb-4 lg:text-lg/relaxed"><span v-for="part in question.split(/(?<=、)/)" :key="part" class="inline-block">{{ part }}</span></p>
      <!-- 分隔線放外層：段落有 36em 行長上限，線掛在段落上會拉不滿 -->
      <div class="col-span-2 row-start-4 mt-2 border-t border-line-soft pt-3 text-body text-ink-2 lg:mt-auto">
        <p class="audience">{{ audience }}</p>
      </div>
    </div>
    <SiteLink class="topic-link flex min-h-14 items-center justify-between gap-3 bg-ink px-5 text-body font-bold text-white after:absolute after:inset-0" :href="href">{{ action }}<span class="text-2xl transition-transform group-hover:translate-x-1" aria-hidden="true">→</span></SiteLink>
  </article>
</template>
