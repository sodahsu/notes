<script setup>
// 看門狗只提醒：圖裡不能畫成它停掉或重開 Worker（SPEC WATCH-01、WATCH-04）
import SiteLink from '../../components/SiteLink.vue';
import Part from './Part.vue';
import Robot from './Robot.vue';
const label = '示意圖：Worker 做事時一路送心跳，後來沒了動靜；看門狗隔一段看一次，發現太久沒動靜就叫主調度。';
const items = [
  { term: 'Worker', text: '在 Orca 裡接派工單的代理人。它做完、發問或停掉，Orca 都會叫主調度來看。' },
  { term: '心跳', text: 'Worker 做很久時，送一聲「還在做」。', note: 'Orca 有這種訊息，派工時要求了才會送，沒有固定多久一次。沒收到，不代表停了。' },
  { term: '看門狗', text: '我自己寫的小程式，Orca 沒有內建。每分鐘看一次狀態，不對勁就叫主調度。', note: '它只提醒，不會自己關掉或重派。' },
];
</script>
<template>
  <div class="space-y-8">
    <p>派出去以後，不用一直盯著看。有三樣東西在顧：</p>
    <div class="space-y-4 md:grid md:grid-cols-[18rem_minmax(0,1fr)] md:items-start md:gap-x-4 md:space-y-0 lg:grid-cols-[22rem_minmax(0,1fr)]">
      <svg viewBox="0 0 320 200" width="320" role="img" :aria-label="label" style="max-width:100%;height:auto" font-size="15" fill="#111">
        <Robot :x="28" :y="60" />
        <path d="M52 60H176" stroke="#111" stroke-width="6" />
        <path d="M176 60H312" stroke="#111" stroke-width="6" stroke-dasharray="10 8" />
        <path d="M72 50l6-10l6 10M104 50l6-10l6 10M136 50l6-10l6 10" fill="none" stroke="#111" stroke-width="3" />
        <path d="M78 68v14M126 68v14M174 68v14M222 68v14M270 68v14" stroke="#4a4a48" stroke-width="3" />
        <path d="M168 118L262 86" stroke="#4a4a48" stroke-width="2" stroke-dasharray="5 4" />
        <path d="M176 146H254" stroke="#111" stroke-width="4" />
        <path d="M248 138l14 8l-14 8z" />
        <!-- 看門狗：機器人的臉，加垂下來的耳朵和鼻子 -->
        <g transform="translate(136 146)">
          <rect x="-24" y="-18" width="48" height="40" rx="8" />
          <path d="M-18 -18h-14l-6 26a6 6 0 0 0 12 2l4 -14zM18 -18h14l6 26a6 6 0 0 1 -12 2l-4 -14z" />
          <rect x="-18" y="-10" width="36" height="16" rx="8" fill="#f4f4f2" />
          <circle cx="-7" cy="-2" r="4" /><circle cx="7" cy="-2" r="4" />
          <path d="M-5 11h10l-5 6z" fill="#f4f4f2" />
        </g>
        <Robot :x="288" :y="146" />
        <g text-anchor="middle">
          <text x="110" y="28">心跳</text><text x="244" y="28">沒動靜</text><text x="28" y="100">Worker</text>
          <text x="136" y="190">看門狗</text><text x="216" y="136">叫</text><text x="288" y="190">主調度</text>
        </g>
      </svg>
      <ul>
        <li v-for="item in items" :key="item.term">
          <strong>{{ item.term }}</strong>：{{ item.text }}
          <p v-if="item.note" class="mt-1 text-ink-2">{{ item.note }}</p>
        </li>
      </ul>
    </div>
    <Part title="看門狗什麼時候會叫">
      <ul>
        <li>15 分鐘沒有新動靜。</li>
        <li>做超過 45 分鐘還沒好。</li>
        <li>程式關了，卻沒有回報。</li>
        <li>說做完了，卻沒有存檔（Commit）。</li>
      </ul>
      <p>時間是我設的，工作不同可以改。</p>
    </Part>
    <Part title="叫了之後">
      <ol>
        <li>看它畫面的最後幾行：是在跑很久的測試，還是在等我回答。</li>
        <li>在等我，就回答。派工單沒送出去，就補送。</li>
        <li>確定停了，才重派。還沒確定就重派，會變成兩個人改同一份。</li>
      </ol>
    </Part>
    <Part title="想自己寫一隻">
      <p>看門狗只看狀態，不要替主調度收信。信被它收走，Orca 就不會叫醒主調度。</p>
    </Part>
    <SiteLink class="inline-flex min-h-11 items-center underline md:ml-[calc(18rem+16px)] lg:ml-[calc(22rem+16px)]" href="guide.html#watchdog">四種心跳和檢查指令 →</SiteLink>
  </div>
</template>
