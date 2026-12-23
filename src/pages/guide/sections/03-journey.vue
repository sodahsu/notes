<script setup>
import Callout from "../Callout.vue";
import Card from "../Card.vue";
import Chapter from "../Chapter.vue";
import Fold from "../Fold.vue";
import Jump from "../Jump.vue";
import Tile from "../Tile.vue";
import Tutorial from "../Tutorial.vue";
import tutorials from "../tutorials.json";
const tutorialDataScript = `<script type="application/json" id="tutorialData">${JSON.stringify(tutorials).replaceAll("<", "\\u003c")}</scr` + `ipt>`;
</script>
<template>
<Chapter id="journey" group="入門" title="看一個任務如何完成" subtitle="從需求、畫面到程式：三個實際工作案例">

      <div class="grid gap-4 md:gap-6 md:grid-cols-3">
        <Tile as="article" icon="doc" class="accent action relative flex flex-col gap-3">
          
          <h3 class="text-lead">把一堆需求討論，整理成可以開發的工作</h3>
          <Callout><b>成果：</b>需求與規格草稿，仍要人核准。</Callout>
          <p class="note">適合：需求反覆、SA 原型不一致、前後端對流程理解不同。</p>
          <Jump href="#role-sa" class="mt-auto justify-between bg-ink px-4 text-white no-underline after:absolute after:inset-0 after:content-['']">看 SA 範例提示詞 →</Jump>
        </Tile>

        <Tile as="article" icon="screen" class="action relative flex flex-col gap-3">
          
          <h3 class="text-lead">把「這個畫面不順」變成改得動的問題</h3>
          <Callout><b>成果：</b>改好的畫面，和看得懂的修改紀錄。</Callout>
          <p class="note">適合：AI 產生的 HTML 雛形品質不一、畫面需要快速迭代。</p>
          <Jump href="#role-ux" class="mt-auto justify-between bg-ink px-4 text-white no-underline after:absolute after:inset-0 after:content-['']">看設計師範例提示詞 →</Jump>
        </Tile>

        <Tile as="article" icon="people" class="action relative flex flex-col gap-3">
          
          <h3 class="text-lead">幾個功能一起做，仍知道誰在做、怎麼驗收</h3>
          <Callout><b>成果：</b>功能分開改好，附測試結果。</Callout>
          <p class="note">適合：多個 Agent 同時開發、任務容易互相踩檔或需要長時間執行。</p>
          <Jump href="#orchestration" class="mt-auto justify-between bg-ink px-4 text-white no-underline after:absolute after:inset-0 after:content-['']">看多 AI 協作方式 →</Jump>
        </Tile>
      </div>

<div v-html="tutorialDataScript"></div>

      <Fold id="tutorial-practice" title="照著做一次：三個案例的互動教學" bare>
        <div class="detail-body">
        <Tutorial />
        </div>
      </Fold>
      <Fold title="依熟悉程度學：四個階段">
        <div class="grid four gap-4 md:gap-6 md:grid-cols-4 my-4">
        <Card as="a" class="entry block no-underline" href="#quickstart"><strong><span class="badge">LEVEL 1</span> 先完成一件事</strong><p>一個 Agent、一個任務。先學會開始、看成果與驗收。</p></Card>
        <Card as="a" class="entry block no-underline" href="#designer"><strong><span class="badge">LEVEL 2</span> 日常工作流</strong><p>Browser、Design Mode、Worktree、Diff 與測試。</p></Card>
        <Card as="a" class="entry block no-underline" href="#orchestration"><strong><span class="badge">LEVEL 3</span> 多 Agent 協作</strong><p>Coordinator、Worker、Task、Heartbeat 與訊息處理。</p></Card>
        <Card as="a" class="entry block no-underline" href="#watchdog"><strong><span class="badge">LEVEL 4</span> 團隊治理</strong><p>Watchdog、Recovery、資安權限、規格同步與交付 Gate。</p></Card>
      </div>
        <p class="note">依工作需要從任一級進入即可。</p>
      </Fold>
      </Chapter>


</template>
