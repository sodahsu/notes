<script setup>
import SiteLink from '../../components/SiteLink.vue';
import Part from './Part.vue';
import Person from './Person.vue';
import Robot from './Robot.vue';
// 樓梯由左到右：x 是階的左緣、top 是階面，機器人跟著階變大
const stairs = [
  { level: 'S', x: 4, top: 170, size: 0.65 },
  { level: 'M', x: 68, top: 145, size: 0.8 },
  { level: 'L', x: 132, top: 120, size: 0.95 },
  { level: 'XL', x: 196, top: 95, size: 1.15 },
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
  <div class="space-y-8">
    <p>等級看的是難不難、做錯能不能救，不看檔案多不多。</p>
    <div class="space-y-4 md:grid md:grid-cols-[18rem_minmax(0,1fr)] md:items-start md:gap-x-4 md:space-y-0 lg:grid-cols-[22rem_minmax(0,1fr)]">
      <svg viewBox="0 0 320 204" width="320" role="img" aria-label="示意圖：S、M、L、XL 四階樓梯越來越高，每一階的機器人越來越大，最高的 XL 是橘色，旁邊站著一個人，表示要先問我。" style="max-width:100%;height:auto" font-size="15" fill="#111">
        <g v-for="stair in stairs" :key="stair.level">
          <rect :x="stair.x" :y="stair.top" width="64" :height="200 - stair.top" :fill="stair.level === 'XL' ? '#ff4a1c' : '#f4f4f2'" stroke="#111" stroke-width="3" />
          <text :x="stair.x + 32" :y="stair.top + 20" text-anchor="middle" font-weight="700">{{ stair.level }}</text>
          <Robot :x="stair.x + 32" :y="stair.top - 1.5 - 18 * stair.size" :size="stair.size" />
        </g>
        <Person :x="291" :y="176" :size="1.2" />
        <text x="291" y="136" text-anchor="middle">先問我</text>
      </svg>
      <div>
        <h4 class="mb-2 font-bold">怎麼判等級</h4>
        <ul>
          <li>一百個檔案照同一條規則改，還是 S。一個檔案但原因很難找，就是 L。</li>
          <li>選做得到的最低一級。拿不準，先派一個只讀不改的去看。</li>
          <li>做錯了，先看派工單有沒有寫清楚。寫清楚了還是錯，才升一級重派。兩次不行，就停下來問我。</li>
        </ul>
      </div>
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
    <Part title="這張表怎麼看">
      <ul>
        <li>Claude 和 Codex 是兩家，選一家就好。</li>
        <li>推理是要它想多久。中是平常的量；高會多想幾步，也比較花額度。</li>
        <li>派出去時，等級、模型、推理都寫明。沒寫就用預設的，可能太貴，也可能不夠用。</li>
      </ul>
    </Part>
    <Part title="主調度用哪一級">
      <ul>
        <li>用最會判斷的那一級，Claude 是 Opus。拆錯、驗錯，後面全部要重來。</li>
        <li>只派一兩個代理人的小案子，Sonnet 就夠。</li>
        <li>它不自己改檔案，貴的模型只花在判斷上。</li>
      </ul>
    </Part>
    <Part title="派給誰">
      <ul>
        <li>先派自家的：主調度是 Claude，就派 Claude。</li>
        <li>我點名，或自家額度不夠，才換別家。等級不變，換了要告訴我。</li>
        <li>Codex 留四成不動。它和 ChatGPT 共用額度，我還要用它做圖。</li>
        <li>派之前先給我分工表。一分鐘沒回，就照表派；XL 一定等我回。</li>
      </ul>
    </Part>
    <div class="flex flex-wrap gap-x-6 md:ml-[calc(18rem+16px)] lg:ml-[calc(22rem+16px)]">
      <SiteLink v-for="link in links" :key="link.href" class="inline-flex min-h-11 items-center underline" :href="link.href">{{ link.text }}</SiteLink>
    </div>
  </div>
</template>
