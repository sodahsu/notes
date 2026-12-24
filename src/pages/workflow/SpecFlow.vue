<script setup>
import SiteLink from '../../components/SiteLink.vue';
import Part from './Part.vue';
import Card from './Card.vue';
import Person from './Person.vue';
import Robot from './Robot.vue';
// 圖寬 280：四欄時每欄約這麼寬，字不會被縮小。到 xl 才排四欄也是同一個原因
const papers = [{ x: 100, y: 40, text: '提案' }, { x: 188, y: 40, text: '規格' }, { x: 100, y: 94, text: '設計' }, { x: 188, y: 94, text: '待辦' }];
</script>
<template>
  <div class="space-y-4">
    <p>我打指令，AI 照規則寫檔案。它不會自己跑。</p>
    <div class="space-y-4">
      <ol class="grid gap-8 md:grid-cols-2 md:gap-x-4 xl:grid-cols-4">
        <li class="space-y-2">
          <svg viewBox="0 0 280 160" width="280" role="img" aria-label="示意圖：機器人把提案、規格、設計、待辦四張紙放進一個資料夾。" style="max-width:100%;height:auto" font-size="15" fill="#111">
            <path d="M88 14h36v12h148v124H88z" fill="#f4f4f2" stroke="#111" stroke-width="2" />
            <g v-for="paper in papers" :key="paper.text">
              <rect :x="paper.x" :y="paper.y" width="72" height="44" fill="#fff" stroke="#111" stroke-width="2" />
              <text :x="paper.x + 36" :y="paper.y + 27" text-anchor="middle">{{ paper.text }}</text>
            </g>
            <Robot :x="36" :y="88" />
            <path d="M62 88H76" stroke="#111" stroke-width="3" /><path d="M74 82 L83 88 L74 94z" />
          </svg>
          <h4 class="font-bold">1. 提案</h4>
          <p>我打 <code>/opsx:propose 報名名單</code>。</p>
        </li>
        <li class="space-y-2">
          <svg viewBox="0 0 280 160" width="280" role="img" aria-label="示意圖：我看著一張紙，紙上打了勾，改到我同意才往下。" style="max-width:100%;height:auto" font-size="15" fill="#111">
            <Person :x="64" :y="84" :size="2" />
            <path d="M94 56L144 72" stroke="#4a4a48" stroke-width="2" stroke-dasharray="6 5" />
            <path d="M152 8H252V126H152z" fill="#f4f4f2" stroke="#111" stroke-width="2" />
            <path d="M168 30H236M168 48H236M168 66H214" stroke="#4a4a48" stroke-width="2" />
            <path d="M178 90L196 108L230 74" fill="none" stroke="#111" stroke-width="3" />
            <text x="202" y="150" text-anchor="middle">同意才往下</text>
          </svg>
          <h4 class="font-bold">2. 我看過<span class="ml-2 inline-block border border-accent bg-accent px-1.5 text-note">由我決定</span></h4>
          <p>OpenSpec 不會攔人，這一關是我加的。</p>
        </li>
        <li class="space-y-2">
          <svg viewBox="0 0 280 160" width="280" role="img" aria-label="示意圖：機器人旁邊一張待辦清單，三項勾了兩項。" style="max-width:100%;height:auto" font-size="15" fill="#111">
            <Robot :x="64" :y="92" :size="1.4" />
            <path d="M136 16H256V144H136z" fill="#f4f4f2" stroke="#111" stroke-width="2" />
            <path d="M150 34h20v20h-20zM150 70h20v20h-20zM150 106h20v20h-20z" fill="#fff" stroke="#111" stroke-width="2" />
            <path d="M153 43L159 50L174 32M153 79L159 86L174 68" fill="none" stroke="#111" stroke-width="3" />
            <path d="M184 44H240M184 80H240M184 116H240" stroke="#4a4a48" stroke-width="2" />
          </svg>
          <h4 class="font-bold">3. 照做</h4>
          <p>我打 <code>/opsx:apply</code>，AI 照待辦做。</p>
        </li>
        <li class="space-y-2">
          <svg viewBox="0 0 280 160" width="280" role="img" aria-label="示意圖：這次改的小資料夾併進寫著現在的規定的大資料夾，小資料夾移到歸檔區並標上日期。" style="max-width:100%;height:auto" font-size="15" fill="#111">
            <path d="M14 20h26v10h46v46H14zM128 24h44v14h100v102H128z" fill="#f4f4f2" stroke="#111" stroke-width="2" />
            <path d="M92 58H112" stroke="#111" stroke-width="3" /><path d="M110 50.5 L122 58 L110 65.5z" />
            <path d="M50 82V96" stroke="#111" stroke-width="3" /><path d="M42.5 94 L50 104.5 L57.5 94z" />
            <path d="M4 112h92v42H4z" fill="#fff" stroke="#111" stroke-width="2" />
            <g text-anchor="middle"><text x="50" y="130">歸檔區</text><text x="50" y="148">標日期</text><text x="200" y="94">現在的規定</text></g>
          </svg>
          <h4 class="font-bold">4. 歸檔</h4>
          <p>測過了，打 <code>/opsx:archive</code>。</p>
        </li>
      </ol>
      <p>還沒想清楚，先打 <code>/opsx:explore</code> 討論。</p>
    </div>
    <Part title="第一次要裝">
      <ol>
        <li>在終端機執行 <code class="break-words">npm install -g @fission-ai/openspec@latest</code>，要有 Node.js 22.20 以上。</li>
        <li>到專案資料夾執行 <code>openspec init</code>，選你用的 AI，它會把指令裝進去。</li>
        <li>之後在 AI 的對話框打 <code>/opsx:…</code>。各家寫法不太一樣，init 跑完會列出來。</li>
      </ol>
    </Part>
    <div class="grid gap-8 lg:grid-cols-2">
    <Card>
      <template #pic>
        <svg viewBox="0 0 320 196" role="img" aria-label="示意圖：openspec 裡有兩個資料夾。specs/ 放現在的規定；changes/ 放這次想改的，一件事一個小資料夾。" font-size="15" fill="#111">
          <path d="M4 34h48v14h100v144H4zM168 34h60v14h88v144H168z" fill="#f4f4f2" stroke="#111" stroke-width="2" />
          <path d="M36 78H118V150H36z" fill="#fff" stroke="#111" stroke-width="2" />
          <path d="M52 96H102M52 114H102M52 132H86" stroke="#4a4a48" stroke-width="2" />
          <path d="M182 78h18v8h26v28h-44zM258 78h18v8h26v28h-44zM182 128h18v8h26v28h-44z" fill="#fff" stroke="#111" stroke-width="2" />
          <g text-anchor="middle">
            <text x="78" y="22">specs/</text><text x="242" y="22">changes/</text>
            <text x="78" y="178">現在的規定</text><text x="242" y="184">這次想改的</text>
          </g>
        </svg>
      </template>
      <p><code>changes</code> 只寫差別：加哪條、改哪條、拿掉哪條。</p>
    </Card>
    <Card>
      <template #pic>
        <svg viewBox="0 0 320 176" role="img" aria-label="示意圖：機器人跑 openspec validate，格式和漏寫打勾；規格對不對、跑測試打叉。" font-size="15" fill="#111">
          <Robot :x="40" :y="92" :size="1.2" />
          <text x="196" y="20" text-anchor="middle">openspec validate</text>
          <path d="M88 32H304V168H88z" fill="#f4f4f2" stroke="#111" stroke-width="2" />
          <path d="M106 52l7 7l14-15M106 82l7 7l14-15" fill="none" stroke="#111" stroke-width="3" />
          <path d="M108 108l16 16M124 108l-16 16M108 140l16 16M124 140l-16 16" stroke="#111" stroke-width="3" />
          <text x="144" y="61">格式</text><text x="144" y="91">漏寫</text><text x="144" y="121">規格對不對</text><text x="144" y="153">跑測試</text>
        </svg>
      </template>
      <h4 class="font-bold">它不做的事</h4>
      <p><code>openspec validate</code> 只檢查格式和漏寫，不會判斷規格對不對。</p>
      <p>測試照第 4 步來。<SiteLink class="inline-flex min-h-11 items-center underline" href="#tests">有哪些測試 →</SiteLink></p>
    </Card>
    </div>
  </div>
</template>
