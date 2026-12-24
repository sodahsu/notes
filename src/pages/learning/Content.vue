<script setup>
import SiteLink from "../../components/SiteLink.vue";
import PageHeader from '../../components/PageHeader.vue';
import Icon from '../../components/Icon.vue';
import Container from '../../components/ui/Container.vue';
import Hero from '../../components/ui/Hero.vue';
import SectionTitle from '../../components/ui/SectionTitle.vue';
import Card from '../../components/ui/Card.vue';
import Callout from '../../components/ui/Callout.vue';
import Disclosure from '../../components/ui/Disclosure.vue';

// 三套教材依讀者的工作分兩組，每張卡先寫這是什麼，再寫讀者手上的工作。
// 完整示範把三套串起來、不算第四套教材，所以不做卡片，放在下面單獨一列連結。
const groups = [
  { id: 'office', title: '辦公應用', span: '', columns: '', topics: [
    { icon: 'doc', title: 'Claude App', what: '聽得懂中文的 AI 助理', question: '比對兩版文件、整理會議紀錄、核對報表資料', audience: '適合：行政、財務、人資', action: '開始 Claude 入門', href: 'claude-guide.html' },
  ] },
  { id: 'dev', title: 'AI 開發', span: 'lg:col-span-2', columns: 'md:grid-cols-2', topics: [
    { icon: 'people', title: 'Orca × OpenSpec', what: '讓多個 AI 分頭做事，再由你檢查', question: '需求一直改、畫面要調整、多個 AI 難管理', audience: '適合：PM、SA、設計、工程', action: '選擇工作情境', href: 'index.html' },
    { icon: 'code', title: 'Codex 模型與派工', what: 'OpenAI 的寫程式 AI', question: '這個開發任務該用哪個模型？', audience: '適合：開發者、團隊主管', action: '比較模型與派工方式', href: 'codex-models.html' },
  ] },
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
];
</script>

<template>
  <PageHeader title="AI 實務學習中心" subtitle="AI Learning Hub" href="learning.html" :links="[{label:'學習專題',href:'#topics'},{label:'依關鍵字找',href:'#keywords'},{label:'使用說明',href:'#how'},{label:'GitHub',href:'https://github.com/sodahsu/notes'}]" />
  <!-- body 在 Vue 樹外，用 :has 變體從這裡設定整頁底色與字級 -->
  <main class="learning-main [body:has(&)]:bg-bg [body:has(&)]:text-body [body:has(&)]:text-ink">
    <Hero id="hub-title" href="#topics" cta="瀏覽學習專題" art="learning">
      <template #title>AI 實務<wbr>學習中心</template>
      <template #subtitle>從手上的工作，選一套教材開始。</template>
      <SiteLink class="underline" href="claude-guide.html#guide"><span class="whitespace-nowrap">第一次用 AI？</span><span class="whitespace-nowrap">先請 Claude 幫你寫一封信 →</span></SiteLink>
    </Hero>

    <section id="topics" class="scroll-mt-6" aria-label="學習專題">
      <Container class="pt-6 pb-8 md:pt-8 md:pb-12">
        <SectionTitle title="學習專題" />
        <div class="grid gap-8 lg:grid-cols-3 lg:gap-6">
          <section v-for="group in groups" :key="group.id" :class="['topic-group flex min-w-0 flex-col', group.span]" :aria-labelledby="'group-' + group.id">
            <h3 :id="'group-' + group.id" class="mb-3 text-body font-bold">{{ group.title }}</h3>
            <div :class="['grid flex-1 gap-6', group.columns]">
              <Card v-for="topic in group.topics" :key="topic.href" v-bind="topic" />
            </div>
          </section>
          <section class="topic-group min-w-0 lg:col-span-3" aria-labelledby="group-example">
            <h3 id="group-example" class="mb-3 text-body font-bold">完整示範</h3>
            <SiteLink class="topic-link group flex min-h-14 items-center justify-between gap-3 bg-ink px-5 py-2 text-body text-white md:px-6" href="workflow.html"><span class="flex min-w-0 flex-wrap items-baseline gap-x-4"><span class="font-bold">我的 AI 工作流程</span><span>從一句話做到上線</span></span><span class="shrink-0 text-2xl font-bold transition-transform group-hover:translate-x-1" aria-hidden="true">→</span></SiteLink>
          </section>
        </div>
      </Container>
    </section>

    <section id="keywords" class="scroll-mt-6" aria-label="依關鍵字找">
      <Container class="pt-8 pb-16 md:pt-12 md:pb-20">
        <SectionTitle title="依關鍵字找" />
        <ul class="grid md:grid-cols-2 md:gap-x-6 lg:grid-cols-4">
          <li v-for="item in keywords" :key="item.term" class="min-w-0 border-t border-ink">
            <SiteLink class="keyword-link flex h-full min-h-11 items-center py-2 font-bold underline underline-offset-4 hover:decoration-accent-ink" :href="item.href">{{ item.term }}</SiteLink>
          </li>
        </ul>
      </Container>
    </section>

    <section id="how" class="scroll-mt-6" aria-label="教材使用說明">
      <Container class="border-t border-ink pt-10 pb-20 md:pb-28">
        <SectionTitle title="教材使用說明" />
        <div class="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-6">
          <Callout class="lg:col-span-4"><Icon name="lock" class="m-0! shrink-0" /><p>正式資料、權限與執行結果，須由你或權責人員確認。</p></Callout>
          <Disclosure class="lg:col-span-8" title="教什麼、怎麼練習">
            <p><strong>Claude App：</strong>從第一次對話開始，選擇行政、財務或人資的練習，照著操作畫面完成。熟悉後再選學交辦工作、Skills 與 MCP。</p>
            <p><strong>Orca × OpenSpec：</strong>先選一個常見問題，看整理前後的差異；再到完整手冊學習規格、Worktree、多 Agent 協作與驗收。</p>
            <p><strong>Codex 模型與派工：</strong>比較 Astra、Sol、Terra、Luna，再看推理程度（Effort）、Max、Ultra 與成本；也看 Luna × UltraCode 怎麼分工與驗收。</p>
            <p>可把教材和 AI 工具並排開啟，跟著做再對照預期成果。頁內互動與虛構素材僅供練習，不會直接操作 Claude、Orca 或公司系統。</p>
            <p>模型能力、額度及功能依版本與帳號而異。網站使用外部靜態字體，不可用時改用系統字體。</p>
          </Disclosure>
        </div>
      </Container>
    </section>
    <span id="hatch" hidden></span><span id="dots" hidden></span>
  </main>
</template>
