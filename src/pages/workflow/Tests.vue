<script setup>
import Card from './Card.vue';
import Robot from './Robot.vue';
// 圖寬最多 320 排不下七道門，所以折成兩排：上排往右，下排往左
const gates = [
  { x: 108, y: 82, text: '建置' }, { x: 156, y: 82, text: '規則' }, { x: 204, y: 82, text: '操作' }, { x: 252, y: 82, text: '換頁' },
  { x: 252, y: 214, text: '手機' }, { x: 188, y: 214, text: '套件' }, { x: 124, y: 214, text: '我看', mine: true },
];
const items = [
  { term: '建置', text: '網站做得出來、打得開。' },
  { term: '規則', text: '步驟、連結、警語有沒有照規格寫。' },
  { term: '操作', text: '真的打開瀏覽器，按按鈕、複製提示詞、打開收合。' },
  { term: '換頁', text: '點連結、按上一頁會不會跑錯。Chrome 和 Safari 的引擎都測。' },
  { term: '手機和大字', text: '寬度從 320 測到 1280，再放大兩倍，看字有沒有擠出去。' },
  { term: '檔案和套件', text: '檔案有沒有變太大，套件有沒有漏洞，給搜尋引擎看的資料對不對。' },
  { term: '我看', text: '好不好看、看不看得懂、是不是我要的。機器測不出來。', mine: true },
];
</script>
<template>
  <div class="space-y-4">
    <p>這個網站的測試項目。</p>
    <div class="grid gap-8 lg:grid-cols-3 lg:gap-6">
    <Card>
      <template #pic>
        <svg viewBox="0 0 320 260" role="img" aria-label="示意圖：機器人拿著改好的檔案，依序穿過建置、規則、操作、換頁、手機、套件六道門，再過橘色的我看這道門，最後上線。" font-size="15" fill="#111">
          <path d="M58 82H302V214H74" fill="none" stroke="#111" stroke-width="6" />
          <path d="M294 140L302 154L310 140zM78 204L62 214L78 224z" />
          <Robot :x="30" :y="86" />
          <path d="M16 116h22l10 10v28H16z" fill="#f4f4f2" stroke="#111" stroke-width="3" />
          <g v-for="gate in gates" :key="gate.text" text-anchor="middle">
            <path :d="`M${gate.x - 17} ${gate.y + 34}V${gate.y - 32}h34v66`" fill="none" :stroke="gate.mine ? '#ff4a1c' : '#111'" stroke-width="7" />
            <text :x="gate.x" :y="gate.y - 43">{{ gate.text }}</text>
          </g>
          <path d="M4 194h56v40H4z" />
          <text x="32" y="220" text-anchor="middle" fill="#fff">上線</text>
        </svg>
      </template>
    </Card>

    <Card>
      <template #pic>
        <svg viewBox="0 0 320 240" role="img" aria-label="示意圖：四個測試時機，越後面測越多。代理人改檔時只測自己改到的；主調度合一條時測改到的加上共用的；送出合併申請前整套跑一次；換正式站時由 GitHub 再跑一次，全部過才換。" font-size="15" fill="#111">
          <path d="M8 26h64v22H8zM8 86h136v22H8zM8 146h232v22H8zM8 206h304v22H8z" />
          <text x="8" y="18">改檔時：只測自己改到的</text>
          <text x="8" y="78">合一條：改到的＋共用的</text>
          <text x="8" y="138">送合併申請（PR）前：整套</text>
          <text x="8" y="198">換正式站：GitHub 再跑，全過才換</text>
        </svg>
      </template>
      <h4 class="font-bold">什麼時候測</h4>
      <p>越後面測越多。整套約 3 分鐘。</p>
    </Card>

    <Card>
      <template #pic>
        <svg viewBox="0 0 320 110" role="img" aria-label="示意圖：故意把檔案弄壞一次，測試燈要變成紅燈。" font-size="15" fill="#111">
          <path d="M26 8h46l20 20v54H26z" fill="#f4f4f2" stroke="#111" stroke-width="3" />
          <path d="M64 10L50 36l16 12-18 34" fill="none" stroke="#111" stroke-width="5" />
          <path d="M112 46h84M184 34l14 12-14 12" fill="none" stroke="#111" stroke-width="6" />
          <path d="M218 10h72v72h-72z" />
          <path d="M236 28l36 36M272 28l-36 36" stroke="#fff" stroke-width="8" />
          <g text-anchor="middle"><text x="59" y="104">故意弄壞</text><text x="254" y="104">變紅燈</text></g>
        </svg>
      </template>
      <h4 class="font-bold">測試準不準</h4>
      <p>故意弄壞一次，它要會變紅。不會紅的測試，等於沒測。</p>
    </Card>
    </div>
    <!-- 清單不能帶 class，main.css 才會給項目符號 -->
    <div class="lg:[&>ul]:columns-2 lg:[&>ul]:gap-x-8">
      <ul>
        <li v-for="item in items" :key="item.term">
          <strong>{{ item.term }}</strong><span v-if="item.mine" class="ml-2 inline-block border border-accent bg-accent px-1.5 text-xs font-bold">由我決定</span>：{{ item.text }}
        </li>
      </ul>
    </div>
  </div>
</template>
