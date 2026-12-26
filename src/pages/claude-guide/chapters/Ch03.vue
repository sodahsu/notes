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
    <LabTable labelledby="ch3-s1">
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
    <p class="normal"><b>設定（Settings）→ 使用量（Usage）</b>：這裡看得到兩種額度各用了百分之幾、什麼時候重設。</p>
    <p class="normal">有些方案的 Fable 另外有每週上限。如果只有 Fable 的額度用完，其他模型還能用總額度。</p>
    <p class="normal">提問、交辦、Claude Code 共用訂閱額度。額度多少看方案與席位，沒有固定可以傳幾則訊息。</p>
    <h3 id="ch3-s3" class="heading-2">3. 行政人員如何避免額度不足</h3>
    <ul>
      <li>簡單任務用 Haiku 或較低推理程度。</li>
      <li>換主題開新對話，只附必要資料。</li>
      <li>多步驟和多代理的工作比較耗量。交辦長任務或用 Code 前先查額度，用少量資料試過再跑全部。</li>
      <li>額度不夠就等重設；要加購得先經公司核准。</li>
    </ul>
    <p class="small">節省額度：<a href="https://support.claude.com/en/articles/9797557" rel="noopener noreferrer" target="_blank">https://support.claude.com/en/articles/9797557</a></p>
    <div class="v2-block">
      <h3 id="ch3-s4">特殊方案與長度限制</h3>
      <ul>
        <li><b>已驗證的 Ultra 帳號（Verified Ultra）</b>沒有 5 小時限制，仍有每週限制；未驗證帳號可能有暫時限制。</li>
        <li><b>使用量點數（Usage credits）</b>啟用後，超過額度的部分可能另外收費；重設時間不會改變。</li>
        <li><p><b>對話長度限制</b>是一次對話的容量，和上面兩種額度無關；附件和工具結果也占空間。</p><p>對話快裝不下時，先整理已確認的事實，再開新對話或改用專案。</p></li>
      </ul>
      <p><a href="https://support.claude.com/en/articles/11647753" rel="noopener noreferrer" target="_blank">官方使用量與長度限制</a> · <a href="https://support.claude.com/en/articles/12429409" rel="noopener noreferrer" target="_blank">使用量點數</a></p>
    </div>
  </Chapter>
</template>
