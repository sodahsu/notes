<script setup>
import NextTopic from '../../components/NextTopic.vue';
import SiteLink from '../../components/SiteLink.vue';
import Container from '../../components/ui/Container.vue';
import Hero from '../../components/ui/Hero.vue';
import Disclosure from '../../components/ui/Disclosure.vue';
import SectionTitle from '../../components/ui/SectionTitle.vue';
import Steps from './Steps.vue';
import TryIt from './TryIt.vue';
import Chapters from './Chapters.vue';
import Timeline from './Timeline.vue';
import Overview from './Overview.vue';
import FirstTry from './FirstTry.vue';
import SkillPlay from './SkillPlay.vue';
import Step from './Step.vue';
import Stations from './Stations.vue';
import Checks from './Checks.vue';
import { updated } from './steps.js';
const next = [{ href: './', title: 'Orca × OpenSpec', description: '想自己試一次，先從一個工作情境開始。' }];
</script>
<template>
  <!-- body 在 Vue 樹外，用 :has 變體從這裡設定整頁底色與字級 -->
  <main class="workflow-main [&_li]:text-pretty [body:has(&)]:bg-bg [body:has(&)]:text-body">
    <Hero id="workflow-title" href="#first" cta="第一次照著做" art="workflow">
      <template #title>我的 AI <wbr>工作流程</template>
      <template #subtitle>一個人帶多個 AI，<wbr>從一句話做到上線。</template>
      橘色由我決定。<span class="whitespace-nowrap">資料更新：{{ updated }}</span>
    </Hero>

    <section id="overview" class="scroll-mt-6">
      <Container class="pt-3 pb-4 md:pt-5 md:pb-6">
        <SectionTitle title="整個流程" />
        <Overview class="mb-3" />
        <p>主調度是跟我說話的 AI；代理人（Worker）照派工單做事。<SiteLink class="inline-flex min-h-11 items-center underline" href="guide.html#reference">查名詞 →</SiteLink></p>
      </Container>
    </section>
    <section id="first" class="scroll-mt-6">
      <Container class="pb-4 md:pb-6">
        <div class="border-t-2 border-ink pt-4">
          <SectionTitle title="第一次照著做">先用一個 AI 改順報名頁（虛構）。<span class="inline-block">橘色你自己做。</span></SectionTitle>
          <FirstTry />
        </div>
      </Container>
    </section>
    <Step id="spec">
      <template #lead>
        <div class="space-y-3 lg:grid lg:grid-cols-[minmax(0,1fr)_auto] lg:items-start lg:gap-6 lg:space-y-0">
          <p>OpenSpec 管做成什麼樣，Orca 管誰去做，分開裝。<SiteLink class="-my-2 inline-flex min-h-11 items-center underline" href="system-analysis.html">先分析需求 →</SiteLink></p>
          <svg viewBox="0 0 320 196" role="img" aria-label="示意圖：左邊一大張規格，換架構、改資料格式、刪功能、改權限、跨專案要寫。右邊一張小紙條，錯字、文件、小修不用寫，三行說清楚就好。" class="h-auto w-full max-w-68 lg:w-75 lg:max-w-75" font-size="15" fill="#111" text-anchor="middle">
          <path d="M3 3h132l24 24v166H3z" fill="#f4f4f2" stroke="#111" stroke-width="2" />
          <path d="M170 3h147v124H170z" fill="#f4f4f2" stroke="#111" stroke-width="2" stroke-dasharray="8 5" />
          <g font-weight="700"><text x="78" y="30">要寫規格</text><text x="244" y="30">不用寫</text></g>
          <path d="M16 42h130M183 42h121" stroke="#111" stroke-width="2" />
          <text x="81" y="68">換架構</text><text x="81" y="94">改資料格式</text><text x="81" y="120">刪功能</text><text x="81" y="146">改權限</text><text x="81" y="172">跨專案</text>
          <text x="244" y="68">錯字</text><text x="244" y="90">文件</text><text x="244" y="112">小修</text>
          <path d="M196 142h96M196 154h96M196 166h60" stroke="#4a4a48" stroke-width="2" />
          <text x="244" y="185">三行說清楚</text>
        </svg>
        </div>
      </template>
      <Chapters group="spec" />
    </Step>
    <Step id="dispatch">
      <template #lead>
        <p>Orca 是代理人的工作台。</p>
      </template>
      <TryIt class="mb-4" />
      <Chapters group="dispatch" />
    </Step>
    <Step id="worktree">
      <template #lead>
        <p>分支是一條版本線；worktree 是電腦裡真的資料夾，一次放一條分支。</p>
        <p>Worktree 只隔開檔案，擋不住 AI 碰到電腦裡的其他資料。<SiteLink class="-my-2 inline-flex min-h-11 items-center underline" href="guide.html#safety">看安全設定 →</SiteLink></p>
      </template>
      <template #side><SkillPlay /></template>
      <Chapters group="worktree" />
    </Step>
    <Step id="check">
      <template #lead>
        <p>代理人說「完成」，只代表它停下來了。</p>
        <Checks />
      </template>
      <Chapters group="check" />
    </Step>
    <Step id="launch">
      <Stations class="mb-4" />
      <Chapters group="launch" />
    </Step>
    <section id="flow" class="scroll-mt-6">
      <Container class="pb-4 md:pb-6">
        <div class="border-t-2 border-ink pt-4">
          <SectionTitle title="真實的一次">七個 worktree，122 分鐘</SectionTitle>
          <p class="mb-3">兩批代理人換掉整個網站的版面。</p>
          <Timeline />
          <Disclosure class="mt-4" title="五步的經過"><Steps /></Disclosure>
        </div>
      </Container>
    </section>
    <section id="more" class="scroll-mt-6">
      <Container class="pb-4 md:pb-8">
        <div class="border-t-2 border-ink pt-4">
          <SectionTitle title="補充" />
          <Chapters group="more" />
        </div>
      </Container>
    </section>
  </main>
  <Container class="py-10 md:py-16"><NextTopic :links="next" /></Container>
</template>
