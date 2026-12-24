<script setup>
import Chapter from './Chapter.vue';
import LabTable from './LabTable.vue';
import ScreenGuide from './ScreenGuide.vue';

const steps04 = [
  '進入「設定 → 使用量」',
  '當次工作階段：5 小時',
  '所有模型：每週總額度',
  '模型專屬額度：如方案提供',
];
</script>

<template>
  <Chapter
    id="ch3"
    num="03"
    stage="初階"
    title="認識 5 小時與每週額度"
    check="能找到使用量，指出當次及每週額度與各自重設時間。"
  >
    <ScreenGuide no="04" title="額度查看" :steps="steps04" href="https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work" />
    <p class="subtitle">額度代表可使用的運算量，不是可以連續使用的時數。</p>
    <h3 id="ch3-s1" class="heading-2">1. 兩種額度分開計算</h3>
    <LabTable>
      <table>
        <thead>
          <tr>
            <th scope="col">項目</th>
            <th scope="col">5 小時額度（Current session）</th>
            <th scope="col">每週額度（Weekly limits）</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td data-label="項目">計算範圍</td>
            <td data-label="5 小時額度（Current session）">當次工作階段的使用量。</td>
            <td data-label="每週額度（Weekly limits）">整個每週週期的累積使用量。</td>
          </tr>
          <tr>
            <td data-label="項目">重設時間</td>
            <td data-label="5 小時額度（Current session）">從工作階段第一則訊息開始，5 小時後重設。</td>
            <td data-label="每週額度（Weekly limits）">依帳號指定的每週固定日期與時間重設。</td>
          </tr>
          <tr>
            <td data-label="項目">達到上限</td>
            <td data-label="5 小時額度（Current session）">等當次工作階段重設。</td>
            <td data-label="每週額度（Weekly limits）">等每週額度重設；5 小時重設也無法解除。</td>
          </tr>
        </tbody>
      </table>
    </LabTable>
    <p class="normal">例如：上午 09:00 開始使用，12:00 用完 5 小時額度，14:00 才會重設。</p>
    <h3 id="ch3-s2" class="heading-2">2. 查看自己的使用量</h3>
    <p class="normal">打開<b>設定（Settings）→ 使用量（Usage）</b>。兩種額度用了百分之幾、何時重設，都在這裡。</p>
    <p class="normal">有些方案的 Fable 另有每週上限。只有它用完時，其他模型還能用剩下的總額度。</p>
    <p class="normal">提問、交辦與 Claude Code 在同一訂閱下共用使用額度，不是各自獨立。不同方案與席位的額度不同，也沒有固定可發送的訊息數。</p>
    <h3 id="ch3-s3" class="heading-2">3. 行政人員如何避免額度不足</h3>
    <ul>
      <li>一般文書使用 Sonnet＋中，簡單任務使用 Haiku 或較低推理程度。</li>
      <li>不同主題另開新對話；只提供必要附件與資料，避免長對話及重複要求。</li>
      <li>多步驟任務和多代理較耗額度。交辦長任務或使用 Code 前先查看額度；先用小量測試資料，確認後再執行完整任務。</li>
      <li>額度不足時依畫面顯示的重設時間安排工作；額外付費使用額度須先經公司核准。</li>
    </ul>
    <p class="small">節省額度：<a href="https://support.claude.com/en/articles/9797557" rel="noopener noreferrer" target="_blank">https://support.claude.com/en/articles/9797557</a></p>
    <div class="v2-block">
      <h3 id="ch3-s4">特殊方案與長度限制</h3>
      <ul>
        <li><b>已驗證的 Ultra 帳號（Verified Ultra）</b>沒有 5 小時限制，但每週限制還在。沒驗證的帳號可能有暫時限制。</li>
        <li><b>使用量點數（Usage credits）</b>若由帳號啟用，超額可能另計費，不會改變原本重設時間。</li>
        <li><p><b>對話長度限制</b>指一次對話裝得下多少內容，和 5 小時、每週額度是兩回事。對話太長、附件和工具結果都會占空間。</p><p>整理已確認事實後開新對話或使用專案。</p></li>
      </ul>
      <p><a href="https://support.claude.com/en/articles/11647753" rel="noopener noreferrer" target="_blank">官方使用量與長度限制</a> · <a href="https://support.claude.com/en/articles/12429409" rel="noopener noreferrer" target="_blank">使用量點數</a></p>
    </div>
  </Chapter>
</template>
