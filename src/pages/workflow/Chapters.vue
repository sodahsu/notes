<script setup>
import Chapter from './Chapter.vue';
import AskMe from './AskMe.vue';
import Backoffice from './Backoffice.vue';
import Brief from './Brief.vue';
import FeatureWork from './FeatureWork.vue';
import Levels from './Levels.vue';
import Memory from './Memory.vue';
import Merge from './Merge.vue';
import Review from './Review.vue';
import Setup from './Setup.vue';
import SpecFlow from './SpecFlow.vue';
import SpecHow from './SpecHow.vue';
import Split from './Split.vue';
import Tests from './Tests.vue';
import Trouble from './Trouble.vue';
import Watch from './Watch.vue';
import Worktrees from './Worktrees.vue';
import Part from './Part.vue';
import { updated } from './steps.js';
// 章節列分屬不同段落，由 Content.vue 指定要哪一組
defineProps({ group: { type: String, required: true } });
</script>
<template>
  <template v-if="group === 'spec'">
    <Chapter id="spec-flow" title="OpenSpec 自己怎麼運作" summary="兩個資料夾、三個指令">
      <SpecFlow />
    </Chapter>

    <Chapter id="spec-how" title="規格怎麼寫" summary="提案、規格、設計、待辦">
      <SpecHow />
    </Chapter>
  </template>
  <template v-else-if="group === 'dispatch'">
    <Chapter id="setup" title="第一次要先裝什麼" summary="兩個程式、一行指令">
      <Setup />
    </Chapter>

    <Chapter id="split" title="怎麼拆" summary="先看會不會改到同一個檔案">
      <Split />
    </Chapter>

    <Chapter id="levels" title="派給誰、用哪一級" summary="派工分級表">
      <Levels />
    </Chapter>

    <Chapter id="brief" title="派工單怎麼寫" summary="七件事，附一張可以複製的">
      <Brief />
    </Chapter>

    <Chapter id="backoffice" title="拆一個後台給你看" summary="虛構的報名後台">
      <Backoffice />
    </Chapter>
  </template>
  <template v-else-if="group === 'worktree'">
    <Chapter id="compare" title="Worktree 和分支差在哪" summary="兩種做法的優缺點">
      <Worktrees />
    </Chapter>

    <Chapter id="feature-flow" title="一個功能怎麼走完" summary="feature-worktree-flow：開、做、合、收">
      <FeatureWork />
    </Chapter>

    <Chapter id="watch" title="怎麼知道它還在做" summary="Worker、心跳、看門狗">
      <Watch />
    </Chapter>
  </template>
  <template v-else-if="group === 'check'">
    <Chapter id="review" title="怎麼驗收、怎麼退件" summary="看證據，不看 AI 的總結">
      <Review />
    </Chapter>

    <Chapter id="tests" title="有哪些測試" summary="機器測六種，最後我看">
      <Tests />
    </Chapter>

    <Chapter id="merge" title="怎麼合併、怎麼收拾" summary="合一條，測一次">
      <Merge />
    </Chapter>
  </template>
  <template v-else-if="group === 'launch'">
    <Chapter id="ask-me" title="哪些事先問我" summary="做錯退不回來的，一定等我點頭" open>
      <AskMe />
    </Chapter>
  </template>
  <template v-else-if="group === 'more'">
    <Chapter id="trouble" title="出過的事" summary="AI 說存檔了，其實沒有">
      <Trouble />
    </Chapter>

    <Chapter id="memory" title="怎麼讓下一個 AI 接得上" summary="規則、筆記、交接檔各放什麼">
      <Memory />
    </Chapter>

    <Chapter id="sources" title="資料來源" :summary="`${updated} 更新`">
      <div class="space-y-8">
        <Part title="我的做法">
          <p>我現在用的規則檔、筆記和 Skill。</p>
        </Part>
        <Part title="真實的一次">
          <p>這個網站改版時留下的派工和 Git 紀錄。</p>
        </Part>
        <Part title="官方說明">
          <ul class="break-words">
            <li><a class="underline" href="https://orca.dev/docs/cli/orchestration" target="_blank" rel="noopener noreferrer">Orca 多代理協作（v1.4.321）</a></li>
            <li><a class="underline" href="https://orca.dev/docs/cli/skills" target="_blank" rel="noopener noreferrer">Orca 的 Skill</a></li>
            <li><a class="underline" href="https://orca.dev/docs/browser/design-mode" target="_blank" rel="noopener noreferrer">Orca 的 Design Mode（Annotate）</a></li>
            <li><a class="underline" href="https://github.com/Fission-AI/OpenSpec" target="_blank" rel="noopener noreferrer">OpenSpec（v2.4.2）</a></li>
            <li><a class="underline" href="https://git-scm.com/docs/git-worktree" target="_blank" rel="noopener noreferrer">Git worktree</a></li>
          </ul>
        </Part>
      </div>
    </Chapter>
  </template>
</template>
