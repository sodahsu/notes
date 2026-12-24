<script setup>
import Chapter from './Chapter.vue';
import LabTable from './LabTable.vue';
import PromptBox from './PromptBox.vue';
import RoleContext from './RoleContext.vue';
import ScreenGuide from './ScreenGuide.vue';

const steps11 = [
  '排程任務',
  '新增任務',
  '設定頻率與時區',
  '確認核准模式',
  '「儲存」後先手動試跑，再檢視或暫停',
];

const prompt1 = '每週五下午 3 點（台灣時間）整理已授權的本週行政資料，使用行政週報技能，產出已完成、進行中、待協調、下週待辦與來源清單。缺少資料或無法完成時，請標示缺漏；執行失敗時由我查看紀錄，不得補造。只產出草稿，禁止發信、刪除及覆寫原檔。請先確認排程及資料權限。';
</script>

<template>
  <Chapter
    id="ch12"
    num="12"
    stage="進階"
    title="排程（Schedule）：將例行工作設定成排程"
    check="能確認手動測試成功、時區、下次執行及暫停方式。"
  >
    <ScreenGuide no="11" title="建立與管理排程" :steps="steps11" href="https://support.claude.com/en/articles/13854387-schedule-recurring-tasks-in-claude-cowork" />
    <h3 id="ch12-s1" class="heading-2">1. 適合排程的行政工作</h3>
    <LabTable>
      <table>
        <thead>
          <tr>
            <th scope="col">頻率（示例）</th>
            <th scope="col">任務</th>
            <th scope="col">成果</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td data-label="頻率（示例）">每日上午 09:00</td>
            <td data-label="任務">整理當日待辦與行事曆</td>
            <td data-label="成果">待辦摘要草稿</td>
          </tr>
          <tr>
            <td data-label="頻率（示例）">每週五 15:00</td>
            <td data-label="任務">彙整本週行政工作</td>
            <td data-label="成果">週報與待確認清單</td>
          </tr>
          <tr>
            <td data-label="頻率（示例）">每月固定日期</td>
            <td data-label="任務">彙整已核准的報表資料</td>
            <td data-label="成果">月報草稿（依可用排程設定）</td>
          </tr>
        </tbody>
      </table>
    </LabTable>
    <h3 id="ch12-s2" class="heading-2">2. 建立排程的步驟</h3>
    <ol class="steps">
      <li><p>在對話裡描述任務與頻率，確認內容後按 <b>Schedule</b>。</p><p>舊版在側邊欄<b>排程任務（Scheduled）→ 新增任務（New task）</b>建立。</p></li>
      <li>指定任務名稱、資料來源、頻率、時間與時區、輸出格式、模型及核准方式。</li>
      <li><p>先建立一個手動或單次試跑，用測試資料核對輸出、活動紀錄與時區 Asia/Taipei。</p><p>再改成需要的頻率。</p></li>
      <li>回排程任務查看執行紀錄和下次執行時間；可編輯、暫停、恢復、刪除或立即執行。</li>
    </ol>
    <h3 id="ch12-s3" class="heading-2">3. 實作｜每週行政週報草稿</h3>
    <PromptBox :text="prompt1" />
    <h3 id="ch12-s4" class="heading-2">4. 關機時會執行嗎？</h3>
    <p>雲端排程可在電腦關閉時執行。</p>
    <ul>
      <li>任務用到電腦裡的資料夾，又開了「需要此電腦（Require this computer）」時：電腦要醒著，Claude Desktop 要開著。</li>
      <li>連接器若要求每次核准，任務可能等待或略過該工具。</li>
    </ul>
    <p class="small">排程適用付費方案且受組織設定限制，會消耗使用額度。定期檢查失敗紀錄；不要把草稿排程當成已完成的正式作業。</p>
    <div class="v2-block">
      <h3 id="ch12-s5">排程試跑與頻率例外</h3>
      <ul>
        <li>官方手動建立介面目前列出每小時、每日、每週、平日或手動。</li>
        <li>不一定能選「每月」。沒有的話，設每週提醒，由人看是不是月結日；或到指定日期自己執行。不能說每月排程已經設好。</li>
      </ul>
      <p>失敗時查四件事：額度夠不夠、資料來源還在嗎、連接器是否在等核准、電腦有沒有睡著。修好後手動重跑一次。正式文件不准自動寄出。<a href="https://support.claude.com/en/articles/13854387" rel="noopener noreferrer" target="_blank">官方排程說明</a></p>
    </div>
    <RoleContext chapter="12" />
  </Chapter>
</template>
