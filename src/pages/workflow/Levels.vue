<script setup>
import SiteLink from '../../components/SiteLink.vue';
import Person from './Person.vue';
import Card from './Card.vue';
import Robot from './Robot.vue';
// 選擇圖的四列，機器人跟著等級變大
const picks = [
  { level: 'S', y: 4, when: ['照步驟做'], more: '一百個檔案同一條規則也算', size: 0.55 },
  { level: 'M', y: 66, when: ['要讀懂內容才能做'], size: 0.7 },
  { level: 'L', y: 128, when: ['跨好幾個檔案，或原因難找'], more: '難找的話，一個檔案也算', size: 0.85 },
  { level: 'XL', y: 190, when: ['做了很難退回來'], ask: true },
];
const rows = [
  { level: '主調度', work: '拆工作、驗收、解衝突', example: '從頭跟到尾，只判斷、不改檔案', claude: 'Opus，推理高', codex: 'Sol，推理中' },
  { level: 'S', work: '照步驟做，不用判斷', example: '改錯字、調格式、跑指令收集資料', claude: 'Haiku，推理中', codex: 'Luna，推理中' },
  { level: 'M', work: '要讀懂內容才能做', example: '一個頁面、一個功能、一般的錯誤', claude: 'Sonnet，推理中', codex: 'Terra，推理中' },
  { level: 'L', work: '跨好幾個檔案，要分好幾步', example: '登入和權限、原因難找的錯誤', claude: 'Sonnet，推理高', codex: 'Terra，推理高' },
  { level: 'XL', ask: true, work: '做了很難退回來', example: '換架構、搬資料', claude: 'Opus，推理高', codex: 'Sol，推理中' },
];
const links = [
  { href: 'codex-models.html#models', text: '哪種工作用哪個模型 →' },
  { href: 'codex-models.html#effort', text: '推理程度怎麼選 →' },
  { href: 'claude-guide.html#claude-model-effort', text: 'Claude 的模型和推理 →' },
];
</script>
<template>
  <div class="space-y-4">
    <div class="grid gap-8 lg:grid-cols-3 lg:gap-6">
      <Card>
        <template #pic>
          <svg viewBox="0 0 320 250" role="img" aria-label="示意圖：怎麼判等級。照步驟做是 S，一百個檔案照同一條規則改也還是 S。要讀懂內容才能做是 M。跨好幾個檔案或原因難找是 L，一個檔案但原因很難找也是 L。做了很難退回來是 XL，先問我。" font-size="15" fill="#111">
        <g v-for="pick in picks" :key="pick.level">
          <rect x="3" :y="pick.y" width="204" height="56" fill="#f4f4f2" stroke="#111" stroke-width="3" />
          <text x="13" :y="pick.y + (pick.more ? 24 : 34)" font-weight="700">{{ pick.when[0] }}</text>
          <text v-if="pick.more" x="13" :y="pick.y + 46">{{ pick.more }}</text>
          <path :d="`M207 ${pick.y + 28}h14`" stroke="#111" stroke-width="4" />
          <path :d="`M218 ${pick.y + 21}l8 7-8 7z`" />
          <rect x="228" :y="pick.y" width="89" height="56" :fill="pick.ask ? '#ff4a1c' : '#fff'" stroke="#111" stroke-width="3" />
          <text x="236" :y="pick.y + (pick.ask ? 24 : 34)" font-weight="700">{{ pick.level }}</text>
          <template v-if="pick.ask">
            <text x="236" :y="pick.y + 46">先問我</text>
            <circle cx="299" :cy="pick.y + 13" r="7" /><path :d="`M287 ${pick.y + 35}v-5a12 10 0 0 1 24 0v5z`" />
          </template>
          <Robot v-else :x="288" :y="pick.y + 34" :size="pick.size" />
        </g>
      </svg>
        </template>
        <h4 class="font-bold">怎麼判等級</h4>
      <p>選做得到的最低一級。拿不準，先派一個只讀不改的去看。</p>
      </Card>
      <Card>
        <template #pic>
          <svg viewBox="0 0 320 210" role="img" aria-label="示意圖：做錯了，先看派工單有沒有寫清楚。沒寫清楚就補寫。寫清楚了還是錯，升一級重派。兩次不行，停下來問我。" font-size="15" fill="#111">
        <rect x="30" y="3" width="260" height="44" fill="#f4f4f2" stroke="#111" stroke-width="3" />
        <text x="160" y="30" text-anchor="middle" font-weight="700">做錯了：派工單寫清楚了嗎？</text>
        <path d="M80 47V84M240 47V84M240 130V152" stroke="#111" stroke-width="4" />
        <path d="M73 80h14l-7 8zM233 80h14l-7 8zM233 148h14l-7 8z" />
        <text x="90" y="72">沒有</text>
        <text x="232" y="72" text-anchor="end">寫清楚了</text>
        <text x="232" y="146" text-anchor="end">兩次不行</text>
        <rect x="10" y="88" width="140" height="42" fill="#fff" stroke="#111" stroke-width="3" />
        <rect x="170" y="88" width="140" height="42" fill="#fff" stroke="#111" stroke-width="3" />
        <g text-anchor="middle"><text x="80" y="114">補寫派工單</text><text x="240" y="114">升一級重派</text></g>
        <rect x="150" y="156" width="167" height="52" fill="#ff4a1c" stroke="#111" stroke-width="3" />
        <circle cx="175" cy="171" r="8" /><path d="M161 200v-6a14 11 0 0 1 28 0v6z" />
        <text x="252" y="187" text-anchor="middle" font-weight="700">停下來問我</text>
      </svg>
        </template>
        <h4 class="font-bold">派出去之前</h4>
      <p>寫明等級、模型、推理。沒寫就用預設的，可能太貴或不夠用。</p>
      <p>推理是要它想多久，選高比較花額度。</p>
      </Card>
    <Card>
      <template #pic>
      <svg viewBox="0 0 320 206" role="img" aria-label="示意圖：先派自家的，例如主調度是 Claude 就派 Claude。自家額度不夠或我點名，才換 Codex，換了告訴我。Codex 和 ChatGPT 共用額度，留四成給做圖。" font-size="15" fill="#111">
        <Robot :x="44" :y="44" /><Robot :x="276" :y="44" />
        <path d="M80 44H232" stroke="#111" stroke-width="4" />
        <path d="M228 36l12 8-12 8z" />
        <g text-anchor="middle">
          <text x="156" y="18">額度不夠</text><text x="156" y="36">或我點名</text>
          <text x="164" y="70">換了告訴我</text>
          <text x="44" y="84" font-weight="700">先派自家</text><text x="276" y="84" font-weight="700">才換 Codex</text>
        </g>
        <Person :x="112" :y="66" :size="0.5" />
        <text x="3" y="132">Codex 額度（和 ChatGPT 共用）</text>
        <rect x="3" y="142" width="314" height="44" fill="#f4f4f2" stroke="#111" stroke-width="3" />
        <rect x="191" y="142" width="126" height="44" />
        <g text-anchor="middle"><text x="97" y="169">派工用</text><text x="254" y="169" fill="#fff">四成做圖</text></g>
      </svg>
      </template>
      <h4 class="font-bold">派給誰</h4>
      <p>主調度是 Claude，就先派 Claude。換別家時，等級不變。</p>
      <h4 class="font-bold">主調度用哪一級</h4>
      <p>最會判斷的那一級。拆錯、驗錯，後面全部重來。</p>
      <p>只派一兩個代理人的小案子，Sonnet 就夠。</p>
    </Card>
    </div>
    <div class="lab-table" tabindex="0" role="region" aria-label="派工分級表">
      <span class="table-scroll-hint">← 左右滑動查看表格 →</span>
      <table class="w-full text-left">
        <thead><tr><th scope="col">等級</th><th scope="col">什麼樣的工作</th><th scope="col">例子</th><th scope="col">Claude</th><th scope="col">Codex</th></tr></thead>
        <tbody>
          <tr v-for="row in rows" :key="row.level">
            <td data-label="等級">{{ row.level }}<span v-if="row.ask" class="ml-2 inline-block border border-accent bg-accent px-1.5 text-xs font-bold whitespace-nowrap">先問我</span></td>
            <td data-label="什麼樣的工作">{{ row.work }}</td>
            <td data-label="例子">{{ row.example }}</td>
            <td data-label="Claude">{{ row.claude }}</td>
            <td data-label="Codex">{{ row.codex }}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="flex flex-wrap gap-x-6">
      <SiteLink v-for="link in links" :key="link.href" class="inline-flex min-h-11 items-center underline" :href="link.href">{{ link.text }}</SiteLink>
    </div>
  </div>
</template>
