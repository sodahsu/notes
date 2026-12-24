<script setup>
import NextTopic from '../../components/NextTopic.vue';
import SiteLink from '../../components/SiteLink.vue';
import Container from '../../components/ui/Container.vue';
import Hero from '../../components/ui/Hero.vue';
import SectionTitle from '../../components/ui/SectionTitle.vue';
import Steps from './Steps.vue';
import TryIt from './TryIt.vue';
import Chapters from './Chapters.vue';
import Timeline from './Timeline.vue';
import Overview from './Overview.vue';
import Worktrees from './Worktrees.vue';
import Step from './Step.vue';
import Stations from './Stations.vue';
import { updated } from './steps.js';
const next = [{ href: 'index.html', title: 'Orca × OpenSpec', description: '想自己試一次，先從一個工作情境開始。' }];
</script>
<template>
  <!-- body 在 Vue 樹外，用 :has 變體從這裡設定整頁底色與字級 -->
  <main class="workflow-main [&_li]:text-pretty [body:has(&)]:bg-bg [body:has(&)]:text-body [body:has(&)]:text-ink">
    <Hero id="workflow-title" href="#flow" cta="看真實的一次" art="workflow">
      <template #title>我的 AI <wbr>工作流程</template>
      <template #subtitle>一個人帶多個 AI，<wbr>從一句話做到上線。</template>
      橘色由我決定。<span class="whitespace-nowrap">資料更新：{{ updated }}</span>
    </Hero>

    <section id="overview" class="scroll-mt-6">
      <Container class="pt-6 pb-10 md:pt-8 md:pb-12">
        <SectionTitle title="整個流程" />
        <Overview class="mb-6" />
        <p>主調度是跟我說話的那個 AI；代理人（Worker）照派工單做事。<SiteLink class="inline-flex min-h-11 items-center underline" href="guide.html#reference">查名詞 →</SiteLink></p>
      </Container>
    </section>
    <Step id="spec">
      <template #lead>
        <p>OpenSpec 管「要做成什麼樣」，Orca 管「誰去做」，要分開裝。</p>
        <ul>
          <li>要寫：換架構、改資料格式、刪功能、改權限、跨專案。</li>
          <li>不用寫：錯字、文件、小修，三行說清楚就好。</li>
        </ul>
      </template>
      <Chapters group="spec" />
    </Step>
    <Step id="dispatch">
      <template #lead>
        <p>Orca 是放代理人的工作台。我貼這段話開工：</p>
      </template>
      <TryIt class="mb-8" />
      <Chapters group="dispatch" />
    </Step>
    <Step id="worktree">
      <template #lead>
        <p>同時改，也不會蓋掉對方。</p>
      </template>
      <h3 class="mb-2 text-lead font-bold">Worktree 和分支差在哪</h3>
      <p>分支是一條版本線；worktree 是電腦裡真的資料夾，一次放一條分支的檔案。</p>
      <Worktrees />
      <p>合併的是分支，資料夾用完就刪。</p>
      <p>Worktree 只隔開檔案，擋不住 AI 碰到電腦裡的其他資料。</p>
      <SiteLink class="inline-flex min-h-11 items-center underline" href="guide.html#safety">看安全設定 →</SiteLink>
      <div class="mt-6"><Chapters group="worktree" /></div>
    </Step>
    <Step id="check">
      <template #lead>
        <p>代理人說「完成」，只代表它停下來了。</p>
      </template>
      <Chapters group="check" />
    </Step>
    <Step id="launch">
      <Stations class="mb-8" />
      <Chapters group="launch" />
    </Step>
    <section id="flow" class="scroll-mt-6">
      <Container class="pb-10 md:pb-12">
        <div class="border-t-2 border-ink pt-6">
          <SectionTitle title="真實的一次">七個 worktree，122 分鐘</SectionTitle>
          <p class="mb-6">兩批代理人把整個網站換成現在的版面。</p>
          <Timeline />
          <Steps />
        </div>
      </Container>
    </section>
    <section id="more" class="scroll-mt-6">
      <Container class="pb-10 md:pb-16">
        <div class="border-t-2 border-ink pt-6">
          <SectionTitle title="補充" />
          <Chapters group="more" />
        </div>
      </Container>
    </section>
  </main>
  <Container class="py-10 md:py-16"><NextTopic :links="next" /></Container>
</template>
