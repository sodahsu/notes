<script setup>
import Part from './Part.vue';
import Robot from './Robot.vue';
// 圖寬最多 320 排不下七道門，所以折成兩排：上排往右，下排往左
const gates = [
  { x: 108, y: 62, text: '建置' }, { x: 156, y: 62, text: '規則' }, { x: 204, y: 62, text: '操作' }, { x: 252, y: 62, text: '換頁' },
  { x: 252, y: 166, text: '手機' }, { x: 188, y: 166, text: '套件' }, { x: 124, y: 166, text: '我看', mine: true },
];
const items = [
  { term: '建置', text: '網站做不做得出來，做好的那份能不能真的打開。做不出來，後面都不用測。' },
  { term: '規則', text: '步驟名稱、連結、一定要有的警語，有沒有照規格寫。' },
  { term: '操作', text: '真的打開瀏覽器，按按鈕、複製提示詞、打開收合，看結果對不對。' },
  { term: '換頁', text: '點連結、按上一頁，會不會跑錯地方。Chrome 和 Safari 的引擎各測一次。' },
  { term: '手機和大字', text: '寬度從 320 測到 1280，再放大兩倍，看字有沒有擠出去。' },
  { term: '檔案和套件', text: '檔案有沒有變太大，套件有沒有已知漏洞，給搜尋引擎看的資料有沒有寫錯。' },
  { term: '我看', text: '好不好看、看不看得懂、是不是我要的。機器測不出來。', mine: true },
];
</script>
<template>
  <div class="space-y-8">
    <p>這是這個網站的測試。換成別的專案，項目會不同，分法一樣。</p>
    <div class="space-y-4 md:grid md:grid-cols-[18rem_minmax(0,1fr)] md:items-start md:gap-x-4 md:space-y-0 lg:grid-cols-[22rem_minmax(0,1fr)]">
      <svg viewBox="0 0 320 196" width="320" role="img" aria-label="示意圖：機器人拿著改好的檔案，依序穿過建置、規則、操作、換頁、手機、套件六道門，再過我看這道門，最後上線。" style="max-width:100%;height:auto" font-size="15" fill="#111">
        <path d="M58 62H302V166H74" fill="none" stroke="#111" stroke-width="6" />
        <path d="M294 106L302 120L310 106zM78 156L62 166L78 176z" />
        <Robot :x="30" :y="66" />
        <path d="M54 48h14l8 8v22H54z" fill="#f4f4f2" stroke="#111" stroke-width="3" />
        <g v-for="gate in gates" :key="gate.text" text-anchor="middle">
          <path :d="`M${gate.x - 15} ${gate.y + 24}V${gate.y - 22}h30v46`" fill="none" :stroke="gate.mine ? '#ff4a1c' : '#111'" stroke-width="7" />
          <text :x="gate.x" :y="gate.y - 33">{{ gate.text }}</text>
        </g>
        <rect x="4" y="149" width="56" height="34" />
        <text x="32" y="171" text-anchor="middle" fill="#fff">上線</text>
      </svg>
      <ul>
        <li v-for="item in items" :key="item.term">
          <strong>{{ item.term }}</strong><span v-if="item.mine" class="ml-2 inline-block border border-accent bg-accent px-1.5 text-xs font-bold">由我決定</span>：{{ item.text }}
        </li>
      </ul>
    </div>
    <Part title="什麼時候測">
      <ol>
        <li>代理人改檔時：只測自己改到的。</li>
        <li>主調度合一條：測被改到的，加上大家共用的。</li>
        <li>送出合併申請（PR）前：整套跑一次，約 3 分鐘。</li>
        <li>換正式站時：GitHub 再跑一次，全部過才換。</li>
      </ol>
    </Part>
    <Part title="測試準不準">
      <p>故意弄壞一次，它要會變紅。不會紅的測試，等於沒測。</p>
    </Part>
  </div>
</template>
