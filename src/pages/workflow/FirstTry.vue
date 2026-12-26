<script setup>
// 給第一次用的設計師：只用一個 AI，從說要改什麼到存檔。mine 是讀者自己做的步驟（HUB-31）
import SiteLink from '../../components/SiteLink.vue';
import Glyph from '../guide/art/Glyph.vue';
import Prompt from './Prompt.vue';
const steps = [
  { pic: 'worktree', alt: '開一個新的資料夾。', name: '準備', text: '在 Orca 加入測試專案，按旁邊的 +，開一個資料夾來改。', link: { href: 'guide.html#quickstart', label: '還沒安裝 →' } },
  { pic: 'chat', alt: '你和 AI 對話。', name: '說要改什麼', text: '打開 Claude Code，貼第一段。報名頁換成你的頁面。' },
  { pic: 'point', alt: '游標圈出畫面上要改的地方。', name: '點出怪的地方', mine: true, text: '在 Orca 的瀏覽器打開 AI 給的網址。按 Annotate，點按鈕，寫怎麼改，再按 Send。' },
  { pic: 'phonecheck', alt: '你用手機尺寸檢查。', name: '看桌機和手機', mine: true, text: '在瀏覽器的 ⋯ 選單換成手機尺寸。不對就貼第二段。' },
  { pic: 'review', alt: '你在比對修改前後。', name: '滿意才存檔', mine: true, text: '看修改對照（Diff），只動到這頁才按 Commit。上線交給工程師。' },
];
const ask = `請改「報名頁」：按鈕太擠，間距不一樣。
先把預覽跑起來，給我網址。
只動這頁的按鈕和間距，其他不要改。
改完列出動過的檔案，我看過才 Commit。`;
const sendBack = `位置：報名頁的「送出」按鈕，手機寬度
現在：貼著畫面邊緣，離上面的欄位太近
要變成：左右留 16px，和上面隔 24px
其他地方不要動，改完再給我看。`;
</script>
<template>
  <ol class="grid list-none! gap-3 pl-0! lg:grid-cols-5 lg:gap-4" aria-label="第一次照著做的五步">
    <li v-for="(step, i) in steps" :key="step.name" class="m-0! flex min-w-0 gap-3 lg:block">
      <Glyph :name="step.pic" :label="`示意圖：${step.alt}`" class="w-20 shrink-0 self-start lg:mb-2 lg:w-24" />
      <div class="min-w-0">
        <p class="font-bold"><span :class="['mr-2 inline-block px-2', step.mine ? 'bg-accent' : 'bg-ink text-white']">{{ i + 1 }}</span>{{ step.name }}</p>
        <p class="mt-1">{{ step.text }}<SiteLink v-if="step.link" class="-my-2 inline-flex min-h-11 items-center underline" :href="step.link.href">{{ step.link.label }}</SiteLink></p>
      </div>
    </li>
  </ol>
  <div class="mt-4 grid gap-4 lg:grid-cols-2 lg:gap-6">
    <div class="prompt-box"><h3>第一段：開始</h3><Prompt :text="ask" class="not-supports-[field-sizing:content]:[&_textarea]:min-h-40" /></div>
    <div class="prompt-box"><h3>第二段：不對就退回去</h3><Prompt :text="sendBack" class="not-supports-[field-sizing:content]:[&_textarea]:min-h-40" /></div>
  </div>
</template>
