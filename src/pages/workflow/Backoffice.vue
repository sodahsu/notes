<script setup>
import SiteLink from '../../components/SiteLink.vue';
import Part from './Part.vue';
import Person from './Person.vue';
import Prompt from './Prompt.vue';
import Robot from './Robot.vue';
// 號碼和下面各批工作的號碼對應
const badges = [{ n: 1, x: 29, y: 46 }, { n: 4, x: 82, y: 70 }, { n: 2, x: 82, y: 128 }, { n: 3, x: 140, y: 223 }, { n: 5, x: 208, y: 45 }];
// 先後順序圖的資料夾：x、y 是左上角
const folders = [{ x: 120, y: 8 }, { x: 16, y: 116 }, { x: 120, y: 116 }, { x: 224, y: 116 }, { x: 120, y: 260 }];
const batches = [
  { title: '第一批：一個人先做', items: [
    { name: '1 登入、權限、共用表格', level: 'L', work: '大家都要用，先做完、先合併。', check: '沒登入進不來；承辦人打不開主管的頁面。' },
  ] },
  { title: '第二批：三個人同時做', items: [
    { name: '2 報名名單', level: 'M', work: '搜尋、篩選、分頁。', check: '找不到時有提示；電話預設遮住。' },
    { name: '3 審核', level: 'M', work: '通過、退回、候補，退回要寫原因。', check: '兩個人同時審同一筆，後面那個會被擋下。' },
    { name: '4 統計首頁', level: 'M', work: '每場報名幾人、通過幾人。', check: '數字和名單加起來一樣。' },
  ] },
  { title: '第三批：前面都合併了才做', items: [
    { name: '5 匯出名單', level: 'L', work: '檔案裡有個資。', check: '沒權限的人按不到，直接打網址也拿不到。' },
    { name: '6 統一文字和空白畫面', level: 'S', work: '會動到每一頁，所以排最後，一個人做。', check: '每一頁都看過。' },
  ] },
  { title: '另外排，先問我', items: [
    { name: '搬舊資料', level: 'XL', ask: true, work: '搬錯退不回來。', check: '先備份，在副本上試搬一次，筆數對了才搬真的。' },
  ] },
];
const listPrompt = `你負責：報名名單頁，要能搜尋、篩選、分頁。原因：承辦人每天要從幾百筆裡找人。
同時還有審核頁、統計首頁的代理人在改別的檔案。看到不是你改的變更，不要還原、不要清理。
只能改：src/pages/list/。其他檔案只能讀。
已經定案：欄位和電話遮住的規則，照 openspec/changes/signup-admin/。行不通就停下來問，不要自己改。
完成條件：找得到、找不到時有提示、電話有遮住；手機和桌機都看過；測試都通過。
不要合併、不要上線、不要刪檔案。
做完回報：改了哪些檔案、跑了什麼檢查和結果、沒做或不確定的事。`;
</script>
<template>
  <div class="space-y-8">
    <p>這個後台是虛構的，拿來示範怎麼拆、怎麼派。</p>
    <div class="grid gap-8 md:grid-cols-2 md:items-start md:gap-x-4">
      <svg viewBox="0 0 320 258" width="320" role="img" aria-label="示意圖：活動報名後台的畫面分成五塊，1 是左邊選單的登入和共用，2 是名單，3 是通過和退回的審核按鈕，4 是三個統計方塊，5 是右上的匯出按鈕。" style="max-width:100%;height:auto" font-size="15" fill="#111">
        <g fill="none" stroke="#111" stroke-width="3">
          <path d="M3 3H317V255H3zM3 35H317M74 35V255" />
          <path d="M14 90H62M14 112H62M14 134H62" stroke-width="6" />
          <g fill="#f4f4f2"><path d="M94 82H156V130H94zM168 82H230V130H168zM242 82H304V130H242zM94 140H304V214H94z" /></g>
          <path d="M94 166H304M94 190H304" stroke="#4a4a48" stroke-width="2" />
          <path d="M234 44H304V70H234zM168 222H230V248H168zM242 222H304V248H242z" />
        </g>
        <text x="14" y="25" font-weight="700">活動報名後台</text>
        <g text-anchor="middle">
          <text x="269" y="62">匯出</text>
          <text x="125" y="112">統計</text><text x="199" y="112">統計</text><text x="273" y="112">統計</text>
          <text x="199" y="158">名單</text>
          <text x="199" y="240">通過</text><text x="273" y="240">退回</text>
        </g>
        <g v-for="badge in badges" :key="badge.n" text-anchor="middle">
          <rect :x="badge.x" :y="badge.y" width="22" height="22" />
          <text :x="badge.x + 11" :y="badge.y + 16" fill="#fff" font-weight="700">{{ badge.n }}</text>
        </g>
      </svg>
      <svg viewBox="0 0 320 406" width="320" role="img" aria-label="示意圖：一個代理人先做 1 共用，接著三個代理人同時做 2 名單、3 審核、4 統計，合併後一個代理人做 5 匯出和 6 收尾，最後由我看預覽。" style="max-width:100%;height:auto" font-size="15" fill="#111">
        <path v-for="f in folders" :key="`${f.x}-${f.y}`" :d="`M${f.x} ${f.y}h36v12h44v62h-80z`" fill="#f4f4f2" stroke="#111" stroke-width="3" />
        <Robot v-for="f in folders" :key="`${f.x}-${f.y}`" :x="f.x + 40" :y="f.y + 49" :size="0.85" />
        <path d="M160 82V116M56 116V100H264V116M56 216V232H264V216M160 216V260M160 334V354" fill="none" stroke="#111" stroke-width="6" stroke-linejoin="round" />
        <text x="208" y="56">1 共用</text>
        <g text-anchor="middle"><text x="56" y="210">2 名單</text><text x="160" y="210">3 審核</text><text x="264" y="210">4 統計</text></g>
        <text x="172" y="252">合併</text>
        <text x="208" y="308">5 匯出、6 收尾</text>
        <Person :x="160" :y="382" />
        <text x="188" y="388">我看預覽</text>
      </svg>
    </div>
    <Part title="我只說一句話">
      <p>做一個活動報名後台：承辦人看名單、審核、匯出，主管看統計。</p>
    </Part>
    <Part title="動工前先由我決定">
      <ul>
        <li>誰看得到電話和 Email。</li>
        <li>審核有哪幾種結果：通過、退回、候補。</li>
        <li>名單要有哪些欄位。</li>
      </ul>
      <p>這三件寫進規格，每一張派工單都照它。</p>
    </Part>
    <Part v-for="batch in batches" :key="batch.title" :title="batch.title">
      <div v-for="item in batch.items" :key="item.name" class="space-y-1">
        <p class="font-bold">{{ item.name }}<span class="ml-2 inline-block border border-ink px-1.5 text-xs">{{ item.level }}</span><span v-if="item.ask" class="ml-2 inline-block border border-accent bg-accent px-1.5 text-xs">先問我</span></p>
        <p>{{ item.work }}</p>
        <p class="text-ink-2">驗收：{{ item.check }}</p>
      </div>
    </Part>
    <Part title="最後">
      <p>主調度合併、跑整套測試，給我看預覽。我點頭，才換正式站。</p>
    </Part>
    <Part title="名單那一張派工單">
      <Prompt :text="listPrompt" class="not-supports-[field-sizing:content]:[&_textarea]:min-h-160 md:not-supports-[field-sizing:content]:[&_textarea]:min-h-104 lg:not-supports-[field-sizing:content]:[&_textarea]:min-h-88" />
      <SiteLink class="inline-flex min-h-11 items-center underline" href="#feature-flow">名單那個代理人怎麼開 worktree →</SiteLink>
    </Part>
  </div>
</template>
