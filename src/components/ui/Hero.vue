<script setup>
import HeroArt from '../HeroArt.vue';
import SiteLink from '../SiteLink.vue';
import Container from './Container.vue';
// 預設值就是學習中心的版面。keepBackdrop：插畫本身靠深色底才看得見時（Codex 星空）不拿掉底板。
defineProps({ href: String, cta: String, art: String, titleClass: { type: String, default: 'max-w-[4.5em]' }, keepBackdrop: Boolean });
</script>

<template>
  <section class="relative">
    <Container class="pt-5 pb-4 md:pt-10 md:pb-8">
      <!-- 桌機的文字欄寬要扣掉插畫寬與內縮，插畫才不會蓋字（HUB-32） -->
      <div class="md:max-w-[calc(100%-clamp(260px,60vw-190px,540px)-88px)]">
        <h1 :class="['break-keep text-display font-bold tracking-tight', titleClass]"><slot name="title" /></h1>
        <p class="mt-2 text-balance! text-lead font-medium text-ink-2 md:mt-4"><slot name="subtitle" /></p>
        <p v-if="$slots.default" class="mt-2 text-body md:mt-3"><slot /></p>
      </div>
    </Container>
    <div data-hero-band class="flex min-h-[min(31.25vw,125px)] items-end bg-accent md:min-h-24">
      <Container>
        <SiteLink :href="href" class="inline-flex items-center gap-2.5 text-note font-semibold md:gap-4">
          <span class="lab-arrow size-11! md:size-13!" aria-hidden="true"><span>→</span></span><span>{{ cta }}</span>
        </SiteLink>
      </Container>
    </div>
    <!-- 定位沿用全站的 .lab-hero-art，這裡只放大桌機寬度；下移 1px 蓋掉小數高度露出的橘線。
         lg 以上拿掉插畫自帶的灰底板讓橘帶連續；更窄時插畫的橘色人物會落在橘帶上而看不見，所以保留 -->
    <div :class="['lab-hero-art -bottom-px! max-md:w-[min(47vw,200px)]! md:w-[clamp(260px,60vw-190px,540px)]!', { 'lg:[&_.hero-art>g>path:first-child]:hidden': !keepBackdrop }]" aria-hidden="true"><HeroArt :name="art" /></div>
  </section>
</template>
