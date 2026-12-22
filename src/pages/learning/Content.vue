<script setup>
import SiteLink from "../../components/SiteLink.vue";
import PageHeader from '../../components/PageHeader.vue';
import Hero from '../../components/Hero.vue';
import SectionHeading from '../../components/SectionHeading.vue';
import Card from '../../components/Card.vue';
import Callout from '../../components/Callout.vue';

// 依讀者的工作分兩組；每張卡先寫讀者手上的工作，再寫這套教材教什麼。
const groups = [
  { id: 'office', title: '辦公應用', topics: [
    { category: '01 · 辦公應用', title: 'Claude App', question: '比對兩版文件、整理會議紀錄、核對報表資料', audience: '適合：行政、財務、人資', description: '從第一次對話開始，選擇行政、財務或人資的練習，照著操作畫面完成。熟悉後再選學 Cowork、Skills 與 MCP。', outcome: '能請 Claude 整理文件或核對資料，並知道哪些結果需要自己確認。', tags: ['初階入門', '引導式實作'], action: '開始 Claude 入門 →', href: 'claude-guide.html' },
  ] },
  { id: 'dev', title: 'AI 開發', topics: [
    { category: '02 · 開發流程', title: 'Orca × OpenSpec', question: '需求一直改、畫面要調整、多個 AI 同時開工難管理', audience: '適合：PM、SA、設計、工程', description: '先選一個常見問題，看整理前後的差異；再到完整手冊學習規格、Worktree、多 Agent 協作與驗收。', outcome: '能說清楚要改什麼、交給誰處理，以及如何檢查成果。', tags: ['情境體驗', '完整手冊'], action: '選擇工作情境 →', href: 'index.html' },
    { category: '03 · 模型與派工', title: 'Codex 模型與派工', question: '這個開發任務該用哪個模型？一批小任務能不能分給多個 AI？', audience: '適合：AI 開發使用者、團隊主管', description: '從切版、功能開發、除錯等工作出發，比較 Astra、Sol、Terra、Luna，再看推理程度（Effort）、Max、Ultra 與成本；有多個邊界明確的小任務時，看 Luna × UltraCode 怎麼分工與驗收。', outcome: '能為手上的任務選擇模型和推理程度，判斷何時讓 Luna 分工、何時交給更強的模型。', tags: ['選型比較', '派工策略'], action: '比較模型與派工方式 →', href: 'codex-models.html' },
  ] },
];

// 查詢用索引：只連到直接回答該詞的章節，清單與 SPEC 的 hub-keyword-contract 一致（HUB-29）。
const keywords = [
  { term: '額度', hint: '額度快用完或已用完，怎麼查看、怎麼省。', href: 'claude-guide.html#ch3' },
  { term: '附件上傳失敗', hint: '檔案傳不上去或讀不到時，先檢查什麼。', href: 'claude-guide.html#ch5-s4' },
  { term: 'Skill', hint: '把固定的工作方法存起來，下次直接套用。', href: 'claude-guide.html#ch10' },
  { term: 'MCP', hint: '讓 Claude 連接公司核准的外部工具。', href: 'claude-guide.html#ch13' },
  { term: 'Projects', hint: '把同一類工作的資料和指示放在一起。', href: 'claude-guide.html#ch6' },
  { term: 'Cowork', hint: '把多步驟的工作交給 Claude 處理。', href: 'claude-guide.html#ch8' },
  { term: '排程', hint: '讓例行工作照時間自動開始。', href: 'claude-guide.html#ch12' },
  { term: '文件比對', hint: '比對兩版文件，核對試算表與資料。', href: 'claude-guide.html#ch7' },
  { term: '個資與資安', hint: '哪些資料不能交給 AI，授權到哪裡。', href: 'claude-guide.html#office-safety' },
  { term: 'Worktree', hint: 'Worktree、Branch、Task 這些名詞是什麼意思。', href: 'guide.html#reference' },
  { term: 'Worker 沒回應', hint: 'AI 停住時先查什麼，再決定停止或重試。', href: 'guide.html#watchdog' },
  { term: 'OpenSpec', hint: '開工前把要改什麼、怎麼驗收寫清楚。', href: 'guide.html#openspec' },
  { term: '推理程度（Effort）', hint: '讓模型想多深，什麼工作選哪一級。', href: 'codex-models.html#effort' },
  { term: 'Ultra／UltraCode', hint: '多個 AI 分工，和讓模型想更深有什麼不同。', href: 'codex-models.html#luna' },
];
</script>

<template>
  
  <PageHeader title="AI 實務學習中心" subtitle="AI Learning Hub" href="learning.html" :links="[{label:'學習專題',href:'#topics'},{label:'依關鍵字找',href:'#keywords'},{label:'使用說明',href:'#how'},{label:'GitHub',href:'https://github.com/sodahsu/notes'}]" />
  <main class="learning-main">
    <Hero id="hub-title" eyebrow="AI LEARNING HUB" title="AI 實務學習中心" subtitle="從手上的工作，選一套教材開始。" description="想用 AI 整理文件、改善畫面、開發功能，或讓多個 AI 分工？從你手上的工作選一套教材，照著範例練習。" marker="LEARNING HUB / 2026" href="#topics" cta="瀏覽學習專題" :hero-words="['Claude','Orca','Codex']">
      <template #description-end> 不確定怎麼用這些教材？先看<SiteLink class="learning-hero-link" href="#how">學習方式</SiteLink>。</template>
    </Hero>

    <section id="topics" class="learning-section" aria-label="學習專題">
      <SectionHeading number="01" eyebrow="LEARNING TOPICS" title="學習專題" />
      <div class="learning-content">
        <p class="section-desc">三套教材分成辦公應用與 AI 開發兩組，可以分開學習，不必依序讀完。先找與你手上工作最相關的一套。</p>
        <section v-for="group in groups" :key="group.id" class="topic-group" :aria-labelledby="'group-' + group.id">
          <h3 :id="'group-' + group.id">{{ group.title }}</h3>
          <div class="learning-grid">
            <Card v-for="topic in group.topics" :key="topic.category" class="topic-card">
              <span class="category">{{ topic.category }}</span><h4>{{ topic.title }}</h4><p class="question">{{ topic.question }}</p><p class="audience">{{ topic.audience }}</p><p>{{ topic.description }}</p><p class="outcome"><strong>學習成果：</strong>{{ topic.outcome }}</p><div class="tags"><span v-for="tag in topic.tags" :key="tag">{{ tag }}</span></div><SiteLink class="topic-link" :href="topic.href">{{ topic.action }}</SiteLink>
            </Card>
          </div>
        </section>
      </div>
    </section>

    <div class="learning-intro" aria-label="建議學習方式"><p><strong>第一次來，這樣開始</strong></p><ol><li>選一件你想完成的工作。</li><li>跟著畫面或範例練習一次。</li><li>檢查結果，有需要再學進階功能。</li></ol></div>

    <section id="keywords" class="learning-section" aria-label="依關鍵字找">
      <SectionHeading number="02" eyebrow="FIND BY KEYWORD" title="依關鍵字找" />
      <div class="learning-content">
        <p class="section-desc">已經知道要查什麼，從這裡直接到那一段。</p>
        <ul class="keyword-list">
          <li v-for="item in keywords" :key="item.term"><SiteLink class="keyword-link" :href="item.href"><strong>{{ item.term }}</strong><span>{{ item.hint }}</span></SiteLink></li>
        </ul>
      </div>
    </section>

    <section id="how" class="learning-section how-section" aria-label="教材使用說明">
      <SectionHeading number="03" eyebrow="HOW TO USE" title="教材使用說明" />
      <div class="learning-content">
        <details class="lab-accordion" open>
          <summary>教材使用說明</summary>
          <p>練習時可將教材和 AI 工具並排開啟。跟著步驟做，再對照預期成果。頁內互動與虛構素材僅供練習，不會直接操作 Claude、Orca 或公司系統。</p>
          <Callout warning><p>正式資料、權限與執行結果須由使用者或權責人員確認。模型能力、額度及功能選項依實際版本與帳號而異。</p></Callout>
          <p>網站使用外部靜態字體資源；字體不可用時會使用系統備援字體。</p>
        </details>
      </div>
    </section>
    <span id="hatch" hidden></span><span id="dots" hidden></span>
  </main>
  
</template>
