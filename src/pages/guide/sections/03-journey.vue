<script setup>
import Callout from "../Callout.vue";
import Card from "../Card.vue";
import Chapter from "../Chapter.vue";
import Fold from "../Fold.vue";
import Jump from "../Jump.vue";
import Step from "../Step.vue";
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
          <Jump href="#role-sa" class="mt-auto justify-between bg-ink px-4 text-white no-underline after:absolute after:inset-0 after:content-['']">看 SA 範例提示詞 →</Jump>
        </Tile>

        <Tile as="article" icon="screen" class="action relative flex flex-col gap-3">
          
          <h3 class="text-lead">把「這個畫面不順」變成改得動的問題</h3>
          <Callout><b>成果：</b>改好的畫面，和看得懂的修改紀錄。</Callout>
          <Jump href="#role-ux" class="mt-auto justify-between bg-ink px-4 text-white no-underline after:absolute after:inset-0 after:content-['']">看設計師範例提示詞 →</Jump>
        </Tile>

        <Tile as="article" icon="people" class="action relative flex flex-col gap-3">
          
          <h3 class="text-lead">幾個功能一起做，仍知道誰在做、怎麼驗收</h3>
          <Callout><b>成果：</b>功能分開改好，附測試結果。</Callout>
          <Jump href="#orchestration" class="mt-auto justify-between bg-ink px-4 text-white no-underline after:absolute after:inset-0 after:content-['']">看多 AI 協作方式 →</Jump>
        </Tile>
      </div>

<div v-html="tutorialDataScript"></div>

      <Fold id="tutorial-practice" title="案例步驟、互動實作與四階路線" bare>
        <div class="grid case-steps gap-4 md:gap-6 md:grid-cols-3 my-4">
          <Card>
            <p class="eyebrow text-note font-bold text-accent-ink">PM / SA · 需求與規格</p>
            <div class="steps">
            <Step n="1">提供會議紀錄、現有流程、Repo／規格等可用來源。</Step>
            <Step n="2">Agent 唯讀整理角色、流程、狀態、例外與未知事項。</Step>
            <Step n="3">產出流程草稿、Scenario、需求差異與決策清單。</Step>
          </div>
            <p class="note">適合：需求反覆、SA 原型不一致、前後端對流程理解不同。</p>
          </Card>
          <Card>
            <p class="eyebrow text-note font-bold text-accent-ink">UX / DESIGN · 畫面與互動</p>
            <div class="steps">
            <Step n="1">在 Orca Browser 開啟正在開發的頁面。</Step>
            <Step n="2">用 Design Mode 點選元件，描述預期互動與畫面。</Step>
            <Step n="3">Agent 修改後，檢查 Diff、桌機與手機狀態。</Step>
          </div>
            <p class="note">適合：AI 產生的 HTML 雛形品質不一、畫面需要快速迭代。</p>
          </Card>
          <Card>
            <p class="eyebrow text-note font-bold text-accent-ink">ENGINEERING · 開發與協作</p>
            <div class="steps">
            <Step n="1">每個可獨立驗收的功能建立自己的 Worktree。</Step>
            <Step n="2">Coordinator 分派 Task，Worker 回報進度與阻塞。</Step>
            <Step n="3">檢查 Heartbeat、Diff、測試與 PR，再決定整合。</Step>
          </div>
            <p class="note">適合：多個 Agent 同時開發、任務容易互相踩檔或需要長時間執行。</p>
          </Card>
        </div>
        <div class="detail-body">
        <p>先看你熟悉的工作，再理解背後用了哪些 Orca 功能。每個案例都標出 Agent 能做的事，以及仍需由人決定的部分。</p>
        <Tutorial />
        <h3>依你的熟悉程度，逐步學習</h3>
        <div class="grid four gap-4 md:gap-6 md:grid-cols-4 my-4">
        <Card as="a" class="entry block no-underline" href="#quickstart"><strong><span class="badge inline-block border border-ink px-2 text-note font-semibold">LEVEL 1</span> 先完成一件事</strong><p>一個 Agent、一個任務。先學會開始、看成果與驗收。</p></Card>
        <Card as="a" class="entry block no-underline" href="#designer"><strong><span class="badge inline-block border border-ink px-2 text-note font-semibold">LEVEL 2</span> 日常工作流</strong><p>Browser、Design Mode、Worktree、Diff 與測試。</p></Card>
        <Card as="a" class="entry block no-underline" href="#orchestration"><strong><span class="badge inline-block border border-ink px-2 text-note font-semibold">LEVEL 3</span> 多 Agent 協作</strong><p>Coordinator、Worker、Task、Heartbeat 與訊息處理。</p></Card>
        <Card as="a" class="entry block no-underline" href="#watchdog"><strong><span class="badge inline-block border border-ink px-2 text-note font-semibold">LEVEL 4</span> 團隊治理</strong><p>Watchdog、Recovery、資安權限、規格同步與交付 Gate。</p></Card>
      </div>
        <p class="note">不需要從 Level 1 一路讀到 Level 4。依工作需求進入即可；只有在多任務、長時間或多人協作時，才需要進階監督能力。</p>
        </div>
      </Fold>
      </Chapter>


</template>
