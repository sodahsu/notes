<script setup>
import SiteLink from '../../components/SiteLink.vue';
import Part from './Part.vue';
import Person from './Person.vue';
import Robot from './Robot.vue';
// 圖寬 280：四欄時每欄約這麼寬，字不會被縮小。到 xl 才排四欄也是同一個原因
const papers = [{ x: 100, y: 40, text: '提案' }, { x: 188, y: 40, text: '規格' }, { x: 100, y: 94, text: '設計' }, { x: 188, y: 94, text: '待辦' }];
</script>
<template>
  <div class="space-y-8">
    <p>它不會在背景自己跑，沒有 Orca 也能用。它是專案裡的兩個資料夾，加上幾個指令：我打指令，AI 照規則寫檔案。</p>
    <div class="space-y-4">
      <ol class="grid gap-8 md:grid-cols-2 md:gap-x-4 xl:grid-cols-4">
        <li class="space-y-2">
          <svg viewBox="0 0 280 160" width="280" role="img" aria-label="示意圖：機器人把提案、規格、設計、待辦四張紙放進一個資料夾。" style="max-width:100%;height:auto" font-size="15" fill="#111">
            <path d="M88 14h36v12h148v124H88z" fill="#f4f4f2" stroke="#111" stroke-width="3" />
            <g v-for="paper in papers" :key="paper.text">
              <rect :x="paper.x" :y="paper.y" width="72" height="44" fill="#fff" stroke="#111" stroke-width="3" />
              <text :x="paper.x + 36" :y="paper.y + 27" text-anchor="middle">{{ paper.text }}</text>
            </g>
            <Robot :x="36" :y="88" />
            <path d="M62 88H76" stroke="#111" stroke-width="5" /><path d="M74 80L86 88L74 96z" />
          </svg>
          <h4 class="font-bold">1. 提案</h4>
          <p>我打 <code>/opsx:propose 報名名單</code>。AI 開一個資料夾，寫好提案、規格、設計、待辦。</p>
        </li>
        <li class="space-y-2">
          <svg viewBox="0 0 280 160" width="280" role="img" aria-label="示意圖：我看著一張紙，紙上打了勾。" style="max-width:100%;height:auto" font-size="15" fill="#111">
            <Person :x="64" :y="84" :size="2" />
            <path d="M94 56L144 72" stroke="#4a4a48" stroke-width="3" stroke-dasharray="6 5" />
            <path d="M152 16H252V144H152z" fill="#f4f4f2" stroke="#111" stroke-width="3" />
            <path d="M168 40H236M168 58H236M168 76H214" stroke="#4a4a48" stroke-width="4" />
            <path d="M178 108L196 126L230 92" fill="none" stroke="#111" stroke-width="6" />
          </svg>
          <h4 class="font-bold">2. 我看過<span class="ml-2 inline-block border border-accent bg-accent px-1.5 text-xs font-bold">由我決定</span></h4>
          <p>我讀過，改到同意才往下。OpenSpec 不會攔人，這一關是我自己加的。</p>
        </li>
        <li class="space-y-2">
          <svg viewBox="0 0 280 160" width="280" role="img" aria-label="示意圖：機器人旁邊一張待辦清單，三項勾了兩項。" style="max-width:100%;height:auto" font-size="15" fill="#111">
            <Robot :x="64" :y="92" :size="1.4" />
            <path d="M136 16H256V144H136z" fill="#f4f4f2" stroke="#111" stroke-width="3" />
            <path d="M150 34h20v20h-20zM150 70h20v20h-20zM150 106h20v20h-20z" fill="#fff" stroke="#111" stroke-width="3" />
            <path d="M153 43L159 50L174 32M153 79L159 86L174 68" fill="none" stroke="#111" stroke-width="5" />
            <path d="M184 44H240M184 80H240M184 116H240" stroke="#4a4a48" stroke-width="4" />
          </svg>
          <h4 class="font-bold">3. 照做</h4>
          <p>我打 <code>/opsx:apply</code>。AI 照待辦做，做完一項勾一項。</p>
        </li>
        <li class="space-y-2">
          <svg viewBox="0 0 280 160" width="280" role="img" aria-label="示意圖：這次改的小資料夾併進寫著現在的規定的大資料夾。" style="max-width:100%;height:auto" font-size="15" fill="#111">
            <path d="M6 56h26v10h46v46H6zM128 24h44v14h100v102H128z" fill="#f4f4f2" stroke="#111" stroke-width="3" />
            <path d="M84 90H112" stroke="#111" stroke-width="6" /><path d="M110 80L126 90L110 100z" />
            <text x="200" y="94" text-anchor="middle">現在的規定</text>
          </svg>
          <h4 class="font-bold">4. 歸檔</h4>
          <p>測過了，打 <code>/opsx:archive</code>。這次的規格併進現在的規定，資料夾移到歸檔區，標上日期。</p>
        </li>
      </ol>
      <p>還沒想清楚要做什麼，先打 <code>/opsx:explore</code> 跟 AI 討論。</p>
    </div>
    <Part title="兩個資料夾">
      <ul>
        <li><code>openspec/specs/</code>：現在的系統是什麼樣子。</li>
        <li><code>openspec/changes/</code>：這次想改什麼，一件事一個資料夾。只寫差別：加哪條、改哪條、拿掉哪條。</li>
      </ul>
    </Part>
    <Part title="第一次要裝">
      <ol>
        <li>在終端機執行 <code class="break-words">npm install -g @fission-ai/openspec@latest</code>，要有 Node.js 22.20 以上。</li>
        <li>到專案資料夾執行 <code>openspec init</code>，選你用的 AI，它會把指令裝進去。</li>
        <li>之後在 AI 的對話框打 <code>/opsx:…</code>。每家 AI 的寫法不太一樣，init 跑完會列出來。</li>
      </ol>
    </Part>
    <Part title="它不做的事">
      <ul>
        <li><code>openspec validate</code> 只檢查格式和漏寫，不會判斷規格對不對。</li>
        <li>OpenSpec 本身不跑測試，測試照第 4 步來。<SiteLink class="inline-flex min-h-11 items-center underline" href="#tests">有哪些測試 →</SiteLink></li>
      </ul>
    </Part>
  </div>
</template>
