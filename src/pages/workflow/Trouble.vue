<script setup>
import Card from './Card.vue';
import Robot from './Robot.vue';
// 發生什麼事畫在圖裡，旁邊只寫後來怎麼改
const items = [
  { id: 'saved', term: '說存檔了，其實沒有', note: '接手的人先自己查一遍，再往下做。', label: '示意圖：交接檔寫著已存檔，存檔的箱子卻是空的，一筆都沒有。' },
  { id: 'revert', term: '互相還原', note: '一人一個 worktree，派工單寫明「不是你改的不要動」。', label: '示意圖：兩個機器人共用一個資料夾，一個把另一個剛寫好的三行當成雜訊，還原掉了。' },
  { id: 'unsent', term: '派了，沒送出', note: '看到它真的開工，才算派出去。', label: '示意圖：派工單貼進輸入框卻沒有送出，兩個機器人一直空等。' },
  { id: 'stall', term: '停工沒人知道', note: '旁邊放一隻看門狗，太久沒動靜就提醒主調度。', label: '示意圖：機器人做到一半停住，沒有通知，過了一陣子才發現。' },
  { id: 'twice', term: '同樣的工作做兩份', note: '重派之前，先查誰還在跑。', label: '示意圖：主調度看到錯誤訊息就說一個都沒啟動，又派了一次。其實三個機器人都在跑。' },
];
</script>
<template>
  <ul class="!list-none grid gap-x-6 gap-y-8 !pl-0 md:grid-cols-2 lg:grid-cols-3">
    <li v-for="item in items" :key="item.id" class="m-0!">
      <Card>
        <template #pic>
          <svg viewBox="0 0 320 136" role="img" :aria-label="item.label" font-size="15" fill="#111">
            <g v-if="item.id === 'saved'" text-anchor="middle">
              <path d="M20 8H128V128H20z" fill="#f4f4f2" stroke="#111" stroke-width="2" />
              <text x="74" y="36">交接檔</text><text x="74" y="66" font-weight="700">「已存檔」</text>
              <path d="M56 98l12 12l24-26" fill="none" stroke="#111" stroke-width="3" />
              <path d="M140 68H166" stroke="#4a4a48" stroke-width="2" stroke-dasharray="6 5" />
              <path d="M180 48L196 24H288L304 48" fill="none" stroke="#111" stroke-width="2" />
              <path d="M180 48H304V112H180z" fill="#fff" stroke="#111" stroke-width="2" />
              <text x="242" y="86">空的，0 筆</text>
            </g>
            <g v-else-if="item.id === 'revert'" text-anchor="middle">
              <path d="M92 16h36v12h100v80H92z" fill="#f4f4f2" stroke="#111" stroke-width="2" />
              <path d="M118 48H202M118 66H202M118 84H180" stroke="#4a4a48" stroke-width="3" />
              <path d="M130 40L190 94M190 40L130 94" stroke="#111" stroke-width="3" />
              <Robot :x="44" :y="72" /><Robot :x="276" :y="72" />
              <text x="44" y="128">寫了三行</text><text x="276" y="128">當雜訊還原</text>
            </g>
            <g v-else-if="item.id === 'unsent'" text-anchor="middle">
              <path d="M16 8H304V56H16z" fill="#f4f4f2" stroke="#111" stroke-width="2" />
              <text x="80" y="38">派工單貼好了</text>
              <path d="M228 16H296V48H228z" fill="#fff" stroke="#4a4a48" stroke-width="2" stroke-dasharray="6 5" />
              <text x="262" y="38">沒送出</text>
              <Robot :x="80" :y="104" /><Robot :x="240" :y="104" />
              <text x="160" y="112">兩邊空等⋯</text>
            </g>
            <g v-else-if="item.id === 'stall'" text-anchor="middle">
              <Robot :x="52" :y="72" :size="1.3" />
              <path d="M108 52h12v40h-12zM130 52h12v40h-12z" />
              <text x="90" y="126">做到一半停住</text>
              <path d="M168 70H228" stroke="#4a4a48" stroke-width="2" stroke-dasharray="6 5" />
              <path d="M186 58l24 24M210 58l-24 24" stroke="#111" stroke-width="3" />
              <Robot :x="272" :y="72" />
              <text x="198" y="42">沒通知</text><text x="264" y="126">很晚才發現</text>
            </g>
            <g v-else text-anchor="middle">
              <Robot :x="48" :y="84" :size="1.2" />
              <path d="M6 6H148V36H62L48 48V36H6z" fill="#fff" stroke="#111" stroke-width="2" />
              <text x="77" y="27">「都沒啟動」</text>
              <text x="48" y="128">又派一次</text>
              <Robot :x="176" :y="84" /><Robot :x="232" :y="84" /><Robot :x="288" :y="84" />
              <text x="232" y="128">其實三個都在跑</text>
            </g>
          </svg>
        </template>
        <h4 class="font-bold">{{ item.term }}</h4>
        <p>後來：{{ item.note }}</p>
      </Card>
    </li>
  </ul>
</template>
