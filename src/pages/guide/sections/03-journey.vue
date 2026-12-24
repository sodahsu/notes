<script setup>
import Callout from "../Callout.vue";
import Card from "../Card.vue";
import Chapter from "../Chapter.vue";
import Fold from "../Fold.vue";
import Jump from "../Jump.vue";
import Tile from "../Tile.vue";
import Tutorial from "../Tutorial.vue";
import Journey from "../art/Journey.vue";
import tutorials from "../tutorials.json";
const tutorialDataScript = `<script type="application/json" id="tutorialData">${JSON.stringify(tutorials).replaceAll("<", "\\u003c")}</scr` + `ipt>`;
</script>
<template>
<Chapter id="journey" title="看一個任務如何完成" description="需求、畫面、多個 AI：三個案例照著點一次">

      <div class="grid gap-4 md:gap-6 md:grid-cols-3">
        <Tile as="article" class="accent action relative flex flex-col gap-2 p-4! md:gap-3 md:p-5!">
          <Journey name="spec" class="max-w-28 self-center md:max-w-full" />
          <h3 class="text-lead">把一堆需求討論，整理成可以開發的工作</h3>
          <Callout><b>成果：</b>需求和規格的草稿，還要人核准。</Callout>
          <p class="note">適合：需求一直改、原型和需求對不上、前後端想的不一樣。</p>
          <Jump href="#role-sa" class="mt-auto justify-between bg-ink px-4 text-white no-underline after:absolute after:inset-0 after:content-['']">看 SA 範例提示詞 →</Jump>
        </Tile>

        <Tile as="article" class="action relative flex flex-col gap-2 p-4! md:gap-3 md:p-5!">
          <Journey name="screen" class="max-w-28 self-center md:max-w-full" />
          <h3 class="text-lead">把「這個畫面不順」變成改得動的問題</h3>
          <Callout><b>成果：</b>改好的畫面，和看得懂的修改紀錄。</Callout>
          <p class="note">適合：AI 做的網頁雛形好壞不一、畫面常改。</p>
          <Jump href="#role-ux" class="mt-auto justify-between bg-ink px-4 text-white no-underline after:absolute after:inset-0 after:content-['']">看設計師範例提示詞 →</Jump>
        </Tile>

        <Tile as="article" class="action relative flex flex-col gap-2 p-4! md:gap-3 md:p-5!">
          <Journey name="team" class="max-w-28 self-center md:max-w-full" />
          <h3 class="text-lead">幾個功能一起做，仍知道誰在做、怎麼驗收</h3>
          <Callout><b>成果：</b>功能分開改好，附測試結果。</Callout>
          <p class="note">適合：幾個 AI 同時做、怕改到同一批檔案，或要跑很久。</p>
          <Jump href="#orchestration" class="mt-auto justify-between bg-ink px-4 text-white no-underline after:absolute after:inset-0 after:content-['']">看多 AI 協作方式 →</Jump>
        </Tile>
      </div>

<div v-html="tutorialDataScript"></div>

      <Fold id="tutorial-practice" title="照著做一次：三個案例的互動教學" bare>
        <div class="detail-body max-w-none!">
        <Tutorial />
        </div>
      </Fold>
      <Fold title="依熟悉程度學：四個階段" bare>
        <div class="detail-body max-w-none!">
        <div class="grid four my-4 grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
        <Card as="a" class="entry block no-underline" href="#quickstart"><strong><span class="badge">LEVEL 1</span> 先完成一件事</strong><p>用一個 AI 做一件事。學怎麼開始、看結果、驗收。</p></Card>
        <Card as="a" class="entry block no-underline" href="#designer"><strong><span class="badge">LEVEL 2</span> 日常工作流</strong><p>每天用的瀏覽器、Design Mode、工作樹、修改對照和測試。</p></Card>
        <Card as="a" class="entry block no-underline" href="#orchestration"><strong><span class="badge">LEVEL 3</span> 多 Agent 協作</strong><p>一個 AI 分派，其他 AI 做。學怎麼派工、收訊息。</p></Card>
        <Card as="a" class="entry block no-underline" href="#watchdog"><strong><span class="badge">LEVEL 4</span> 團隊治理</strong><p>出事怎麼查、怎麼救。還有權限、規格和交付關卡。</p></Card>
      </div>
        </div>
      </Fold>
      </Chapter>


</template>
