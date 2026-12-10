<script setup>
import './page.css';
import SiteNav from '../../components/SiteNav.vue';
import PageHeader from '../../components/PageHeader.vue';
import Hero from '../../components/Hero.vue';
import SectionHeading from '../../components/SectionHeading.vue';
import Card from '../../components/Card.vue';
import Callout from '../../components/Callout.vue';
import SiteFooter from '../../components/SiteFooter.vue';

const tasks = [
  { title: '整理文件', situation: '手上有兩版文件，想找出改了哪些地方並核對原文', href: 'claude-guide.html#ch7' },
  { title: '改畫面', situation: '手機版的按鈕太擠，想指出需要調整的位置並確認修改結果', href: 'guide.html#designer' },
  { title: '開發功能', situation: '要加入一項新功能，想先選適合這個開發任務的 Codex 模型', href: 'codex-models.html#models' },
  { title: '多 AI 分工', situation: '想把文件整理、局部切版和測試初稿分開做，先判斷哪些任務適合交給 Luna', href: 'luna-ultracode-guide.html#tasks-title' },
];
const topics = [
  { category: '01 · 辦公應用', title: 'Claude App', question: '用 Claude 整理文件與核對資料', audience: '適合：行政、財務、人資', description: '從第一次對話開始，選擇行政、財務或人資的練習，照著操作畫面完成。熟悉後再選學 Cowork、Skills 與 MCP。', outcome: '能請 Claude 整理文件或核對資料，並知道哪些結果需要自己確認。', tags: ['初階入門', '引導式實作'], action: '開始 Claude 入門 →', href: 'claude-guide.html' },
  { category: '02 · 開發協作', title: 'Orca × OpenSpec', question: '把需求整理清楚，讓 AI 協助開發', audience: '適合：PM、SA、設計、工程', description: '先選一個常見問題：需求一直改、畫面有問題，或多個 AI 的工作難以管理。再到完整手冊學習規格、Worktree 與驗收。', outcome: '能說清楚要改什麼、交給誰處理，以及如何檢查成果。', tags: ['情境體驗', '完整手冊'], action: '選擇工作情境 →', href: 'index.html' },
  { category: '03 · 模型選型', title: 'Codex 模型與推理程度', question: '開發任務該用哪個模型？', audience: '適合：AI 開發使用者', description: '從切版、功能開發、除錯等工作出發，比較 Astra、Sol、Terra、Luna。再看推理等級（Effort）、Max、Ultra 與成本。', outcome: '能為手上的任務選擇模型和推理等級，並判斷是否值得提高成本。', tags: ['選型比較', '成本觀念'], action: '比較模型與推理等級 →', href: 'codex-models.html' },
  { category: '04 · 進階派工', title: 'Luna × UltraCode', question: '讓多個 AI 分工完成獨立任務', audience: '適合：多代理開發者、團隊主管', description: '想讓 AI 同時整理文件、切版或測試？先判斷哪些任務可以分開做，再了解 Luna 的能力、派工方式、驗收與暫定評級。', outcome: '能決定何時讓 Luna 分工執行、何時交給更強的模型，以及如何核對成果。', tags: ['進階參考', '派工策略'], action: '查看派工指南 →', href: 'luna-ultracode-guide.html' },
];
</script>

<template>
  <SiteNav current="hub" />
  <PageHeader title="AI Learning Hub" subtitle="AI 實務學習中心" href="learning.html" :links="[{label:'學習專題',href:'#topics'},{label:'使用說明',href:'#how'},{label:'GitHub',href:'https://github.com/sodahsu/notes'}]" />
  <main class="learning-main">
    <Hero id="hub-title" eyebrow="AI 實務學習中心" title="AI 實務學習與應用指南" subtitle="從手上的工作，選一套教材開始。" description="想用 AI 整理文件、改善畫面、開發功能，或讓多個 AI 分工？從你手上的工作選一套教材，照著範例練習。" marker="LEARNING HUB / 2026" href="#topics" cta="瀏覽學習專題" :hero-words="['Claude','Orca','Codex','Luna']">
      <template #description-end> 不確定怎麼用這些教材？先看<a class="learning-hero-link" href="#how">學習方式</a>。</template>
    </Hero>
    <div class="learning-intro" aria-label="建議學習方式"><p><strong>第一次來，這樣開始</strong></p><ol><li>選一件你想完成的工作。</li><li>跟著畫面或範例練習一次。</li><li>檢查結果，有需要再學進階功能。</li></ol></div>

    <section id="topics" class="learning-section" aria-label="學習專題">
      <SectionHeading number="01" eyebrow="LEARNING TOPICS" title="學習專題" />
      <div class="learning-content">
        <p class="section-desc">四套教材可以分開學習，不必依序讀完。先找與你工作最相關的一套。</p>
        <section class="task-entry" aria-labelledby="task-entry-title">
          <h3 id="task-entry-title">我想做什麼</h3>
          <div class="task-grid">
            <a v-for="task in tasks" :key="task.href" class="task-card" :href="task.href"><strong>{{ task.title }}</strong><span>{{ task.situation }}</span></a>
          </div>
        </section>
        <div class="learning-grid">
          <Card v-for="topic in topics" :key="topic.category" class="topic-card">
            <span class="category">{{ topic.category }}</span><h3>{{ topic.title }}</h3><p class="question">{{ topic.question }}</p><p class="audience">{{ topic.audience }}</p><p>{{ topic.description }}</p><p class="outcome"><strong>學習成果：</strong>{{ topic.outcome }}</p><div class="tags"><span v-for="tag in topic.tags" :key="tag">{{ tag }}</span></div><a class="topic-link" :href="topic.href">{{ topic.action }}</a>
          </Card>
        </div>
      </div>
    </section>

    <section id="how" class="learning-section how-section" aria-label="教材使用說明">
      <SectionHeading number="02" eyebrow="HOW TO USE" title="教材使用說明" />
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
  <SiteFooter><span>AI Learning Hub · 繁體中文實務學習</span><a href="guide.html">Orca 完整手冊</a><a href="https://github.com/sodahsu/notes">專案與維護資訊 ↗</a></SiteFooter>
</template>
