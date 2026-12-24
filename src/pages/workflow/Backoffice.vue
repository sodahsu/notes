<script setup>
import SiteLink from '../../components/SiteLink.vue';
import Part from './Part.vue';
import Person from './Person.vue';
import Pic from './Pic.vue';
import Prompt from './Prompt.vue';
import Robot from './Robot.vue';
// 號碼和下面各批工作的號碼對應
const badges = [{ n: 1, x: 29, y: 46 }, { n: 4, x: 82, y: 70 }, { n: 2, x: 82, y: 128 }, { n: 3, x: 140, y: 223 }, { n: 5, x: 208, y: 45 }];
// 先後順序圖的資料夾：x、y 是左上角
const folders = [{ x: 120, y: 8 }, { x: 16, y: 116 }, { x: 120, y: 116 }, { x: 224, y: 116 }, { x: 120, y: 260 }];
// 驗收句放在圖下面；圖裡的其他字，讀屏的人只靠 label
const jobs = [
  { n: 1, name: '登入、權限、共用表格', level: 'L', check: '沒登入進不來；承辦人打不開主管的頁面。' },
  { n: 2, name: '報名名單', level: 'M', check: '找不到時有提示；電話預設遮住。' },
  { n: 3, name: '審核', level: 'M', note: '退回要寫原因', check: '兩個人同時審同一筆，後面那個會被擋下。' },
  { n: 4, name: '統計首頁', level: 'M', note: '每場報名幾人、通過幾人', check: '數字和名單加起來一樣。' },
  { n: 5, name: '匯出名單', level: 'L', note: '檔案裡有個資', check: '沒權限的人按不到，直接打網址也拿不到。' },
  { n: 6, name: '統一文字和空白畫面', level: 'S', check: '每一頁都看過。' },
  { name: '搬舊資料', level: 'XL', ask: true, note: '另外排。搬錯退不回來', check: '先備份，在副本上試搬一次，筆數對了才搬真的。' },
].map(job => ({ ...job, label: `示意圖：${job.n ? `${job.n} ` : ''}${job.name}，${job.level} 級${job.ask ? '，先問我' : ''}。${job.note ? `${job.note}。` : ''}` }));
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
    <Pic>
      <template #pic>
      <svg viewBox="0 0 320 258" role="img" aria-label="示意圖：活動報名後台的畫面分成五塊，1 是左邊選單的登入和共用，2 是名單，3 是通過和退回的審核按鈕，4 是三個統計方塊，5 是右上的匯出按鈕。" font-size="15" fill="#111">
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
      </template>
      <p>這個後台是虛構的。</p>
      <h4 class="font-bold">我只說一句話</h4>
      <p>做一個活動報名後台：承辦人看名單、審核、匯出，主管看統計。</p>
    </Pic>
    <Pic>
      <template #pic>
      <svg viewBox="0 0 320 406" role="img" aria-label="示意圖：一個代理人先做 1 共用，接著三個代理人同時做 2 名單、3 審核、4 統計，合併後一個代理人做 5 匯出和 6 收尾，最後由我看預覽。" font-size="15" fill="#111">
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
      </template>
      <h4 class="font-bold">動工前先由我決定</h4>
      <ul>
        <li>誰看得到電話和 Email。</li>
        <li>審核有哪幾種結果：通過、退回、候補。</li>
        <li>名單要有哪些欄位。</li>
      </ul>
      <p>這三件寫進規格，每一張派工單都照它。</p>
    </Pic>
    <ol class="@container grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3" role="list">
      <li v-for="job in jobs" :key="job.name" :class="['m-0', job.ask && 'sm:col-span-2 lg:col-span-3']">
        <!-- li 維持 36em、由這一層撐到整列寬：HUB-24 量的是 li 寬度 -->
        <div :class="['h-full border-3 border-ink', job.ask && 'sm:w-[100cqw]']">
          <svg viewBox="0 0 320 170" role="img" :aria-label="job.label" class="mx-auto block h-auto w-full max-w-75" font-size="15" fill="#111">
            <template v-if="job.n">
              <path d="M10 10h26v26H10z" />
              <text x="23" y="29" fill="#fff" font-weight="700" text-anchor="middle">{{ job.n }}</text>
            </template>
            <text :x="job.n ? 44 : 12" y="29" font-size="16" font-weight="700">{{ job.name }}</text>
            <path :d="job.ask ? 'M224 10h86v26h-86z' : 'M284 10h26v26h-26z'" :fill="job.ask ? '#ff4a1c' : '#f4f4f2'" stroke="#111" stroke-width="2" />
            <text :x="job.ask ? 267 : 297" y="29" font-weight="700" text-anchor="middle">{{ job.ask ? 'XL 先問我' : job.level }}</text>
            <!-- 1：主管頁面的門鎖著，承辦人被擋在外面 -->
            <template v-if="job.n === 1">
              <Person :x="56" :y="92" color="#4a4a48" />
              <path d="M88 96H150" stroke="#111" stroke-width="5" />
              <path d="M154 80l28 28M182 80l-28 28" stroke="#111" stroke-width="7" />
              <path d="M208 52h70v92h-70z" fill="#f4f4f2" stroke="#111" stroke-width="4" />
              <path d="M231 96v-9a12 12 0 0 1 24 0v9" fill="none" stroke="#111" stroke-width="5" />
              <path d="M225 96h36v26h-36z" />
              <g text-anchor="middle"><text x="56" y="138">承辦人</text><text x="243" y="163">主管的頁面</text></g>
            </template>
            <!-- 2：空的搜尋結果有提示，電話遮住 -->
            <template v-else-if="job.n === 2">
              <path d="M16 56h132v32H16zM16 96h132v52H16z" fill="#f4f4f2" stroke="#111" stroke-width="3" />
              <circle cx="34" cy="71" r="7" fill="none" stroke="#111" stroke-width="3" /><path d="M39 77l7 7" stroke="#111" stroke-width="4" />
              <text x="82" y="127" text-anchor="middle">找不到</text>
              <path d="M166 76h138v56H166z" fill="#f4f4f2" stroke="#111" stroke-width="3" />
              <text x="176" y="98">電話</text><text x="176" y="121" font-weight="700">09●●-●●●-●●●</text>
            </template>
            <!-- 3：同一筆，先審的通過，後到的被擋 -->
            <template v-else-if="job.n === 3">
              <Person :x="44" :y="92" color="#4a4a48" /><Person :x="276" :y="92" color="#4a4a48" />
              <path d="M126 60h68v76h-68z" fill="#f4f4f2" stroke="#111" stroke-width="3" />
              <path d="M138 78h44M138 94h44" stroke="#4a4a48" stroke-width="4" />
              <path d="M68 96H124" stroke="#111" stroke-width="5" />
              <path d="M142 116l12 11l23-23" fill="none" stroke="#111" stroke-width="6" />
              <path d="M252 96H228" stroke="#111" stroke-width="5" />
              <path d="M200 84l24 24M224 84l-24 24" stroke="#111" stroke-width="7" />
              <text x="160" y="158" text-anchor="middle">{{ job.note }}</text>
            </template>
            <!-- 4：名單五列、三列打勾，和兩個數字對得上 -->
            <template v-else-if="job.n === 4">
              <path d="M24 46h86v96H24z" fill="#f4f4f2" stroke="#111" stroke-width="3" />
              <path d="M34 60h44M34 77h44M34 94h44M34 111h44M34 128h44" stroke="#4a4a48" stroke-width="4" />
              <path d="M86 60l5 5l10-10M86 77l5 5l10-10M86 94l5 5l10-10" fill="none" stroke="#111" stroke-width="4" />
              <path d="M126 86h28M126 100h28" stroke="#111" stroke-width="6" />
              <path d="M172 50h124v40H172zM172 100h124v40H172z" fill="none" stroke="#111" stroke-width="3" />
              <g text-anchor="middle" font-weight="700"><text x="234" y="76">報名 5 人</text><text x="234" y="126">通過 3 人</text></g>
              <text x="160" y="161" text-anchor="middle">{{ job.note }}</text>
            </template>
            <!-- 5：按按鈕、打網址兩條路都被擋在個資檔案外 -->
            <template v-else-if="job.n === 5">
              <path d="M20 52h96v34H20zM20 104h96v34H20z" fill="#f4f4f2" stroke="#111" stroke-width="3" />
              <g text-anchor="middle"><text x="68" y="74">按匯出</text><text x="68" y="126">打網址</text></g>
              <path d="M122 69l52 18M122 121l52-18" stroke="#111" stroke-width="5" />
              <path d="M182 82l26 26M208 82l-26 26" stroke="#111" stroke-width="7" />
              <path d="M230 50h44l24 24v70h-68z" fill="#f4f4f2" stroke="#111" stroke-width="3" />
              <text x="264" y="112" text-anchor="middle" font-weight="700">個資</text>
              <text x="68" y="160" text-anchor="middle">{{ job.note }}</text>
            </template>
            <!-- 6：每一頁都打勾 -->
            <template v-else-if="job.n === 6">
              <g v-for="x in [22, 96, 170, 244]" :key="x">
                <path :d="`M${x} 56h56v80h-56z`" fill="#f4f4f2" stroke="#111" stroke-width="3" />
                <path :d="`M${x} 72h56M${x + 10} 88h36M${x + 10} 100h26`" stroke="#4a4a48" stroke-width="3" />
                <path :d="`M${x + 14} 118l10 10l20-20`" fill="none" stroke="#111" stroke-width="6" />
              </g>
            </template>
            <!-- 搬資料：舊資料先備份，副本試搬，對了才搬真的 -->
            <template v-else>
              <path d="M14 58h68v48H14zM126 58h68v48h-68zM238 58h68v48h-68z" fill="#f4f4f2" stroke="#111" stroke-width="3" />
              <g text-anchor="middle"><text x="48" y="88">舊資料</text><text x="160" y="88">副本</text><text x="272" y="88">真的搬</text></g>
              <path d="M86 82h32M198 82h32" stroke="#111" stroke-width="5" />
              <path d="M112 74l10 8l-10 8zM224 74l10 8l-10 8z" />
              <g text-anchor="middle"><text x="102" y="122">先備份</text><text x="214" y="122">筆數對了</text></g>
              <text x="160" y="146" text-anchor="middle">{{ job.note }}</text>
            </template>
          </svg>
          <p :class="['px-3 pb-3 font-semibold', job.ask && 'mx-auto text-center']">驗收：{{ job.check }}</p>
        </div>
      </li>
    </ol>
    <Part title="名單那一張派工單">
      <Prompt :text="listPrompt" class="not-supports-[field-sizing:content]:[&_textarea]:min-h-160 md:not-supports-[field-sizing:content]:[&_textarea]:min-h-104 lg:not-supports-[field-sizing:content]:[&_textarea]:min-h-88" />
      <SiteLink class="inline-flex min-h-11 items-center underline" href="#feature-flow">名單那個代理人怎麼開 worktree →</SiteLink>
    </Part>
  </div>
</template>
