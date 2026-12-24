<script setup>
// 看門狗只提醒：圖裡不能畫成它停掉或重開 Worker（SPEC WATCH-01、WATCH-04）
import SiteLink from '../../components/SiteLink.vue';
import Person from './Person.vue';
import Card from './Card.vue';
import Robot from './Robot.vue';
const label = '示意圖：Worker 做事時一路送心跳，後來沒了動靜；看門狗每分鐘看一次，發現太久沒動靜就叫主調度。';
const whenLabel = '示意圖：看門狗會叫的四種情況：15 分鐘沒有新動靜；做超過 45 分鐘還沒好；程式關了卻沒有回報；說做完了卻沒有存檔（Commit）。';
const thenLabel = '示意圖：叫了之後，主調度先看 Worker 畫面的最後幾行。在跑很久的測試，或在等我回答；在等我就回答。派工單沒送出去就補送。確定停了才重派。';
</script>
<template>
  <div class="grid gap-8 lg:grid-cols-3 lg:gap-6">
    <Card>
      <template #pic>
        <svg viewBox="0 0 320 200" role="img" :aria-label="label" font-size="15" fill="#111">
          <Robot :x="28" :y="60" />
          <path d="M52 60H176" stroke="#111" stroke-width="3" />
          <path d="M176 60H312" stroke="#111" stroke-width="3" stroke-dasharray="10 8" />
          <path d="M72 50l6-10l6 10M104 50l6-10l6 10M136 50l6-10l6 10" fill="none" stroke="#111" stroke-width="2" />
          <path d="M78 68v14M126 68v14M174 68v14M222 68v14M270 68v14" stroke="#4a4a48" stroke-width="2" />
          <path d="M168 118L262 86" stroke="#4a4a48" stroke-width="1.5" stroke-dasharray="5 4" />
          <path d="M176 146H254" stroke="#111" stroke-width="2" />
          <path d="M248 140 L258.5 146 L248 152z" />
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
          <text x="160" y="112" text-anchor="end">每分鐘看一次</text>
        </svg>
      </template>
      <ul>
        <li><strong>Worker</strong>：做完、發問或停掉，Orca 會叫主調度。</li>
        <li><strong>心跳</strong>：「還在做」的訊息。派工時要求了才會送，沒有固定多久一次。沒收到，不代表停了。</li>
        <li><strong>看門狗</strong>：我寫的小程式，Orca 沒有內建。它只提醒，不會自己關掉或重派。</li>
      </ul>
    </Card>
    <Card>
      <template #pic>
        <svg viewBox="0 0 320 272" role="img" :aria-label="whenLabel" font-size="15" fill="#111">
          <path d="M2 2H318V270H2zM160 2V270M2 136H318" fill="none" stroke="#111" stroke-width="2" />
          <!-- 15 分鐘：機器人停在那裡 -->
          <Robot :x="56" :y="66" />
          <path d="M94 44h16l-16 18h16M120 26h12l-12 14h12" fill="none" stroke="#111" stroke-width="2" />
          <!-- 45 分鐘：時鐘走過四分之三 -->
          <circle cx="240" cy="55" r="34" fill="#f4f4f2" stroke="#111" stroke-width="2" />
          <path d="M240 55V21A34 34 0 1 1 206 55z" fill="#4a4a48" />
          <!-- 關了沒回報：視窗打叉、沒有信 -->
          <path d="M36 156h88v60H36zM36 172h88" fill="#f4f4f2" stroke="#111" stroke-width="2" />
          <path d="M66 181l28 28M94 181l-28 28" stroke="#111" stroke-width="3" />
          <!-- 說做完卻沒存檔 -->
          <Robot :x="200" :y="200" />
          <path d="M234 152h70v30h-52l-10 12v-12h-8z" fill="#f4f4f2" stroke="#111" stroke-width="2" />
          <text x="269" y="172" text-anchor="middle">做完了</text>
          <path d="M248 202h28l8 8v24h-36z" fill="none" stroke="#4a4a48" stroke-width="2" stroke-dasharray="6 4" />
          <g text-anchor="middle" font-weight="700">
            <text x="80" y="118">15 分鐘沒動靜</text><text x="240" y="118">超過 45 分鐘</text>
            <text x="80" y="254">關了沒回報</text><text x="240" y="254">做完卻沒存檔</text>
          </g>
        </svg>
      </template>
      <h4 class="font-bold">看門狗什麼時候會叫</h4>
      <p>時間是我設的，工作不同可以改。</p>
    </Card>
    <Card>
      <template #pic>
        <svg viewBox="0 0 320 300" role="img" :aria-label="thenLabel" font-size="15" fill="#111">
          <Robot :x="36" :y="38" />
          <path d="M76 8h180v52H76z" fill="#f4f4f2" stroke="#111" stroke-width="2" />
          <g text-anchor="middle" font-weight="700"><text x="166" y="30">主調度看畫面</text><text x="166" y="50">最後幾行</text></g>
          <path d="M166 60V78M18 78H166M18 78V268M18 108H60M18 162H60M18 216H60M18 268H60" fill="none" stroke="#111" stroke-width="2" />
          <path d="M54 102 L63 108 L54 114zM54 156 L63 162 L54 168zM54 210 L63 216 L54 222zM54 262 L63 268 L54 274z" />
          <g fill="#f4f4f2" stroke="#111" stroke-width="2"><path d="M68 90h160v36H68zM68 144h160v36H68zM68 198h160v36H68zM68 250h160v36H68z" /></g>
          <g text-anchor="middle"><text x="148" y="113">在跑很久的測試</text><text x="148" y="167">在等我：回答</text><text x="148" y="221">派工單沒送出：補送</text><text x="148" y="273">確定停了：重派</text></g>
          <Person :x="272" :y="162" />
        </svg>
      </template>
      <h4 class="font-bold">叫了之後</h4>
      <p>還沒確定就重派，會變成兩個人改同一份。</p>
      <h4 class="font-bold">想自己寫一隻</h4>
      <p>只看狀態，不要替主調度收信。信被它收走，Orca 就不會叫醒主調度。</p>
      <SiteLink class="inline-flex min-h-11 items-center underline" href="guide.html#watchdog">四種心跳和檢查指令 →</SiteLink>
    </Card>
  </div>
</template>
