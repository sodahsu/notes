<script setup>
import SiteLink from '../../components/SiteLink.vue';
import Callout from '../../components/ui/Callout.vue';
import PicRow from './PicRow.vue';
import DispatchPic from './DispatchPic.vue';
</script>
<template>
<PicRow>
<template #pic><DispatchPic /></template>
<p>Orca 能讓多個 AI 分頭做事。</p>
<p>負責分派工作的 AI 用 GPT-6.2 Sol · Medium；其他工作照<SiteLink class="underline" href="#models">「手上的工作該用哪個模型？」那張表</SiteLink>選。</p>
<Callout><p>同時用多個 AI 時：先只讓它們讀、不讓它們改；要改時，講清楚能改哪些檔案，同一份檔案不要給兩個 AI 改。高風險的變更仍要由人檢查。</p></Callout>
<div class="flex flex-wrap gap-x-6"><SiteLink class="inline-flex min-h-11 items-center underline" href="guide.html#orchestration">Orca 完整協作教學 →</SiteLink></div>
</PicRow>
</template>
