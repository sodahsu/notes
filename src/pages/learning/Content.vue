<script setup>
import SiteLink from "../../components/SiteLink.vue";
import PageHeader from '../../components/PageHeader.vue';
import Icon from '../../components/Icon.vue';
import Container from '../../components/ui/Container.vue';
import Hero from '../../components/ui/Hero.vue';
import SectionTitle from '../../components/ui/SectionTitle.vue';
import Pic from '../workflow/Pic.vue';
import TopicCard from './TopicCard.vue';
import Paths from './Paths.vue';
import Callout from '../../components/ui/Callout.vue';
import Disclosure from '../../components/ui/Disclosure.vue';

// 三套教材依讀者的工作分兩組，每張卡先寫這是什麼，再寫讀者手上的工作。
// 系統分析入門（寫規格之前）和完整示範（把三套串起來）都不算第四套教材，所以不做卡片，各放一列黑底連結。
const groups = [
  { id: 'office', title: '辦公應用', span: '', columns: '', topics: [
    { art: 'claude', title: 'Claude App', what: '聽得懂中文的 AI 助理', question: '比對文件、核對報表', audience: '適合：行政、財務、人資', action: '開始 Claude 入門', href: 'claude-guide.html' },
  ] },
  { id: 'dev', title: 'AI 開發', span: 'lg:col-span-2', columns: 'md:grid-cols-2', topics: [
    { art: 'orca', title: 'Orca × OpenSpec', what: '多個 AI 分工，你檢查', question: '需求一直改、畫面要調整', audience: '適合：PM、SA、設計、工程', action: '選擇工作情境', href: './' },
    { art: 'codex', title: 'Codex 模型與派工', what: 'OpenAI 的寫程式 AI', question: '該用哪個模型？', audience: '適合：開發者、團隊主管', action: '比較模型與派工', href: 'codex-models.html' },
  ] },
];

const rows = [
  { id: 'before', title: '寫規格之前', name: '系統分析入門', note: '先問清楚需求', href: 'system-analysis.html' },
  { id: 'example', title: '完整示範', name: '我的 AI 工作流程', note: '從一句話做到上線', href: 'workflow.html' },
];

// 查詢用索引：只連到直接回答該詞的章節，清單與 SPEC 的 hub-keyword-contract 一致（HUB-29）。
const keywords = [
  { term: '額度', href: 'claude-guide.html#ch3' },
  { term: '附件上傳失敗', href: 'claude-guide.html#ch5-s4' },
  { term: 'Skill（存起來重用的做法）', href: 'claude-guide.html#ch10' },
  { term: 'MCP（連接公司工具）', href: 'claude-guide.html#ch13' },
  { term: 'Projects（同類資料放一起）', href: 'claude-guide.html#ch6' },
  { term: 'Cowork（交辦工作）', href: 'claude-guide.html#ch8' },
  { term: '排程', href: 'claude-guide.html#ch12' },
  { term: '文件比對', href: 'claude-guide.html#ch7' },
  { term: '個資與資安', href: 'claude-guide.html#office-safety' },
  { term: 'Git（存下每個版本）', href: 'guide.html#git-worktree' },
  { term: '工作樹（獨立資料夾）', href: 'guide.html#git-worktree' },
  { term: 'Worker 沒回應', href: 'guide.html#watchdog' },
  { term: 'OpenSpec（先寫好驗收）', href: 'guide.html#openspec' },
  { term: '推理程度（想多久）', href: 'codex-models.html#effort' },
  { term: 'Ultra 和 UltraCode 差在哪', href: 'codex-models.html#luna' },
  { term: '需求分析', href: 'system-analysis.html#explore' },
];
</script>

<template>
  <PageHeader title="AI 實務學習中心" subtitle="AI Learning Hub" href="learning.html" :links="[{label:'學習專題',href:'#topics'},{label:'依關鍵字找',href:'#keywords'},{label:'使用說明',href:'#how'},{label:'GitHub',href:'https://github.com/sodahsu/notes'}]" />
  <!-- body 在 Vue 樹外，用 :has 變體從這裡設定整頁底色與字級 -->
  <main class="learning-main [body:has(&)]:bg-bg [body:has(&)]:text-body">
    <Hero id="hub-title" href="#topics" cta="瀏覽學習專題" art="learning">
      <template #title>AI 實務<wbr>學習中心</template>
      <template #subtitle><span class="inline-block">從手上的工作，選一套教材開始。</span><span class="inline-block">免費閱讀，不用註冊。</span></template>
      <SiteLink class="underline" href="claude-guide.html#guide"><span class="whitespace-nowrap">第一次用 AI？</span><span class="whitespace-nowrap">先請 Claude 幫你寫一封信 →</span></SiteLink>
    </Hero>

    <section id="topics" class="scroll-mt-6" aria-label="學習專題">
      <Container class="pt-6 pb-6 md:pt-8">
        <SectionTitle title="學習專題" />
        <div class="grid gap-6 lg:grid-cols-3">
          <section v-for="group in groups" :key="group.id" :class="['topic-group flex min-w-0 flex-col', group.span]" :aria-labelledby="'group-' + group.id">
            <h3 :id="'group-' + group.id" class="mb-3 text-body font-bold">{{ group.title }}</h3>
            <div :class="['grid flex-1 gap-6', group.columns]">
              <TopicCard v-for="topic in group.topics" :key="topic.href" v-bind="topic" />
            </div>
          </section>
          <section v-for="row in rows" :key="row.id" class="topic-group min-w-0 lg:col-span-3" :aria-labelledby="'group-' + row.id">
            <h3 :id="'group-' + row.id" class="mb-3 text-body font-bold">{{ row.title }}</h3>
            <SiteLink class="topic-link group flex min-h-14 items-center justify-between gap-3 bg-ink px-5 py-2 text-body text-white md:px-6" :href="row.href"><span class="flex min-w-0 flex-wrap items-baseline gap-x-4"><span class="font-bold">{{ row.name }}</span><span>{{ row.note }}</span></span><span class="shrink-0 text-lead transition-transform group-hover:translate-x-1" aria-hidden="true">→</span></SiteLink>
          </section>
        </div>
      </Container>
    </section>

    <section id="keywords" class="scroll-mt-6" aria-label="依關鍵字找">
      <Container class="pt-6 pb-6 md:pb-10">
        <SectionTitle title="依關鍵字找" />
        <ul class="grid md:grid-cols-2 md:gap-x-6 lg:grid-cols-4">
          <li v-for="item in keywords" :key="item.term" class="min-w-0">
            <SiteLink class="keyword-link flex h-full min-h-11 items-center py-2 underline underline-offset-4 hover:decoration-accent-ink" :href="item.href">{{ item.term }}</SiteLink>
          </li>
        </ul>
      </Container>
    </section>

    <section id="how" class="scroll-mt-6" aria-label="教材使用說明">
      <Container class="pt-8 pb-12">
        <SectionTitle title="教材使用說明" />
        <div class="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-6">
          <Callout class="lg:col-span-4"><Icon name="lock" class="m-0! shrink-0" /><p>正式資料、權限與執行結果，須由你或權責人員確認。</p></Callout>
          <Disclosure class="lg:col-span-8" title="教什麼、怎麼練習">
            <Pic>
              <template #pic><Paths /></template>
              <p>頁內互動與虛構素材僅供練習，不會直接操作 Claude、Orca 或公司系統。</p>
              <p>模型能力、額度及功能依版本與帳號而異。</p>
            </Pic>
          </Disclosure>
        </div>
      </Container>
    </section>
    <span id="hatch" hidden></span><span id="dots" hidden></span>
  </main>
</template>
