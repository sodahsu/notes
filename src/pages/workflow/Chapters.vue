<script setup>
import SiteLink from '../../components/SiteLink.vue';
import Disclosure from '../../components/ui/Disclosure.vue';
import Facts from './Facts.vue';
import Backoffice from './Backoffice.vue';
import FlowExample from './FlowExample.vue';
import Levels from './Levels.vue';
import SpecFlow from './SpecFlow.vue';
import Tests from './Tests.vue';
import Watch from './Watch.vue';
import FeatureFlow from './FeatureFlow.vue';
import Together from './Together.vue';
import Part from './Part.vue';
import Prompt from './Prompt.vue';
import { updated } from './steps.js';
// 章節列分屬不同段落，由 Content.vue 指定要哪一組
defineProps({ group: { type: String, required: true } });
const briefPrompt = `你負責：＿＿。原因：＿＿
同時還有＿＿在改別的檔案。看到不是你改的變更，不要還原、不要清理。
只能改：＿＿。其他檔案只能讀。
已經定案：＿＿。行不通就停下來問，不要自己改。
完成條件：＿＿都通過。
不要合併、不要上線、不要刪檔案。
做完回報：改了哪些檔案、跑了什麼檢查和結果、沒做或不確定的事。`;
const checkPrompt = '列出你改了哪些檔案、跑了哪些檢查和結果、哪些沒檢查。沒跑的寫「沒跑」，不要寫完成。';
const trouble = [
  { term: '說存檔了，其實沒有', text: '交接檔寫「已存檔」，實際上一筆都沒有。', note: '後來：接手的人先自己查一遍，再往下做。' },
  { term: '互相還原', text: '兩個代理人共用一個資料夾。一個把另一個剛寫好的三行當成雜訊，還原掉了。', note: '後來：一人一個 worktree，派工單寫明「不是你改的不要動」。' },
  { term: '派了，沒送出', text: '派工單貼進去了，卻沒有送出，兩個代理人一直空等。', note: '後來：看到它真的開工，才算派出去。' },
  { term: '停工沒人知道', text: '代理人做到一半停住，也沒有通知，過了一陣子才發現。', note: '後來：旁邊放一隻看門狗，太久沒動靜就提醒主調度。' },
  { term: '同樣的工作做兩份', text: '主調度看到錯誤訊息，就說「一個都沒啟動」，又派了一次。其實三個都在跑。', note: '後來：重派之前，先查誰還在跑。' },
];
const memory = [
  { term: '規則檔', text: '共同規則只寫一份，每家 AI 開工都讀它。越短越好。' },
  { term: '筆記', text: '決定、原因、踩過的坑，放在 Obsidian。開工只讀目錄，用到哪篇再打開。' },
  { term: '交接檔', text: '換 AI 或換電腦時寫：做到哪、下一步、還沒確定的事。' },
  { term: '固定做法', text: '會重複的步驟寫成 Skill：一份寫給 AI 看的做法。例如 feature-worktree-flow。' },
];
</script>
<template>
  <!-- 章節 id 放在 details 本身：client.js 只會打開目標自己或外層的 details -->
  <template v-if="group === 'spec'">
    <Disclosure id="spec-flow" class="chapter-row">
      <template #summary><h3>OpenSpec 自己怎麼運作</h3><span>兩個資料夾、三個指令</span></template>
      <SpecFlow />
    </Disclosure>

    <Disclosure id="spec-how" class="chapter-row">
      <template #summary><h3>規格怎麼寫</h3><span>提案、規格、設計、待辦</span></template>
      <div class="space-y-8">
        <Part title="一份規格有四塊">
          <ul>
            <li>提案：為什麼改、改什麼、代價是什麼。</li>
            <li>規格：在什麼情況下，應該看到什麼。</li>
            <li>設計：打算怎麼做、為什麼選這個做法。沒有要選的就不寫。</li>
            <li>待辦：做完一項勾一項，沒測的寫「沒測」。</li>
          </ul>
        </Part>
        <Part title="真實的例子">
          <p>下面「真實的一次」裡，拿掉舊建置工具的規格是開工後才補寫的。代價也寫在裡面：第一次打開某一頁，會比原本慢一點。</p>
        </Part>
      </div>
      <SiteLink class="inline-flex min-h-11 items-center underline md:ml-[calc(18rem+16px)] lg:ml-[calc(22rem+16px)]" href="guide.html#openspec">OpenSpec 怎麼搭配 Orca →</SiteLink>
    </Disclosure>
  </template>
  <template v-else-if="group === 'dispatch'">
    <Disclosure id="setup" class="chapter-row">
      <template #summary><h3>第一次要先裝什麼</h3><span>兩個程式、一行指令</span></template>
      <div class="md:ml-[calc(18rem+16px)] lg:ml-[calc(22rem+16px)]">
        <ol>
          <li>先裝好 Orca 和 Claude Code。Orca 免費；Claude Code 要付費方案或 API 帳號。<SiteLink class="inline-flex min-h-11 items-center underline" href="guide.html#quickstart">第一次用 Orca →</SiteLink></li>
          <li>在 Orca 裡開一個終端機，執行 <code>orca skills install --skill orchestration</code>。</li>
          <li>在 Orca 裡開 Claude Code，貼上面那段話。</li>
        </ol>
        <p>官方文件說要先打開 Orchestration 開關，但它目前停用。畫面上找不到就跳過。</p>
      </div>
    </Disclosure>

    <Disclosure id="split" class="chapter-row">
      <template #summary><h3>怎麼拆</h3><span>先看會不會改到同一個檔案</span></template>
      <div class="space-y-8">
        <div class="space-y-6">
          <h4 class="font-bold">能不能同時做</h4>
          <Together />
          <!-- 清單不能帶 class，main.css 才會給項目符號 -->
          <div class="md:ml-[calc(18rem+16px)] lg:ml-[calc(22rem+16px)]">
            <ul>
              <li>只讀不改的，全部同時跑。</li>
              <li>會動到別人檔案的收尾，排最後，一個人做。</li>
              <li>名稱和格式先定好，再讓大家開始。</li>
            </ul>
          </div>
        </div>
        <Part title="用哪種代理人">
          <ul>
            <li>查資料、讀程式：主調度自己開的小幫手，叫子代理。查完帶結論回來。</li>
            <li>要改檔案：開在 Orca 的代理人，叫 Worker。有自己的 worktree，做到一半能發問，做完會回報。</li>
          </ul>
        </Part>
        <Part title="什麼時候不派">
          <ul>
            <li>一行指令、查一件事，直接做。</li>
            <li>方向還沒定，先跟我談清楚。</li>
          </ul>
        </Part>
      </div>
      <div class="flex flex-wrap gap-x-6 md:ml-[calc(18rem+16px)] lg:ml-[calc(22rem+16px)]">
        <SiteLink class="inline-flex min-h-11 items-center underline" href="guide.html#git-worktree">第一次開 worktree →</SiteLink>
        <SiteLink class="inline-flex min-h-11 items-center underline" href="guide.html#orchestration">多個 AI 協作教學 →</SiteLink>
      </div>
    </Disclosure>

    <Disclosure id="levels" class="chapter-row">
      <template #summary><h3>派給誰、用哪一級</h3><span>派工分級表</span></template>
      <Levels />
    </Disclosure>

    <Disclosure id="brief" class="chapter-row">
      <template #summary><h3>派工單怎麼寫</h3><span>七件事，附一張可以複製的</span></template>
      <p>代理人看不到我和主調度的對話。派工單沒寫的，它不會知道。</p>
      <div class="space-y-8">
        <Part title="要寫的七件事">
          <ol>
            <li>負責什麼，為什麼要做。</li>
            <li>同時還有誰、在改什麼。</li>
            <li>只能改哪些檔案。</li>
            <li>哪些已經定案，不能改。</li>
            <li>怎樣算完成，要跑哪些檢查。</li>
            <li>什麼情況停下來問。</li>
            <li>回報要寫什麼。</li>
          </ol>
        </Part>
        <Part title="好幾個人做同一類工作">
          <p>共同規則只寫一份，放進每一張。下面「真實的一次」用了七張派工單，各兩三千字，其中約一千字是同一段規則。退件單只寫要補的三點，不到九百字。</p>
        </Part>
        <Part title="複製這張，填上空格">
          <Prompt :text="briefPrompt" class="not-supports-[field-sizing:content]:[&_textarea]:min-h-112 md:not-supports-[field-sizing:content]:[&_textarea]:min-h-88 lg:not-supports-[field-sizing:content]:[&_textarea]:min-h-64" />
        </Part>
      </div>
    </Disclosure>

    <Disclosure id="backoffice" class="chapter-row">
      <template #summary><h3>拆一個後台給你看</h3><span>虛構的報名後台</span></template>
      <Backoffice />
    </Disclosure>
  </template>
  <template v-else-if="group === 'worktree'">
    <Disclosure id="feature-flow" class="chapter-row">
      <template #summary><h3>一個功能怎麼走完</h3><span>feature-worktree-flow：開、做、合、收</span></template>
      <p>Skill 是寫給 AI 看的做法。這一套叫 feature-worktree-flow，代理人開 worktree 之前先讀它。</p>
      <p>這套是我自己寫的，沒有公開。想照做，打開範例就有每一步的指令。</p>
      <FlowExample />
      <FeatureFlow />
      <div class="space-y-8">
        <Part title="整合分支是什麼">
          <p>最新、隨時能預覽的那一版，只放做完、測過的。別的功能合進來以後，還在做的 worktree 先更新，再往下做。</p>
        </Part>
        <Part title="一個 worktree 放多少">
          <ul>
            <li>一個完整功能：畫面、假資料、操作放在一起。</li>
            <li>換代理人接手，繼續用同一個，不另開。</li>
            <li>要拆成兩個，四項都要成立：能分開驗收、能分開存檔、不常改同一批檔案、不用等對方的半成品。</li>
          </ul>
        </Part>
        <Part title="想一起看兩個功能">
          <p>各自做到能驗收、存檔，再合進整合分支看。Worktree 不會自己疊在一起。</p>
        </Part>
      </div>
      <SiteLink class="inline-flex min-h-11 items-center underline md:ml-[calc(18rem+16px)] lg:ml-[calc(22rem+16px)]" href="#merge">怎麼合併、怎麼收拾 →</SiteLink>
    </Disclosure>

    <Disclosure id="watch" class="chapter-row">
      <template #summary><h3>怎麼知道它還在做</h3><span>Worker、心跳、看門狗</span></template>
      <Watch />
    </Disclosure>
  </template>
  <template v-else-if="group === 'check'">
    <Disclosure id="review" class="chapter-row">
      <template #summary><h3>怎麼驗收、怎麼退件</h3><span>看證據，不看 AI 的總結</span></template>
      <div class="space-y-8">
        <Part title="主調度要做的">
          <ul>
            <li>看實際改動，有沒有動到範圍外的檔案。</li>
            <li>在最後那一版重跑測試；跑完又改，就再跑一次。</li>
            <li>抽幾條，回原始資料核對。</li>
            <li>畫面留到最後一次看完：桌機、手機、收合區全部打開。</li>
          </ul>
        </Part>
        <Part title="真的退過的">
          <ul>
            <li>回報「全部都對」。抽查才發現漏看兩處，還有一題根本查不到來源。</li>
            <li>測試全過，但一直沒跟真的系統比過。一比，就有地方不一樣。</li>
            <li>好幾個代理人一起找問題，報了一長串。逐條核對，有些根本不成立。</li>
          </ul>
        </Part>
        <Part title="貼給做事的 AI">
          <Prompt :text="checkPrompt" class="not-supports-[field-sizing:content]:[&_textarea]:min-h-40 md:not-supports-[field-sizing:content]:[&_textarea]:min-h-24" />
        </Part>
      </div>
    </Disclosure>

    <Disclosure id="tests" class="chapter-row">
      <template #summary><h3>有哪些測試</h3><span>機器測六種，最後我看</span></template>
      <Tests />
    </Disclosure>

    <Disclosure id="merge" class="chapter-row">
      <template #summary><h3>怎麼合併、怎麼收拾</h3><span>合一條，測一次</span></template>
      <div class="space-y-8">
        <Part title="合併的順序">
          <ol>
            <li>先合進整合分支，不直接合進開發版（dev）。</li>
            <li>別人要用到的先合。合一條，測一次。</li>
            <li>改到同一個檔案，兩邊的修改都看過再解；判斷不了就問我。</li>
            <li>整套測試過了，才送出合併申請（PR），進開發版。</li>
          </ol>
        </Part>
        <Part title="收掉 worktree 之前">
          <ul>
            <li>修改都存檔了，也合併了。</li>
            <li>沒有別的代理人還在裡面做事。</li>
            <li>看一下沒放進 Git 的檔案，例如影片素材，它們會跟著資料夾一起刪掉。</li>
          </ul>
        </Part>
      </div>
      <SiteLink class="inline-flex min-h-11 items-center underline md:ml-[calc(18rem+16px)] lg:ml-[calc(22rem+16px)]" href="#launch">從分支到正式站，要過四站 →</SiteLink>
    </Disclosure>
  </template>
  <template v-else-if="group === 'launch'">
    <Disclosure id="ask-me" class="chapter-row">
      <template #summary><h3>哪些事先問我</h3><span>做錯退不回來的，一定等我點頭</span></template>
      <div class="grid gap-y-8 md:grid-cols-[18rem_minmax(0,1fr)] md:gap-x-4 lg:grid-cols-[22rem_minmax(0,1fr)]">
        <div class="[&>ul]:mt-2">
          <h4 class="font-bold">AI 自己決定</h4>
          <ul>
            <li>派工：先給我分工表，一分鐘沒回就照表派</li>
            <li>改得回來的做法</li>
            <li>測試沒過就修</li>
            <li>檢查全過，合併到開發版再告訴我</li>
            <li>清掉自己用完的 worktree</li>
          </ul>
        </div>
        <div class="[&>ul]:mt-2">
          <h4 class="font-bold">一定先問我</h4>
          <ul>
            <li>放上正式站</li>
            <li>刪資料</li>
            <li>花錢</li>
            <li>對外送出</li>
            <li>放寬權限</li>
            <li>用最貴的模型</li>
            <li>改變範圍或方向</li>
          </ul>
          <p>這些事沒有「一分鐘」。我沒回覆，就是還沒同意。</p>
        </div>
      </div>
    </Disclosure>
  </template>
  <template v-else-if="group === 'more'">
    <Disclosure id="trouble" class="chapter-row">
      <template #summary><h3>出過的事</h3><span>AI 說存檔了，其實沒有</span></template>
      <Facts :items="trouble" />
    </Disclosure>

    <Disclosure id="memory" class="chapter-row">
      <template #summary><h3>怎麼讓下一個 AI 接得上</h3><span>規則、筆記、交接檔各放什麼</span></template>
      <p>決定寫進檔案，不留在對話裡。</p>
      <div class="space-y-8">
        <div>
          <Facts :items="memory" />
          <SiteLink class="inline-flex min-h-11 items-center underline md:ml-[calc(18rem+16px)] lg:ml-[calc(22rem+16px)]" href="claude-guide.html#ch10">Skill 怎麼寫 →</SiteLink>
        </div>
        <Part title="怎麼不寫亂">
          <ul>
            <li>AI 只能直接寫幾個指定的資料夾，其他地方要另開一份給我看過。</li>
            <li>筆記寫上複查日期，過期的先查過再用。</li>
            <li>密碼和個資不寫進去。</li>
          </ul>
        </Part>
      </div>
    </Disclosure>

    <Disclosure id="sources" class="chapter-row">
      <template #summary><h3>資料來源</h3><span>{{ updated }} 更新</span></template>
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
            <li><a class="underline" href="https://github.com/Fission-AI/OpenSpec" target="_blank" rel="noopener noreferrer">OpenSpec（v2.4.2）</a></li>
            <li><a class="underline" href="https://git-scm.com/docs/git-worktree" target="_blank" rel="noopener noreferrer">Git worktree</a></li>
          </ul>
        </Part>
      </div>
    </Disclosure>
  </template>
</template>
