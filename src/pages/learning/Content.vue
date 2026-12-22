<script setup>
import SiteLink from "../../components/SiteLink.vue";
import PageHeader from '../../components/PageHeader.vue';
import Hero from '../../components/Hero.vue';
import SectionHeading from '../../components/SectionHeading.vue';
import Card from '../../components/Card.vue';
import Callout from '../../components/Callout.vue';
import Icon from '../../components/Icon.vue';

// 依讀者的工作分兩組；每張卡先寫讀者手上的工作，再寫這套教材教什麼。
const groups = [
  { id: 'office', title: '辦公應用', topics: [
    { category: '01 · 辦公應用', icon: 'doc', title: 'Claude App', question: '比對兩版文件、整理會議紀錄、核對報表資料', audience: '適合：行政、財務、人資', outcome: '讓 Claude 整理與核對資料，知道哪些要自己確認。', action: '開始 Claude 入門 →', href: 'claude-guide.html' },
  ] },
  { id: 'dev', title: 'AI 開發', topics: [
    { category: '02 · 開發流程', icon: 'people', title: 'Orca × OpenSpec', question: '需求一直改、畫面要調整、多個 AI 同時開工難管理', audience: '適合：PM、SA、設計、工程', outcome: '說清楚要改什麼、交給誰、怎麼驗收。', action: '選擇工作情境 →', href: 'index.html' },
    { category: '03 · 模型與派工', icon: 'code', title: 'Codex 模型與派工', question: '這個開發任務該用哪個模型？小任務能分給多個 AI 嗎？', audience: '適合：AI 開發使用者、團隊主管', outcome: '替手上的任務選模型和推理程度。', action: '比較模型與派工方式 →', href: 'codex-models.html' },
  ] },
];

// 查詢用索引：只連到直接回答該詞的章節，清單與 SPEC 的 hub-keyword-contract 一致（HUB-29）。
const keywords = [
  { term: '額度', hint: '怎麼查、怎麼省。', href: 'claude-guide.html#ch3' },
  { term: '附件上傳失敗', hint: '傳不上去先查什麼。', href: 'claude-guide.html#ch5-s4' },
  { term: 'Skill', hint: '把做法存起來重用。', href: 'claude-guide.html#ch10' },
  { term: 'MCP', hint: '連接公司核准的工具。', href: 'claude-guide.html#ch13' },
  { term: 'Projects', hint: '同類工作的資料放一起。', href: 'claude-guide.html#ch6' },
  { term: 'Cowork', hint: '多步驟工作交給 Claude。', href: 'claude-guide.html#ch8' },
  { term: '排程', hint: '例行工作自動開始。', href: 'claude-guide.html#ch12' },
  { term: '文件比對', hint: '比對文件與試算表。', href: 'claude-guide.html#ch7' },
  { term: '個資與資安', hint: '哪些資料不能給 AI。', href: 'claude-guide.html#office-safety' },
  { term: 'Worktree', hint: '名詞是什麼意思。', href: 'guide.html#reference' },
  { term: 'Worker 沒回應', hint: '先查清楚，再停止或重試。', href: 'guide.html#watchdog' },
  { term: 'OpenSpec', hint: '開工前寫清楚驗收。', href: 'guide.html#openspec' },
  { term: '推理程度（Effort）', hint: '什麼工作選哪一級。', href: 'codex-models.html#effort' },
  { term: 'Ultra／UltraCode', hint: '分工和想更深的差別。', href: 'codex-models.html#luna' },
];
</script>

<template>
  
  <PageHeader title="AI 實務學習中心" subtitle="AI Learning Hub" href="learning.html" :links="[{label:'學習專題',href:'#topics'},{label:'依關鍵字找',href:'#keywords'},{label:'使用說明',href:'#how'},{label:'GitHub',href:'https://github.com/sodahsu/notes'}]" />
  <main class="learning-main">
    <Hero id="hub-title" eyebrow="AI LEARNING HUB" title="AI 實務學習中心" subtitle="從手上的工作，選一套教材開始。" description="照著範例練習就好。" marker="LEARNING HUB / 2026" href="#topics" cta="瀏覽學習專題" :hero-words="['Claude','Orca','Codex']">
      <template #description-end>不確定怎麼用，先看<SiteLink class="learning-hero-link" href="#how">學習方式</SiteLink>。</template>
    </Hero>

    <section id="topics" class="learning-section" aria-label="學習專題">
      <SectionHeading number="01" eyebrow="LEARNING TOPICS" title="學習專題" />
      <div class="learning-content">
        <p class="section-desc">挑最相關的一套，不必依序讀完。</p>
        <section v-for="group in groups" :key="group.id" class="topic-group" :aria-labelledby="'group-' + group.id">
          <h3 :id="'group-' + group.id">{{ group.title }}</h3>
          <div class="learning-grid">
            <Card v-for="topic in group.topics" :key="topic.category" class="topic-card">
              <Icon :name="topic.icon" /><span class="category">{{ topic.category }}</span><h4>{{ topic.title }}</h4><p class="question">{{ topic.question }}</p><p class="audience">{{ topic.audience }}</p><p class="outcome"><strong>學習成果：</strong>{{ topic.outcome }}</p><SiteLink class="topic-link" :href="topic.href">{{ topic.action }}</SiteLink>
            </Card>
          </div>
        </section>
      </div>
    </section>

    <div class="learning-intro" aria-label="建議學習方式"><p><strong>第一次來，這樣開始</strong></p><ol><li>選一件你想完成的工作。</li><li>跟著畫面或範例練習一次。</li><li>檢查結果，有需要再學進階功能。</li></ol></div>

    <section id="keywords" class="learning-section" aria-label="依關鍵字找">
      <SectionHeading number="02" eyebrow="FIND BY KEYWORD" title="依關鍵字找" />
      <div class="learning-content">
        <p class="section-desc">知道要查什麼，從這裡直接跳。</p>
        <ul class="keyword-list">
          <li v-for="item in keywords" :key="item.term"><SiteLink class="keyword-link" :href="item.href"><strong>{{ item.term }}</strong><span>{{ item.hint }}</span></SiteLink></li>
        </ul>
      </div>
    </section>

    <section id="how" class="learning-section how-section" aria-label="教材使用說明">
      <SectionHeading number="03" eyebrow="HOW TO USE" title="教材使用說明" />
      <div class="learning-content">
        <Callout warning><Icon name="lock" /><p>正式資料、權限與執行結果，須由你或權責人員確認。</p></Callout>
        <details class="lab-accordion">
          <summary>三套教材教什麼、怎麼練習</summary>
          <p><strong>Claude App：</strong>從第一次對話開始，選擇行政、財務或人資的練習，照著操作畫面完成。熟悉後再選學 Cowork、Skills 與 MCP。</p>
          <p><strong>Orca × OpenSpec：</strong>先選一個常見問題，看整理前後的差異；再到完整手冊學習規格、Worktree、多 Agent 協作與驗收。</p>
          <p><strong>Codex 模型與派工：</strong>比較 Astra、Sol、Terra、Luna，再看推理程度（Effort）、Max、Ultra 與成本；也看 Luna × UltraCode 怎麼分工與驗收。</p>
          <p>可把教材和 AI 工具並排開啟，跟著做再對照預期成果。頁內互動與虛構素材僅供練習，不會直接操作 Claude、Orca 或公司系統。</p>
          <p>模型能力、額度及功能依版本與帳號而異。網站使用外部靜態字體，不可用時改用系統字體。</p>
        </details>
      </div>
    </section>
    <span id="hatch" hidden></span><span id="dots" hidden></span>
  </main>
  
</template>
