<script setup>
import Chapter from './Chapter.vue';
import LabTable from './LabTable.vue';
import RoleContext from './RoleContext.vue';
import ScreenGuide from './ScreenGuide.vue';

const steps03 = [
  '選模型：日常使用 Sonnet',
  '選「努力程度」：先用「預設」，簡單任務可用「低／中」',
];
</script>

<template>
  <Chapter
    id="ch2"
    num="02"
    stage="初階"
    title="選擇模型與推理程度"
    check="能按工作難度選擇模型與推理程度，說明各模型的限制，並核對輸出。"
  >
    <ScreenGuide no="03" title="模型與推理程度" :steps="steps03" href="https://support.claude.com/en/articles/8664678-change-the-model-effort-and-thinking-settings" />
    <span id="frame-title"></span>
    <h3 id="ch2-s2" class="heading-2">1. 四種模型怎麼選？</h3>
    <p class="normal">依工作難度選：</p>
    <ul>
      <li>短通知用 Haiku（低）。</li>
      <li>一般行政文件用 Sonnet（中）。</li>
      <li>複雜文件用 Sonnet（高），或 Opus（中或高）。</li>
      <li>極難的長程工作才考慮 Fable（高）。</li>
    </ul>
    <LabTable labelledby="ch2-s2">
      <table class="model-comparison">
        <thead>
          <tr>
            <th scope="col">模型／用量</th>
            <th scope="col">主要優勢</th>
            <th scope="col">適合的行政工作</th>
            <th scope="col">限制／不適合的工作</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td data-label="模型／用量">Haiku 5.5 ｜ 用量：<br class="max-md:hidden" />低</td>
            <td data-label="主要優勢">最快；適合大量、規則明確的資料。</td>
            <td data-label="適合的行政工作">短翻譯、錯字、分類、擷取欄位、短摘要。</td>
            <td data-label="限制／不適合的工作">複雜推理易漏細節；不宜獨自審合約或做長任務。</td>
          </tr>
          <tr>
            <td data-label="模型／用量">Sonnet 5.6 ｜ 用量：<br class="max-md:hidden" />中</td>
            <td data-label="主要優勢">品質、速度、用量平衡；日常主力。</td>
            <td data-label="適合的行政工作">Email、公告、會議紀錄、一般 Excel、文件及簡報草稿。</td>
            <td data-label="限制／不適合的工作">例外很多或要大量交叉比對文件時，可能漏掉項目；這時要升級模型或人工核對。</td>
          </tr>
          <tr>
            <td data-label="模型／用量">Opus 5.6 ｜ 用量：<br class="max-md:hidden" />高</td>
            <td data-label="主要優勢">判斷、規劃、多步驟推理較強。</td>
            <td data-label="適合的行政工作">採購方案比對、制度草案、複雜報表及交辦的多步驟任務。</td>
            <td data-label="限制／不適合的工作">較耗額度；簡單通知不值得，也不能取代專業審查。</td>
          </tr>
          <tr>
            <td data-label="模型／用量">Fable 5.2 ｜ 用量：<br class="max-md:hidden" />很高</td>
            <td data-label="主要優勢">開放式難題、深度研究、長程代理工作。</td>
            <td data-label="適合的行政工作">大型研究、跨部門流程規劃、複雜多步驟分析。</td>
            <td data-label="限制／不適合的工作">用量最高，部分方案另有限額或點數；一般文書不必用。</td>
          </tr>
        </tbody>
      </table>
    </LabTable>
    <p class="normal">官方建議一般知識工作從 Opus 開始。依工作難度及結果品質選擇，不是模型越貴越好。用量是相對值。</p>
    <h3 id="ch2-s3" class="heading-2">所有模型共同的能力界線</h3>
    <p class="normal">它的回答、金額、日期、法律和合約解讀都可能錯。請回去查原文，再交給負責的人核准。</p>
    <p class="normal">沒給附件、搜尋或連接器，它就拿不到最新資訊和公司資料。選較強模型、調高推理程度也不會增加權限。</p>
    <p class="normal">它看得懂你上傳的圖，但不能直接生成照片或插畫。它可以做圖表、SVG、HTML 和辦公檔案，實際要看帳號開放哪些功能。</p>
    <p class="normal">定時或很長的工作，要用交辦、Code 或排程，也需要額度和授權。它不一定做得完，做完要自己檢查。</p>
    <p class="small"><a href="https://academy.claude.com/zh-TW/tutorials/choosing-a-claude-model-for-work" rel="noopener noreferrer" target="_blank">官方模型比較</a></p>
    <p class="small"><a href="https://support.claude.com/en/articles/9002504" rel="noopener noreferrer" target="_blank">官方圖片能力說明</a></p>
    <h3 id="ch2-s4" class="heading-2">2. 推理程度（Effort）是什麼？</h3>
    <p class="normal">模型決定能力上限；推理程度決定投入多少思考。調得越高，回答越慢，也越耗額度。</p>
    <LabTable labelledby="ch2-s4">
      <table>
        <thead>
          <tr>
            <th scope="col">等級</th>
            <th scope="col">適合的工作／取捨</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td data-label="等級">低（Low）</td>
            <td data-label="適合的工作／取捨">短通知、錯字、分類；省量，但可能略過細節。</td>
          </tr>
          <tr>
            <td data-label="等級">中（Medium）</td>
            <td data-label="適合的工作／取捨">一般文書、會議紀錄；新人從這裡開始。</td>
          </tr>
          <tr>
            <td data-label="等級">高（High）</td>
            <td data-label="適合的工作／取捨">跨文件差異、複雜報表、流程規劃。</td>
          </tr>
          <tr>
            <td data-label="等級">超高（Extra High／xhigh）</td>
            <td data-label="適合的工作／取捨">困難的長程交辦或 Code；高不夠才用。</td>
          </tr>
          <tr>
            <td data-label="等級">最高（Max）</td>
            <td data-label="適合的工作／取捨">極少數最難任務；更慢更耗，提升不一定明顯。</td>
          </tr>
        </tbody>
      </table>
    </LabTable>
    <p class="normal">在輸入框旁的模型選單選「努力程度」（即推理程度，Effort）。「預設」（Default）實際是哪一級，要看模型和帳號；API、Claude Code 的預設值不能套用到這裡。</p>
    <p class="small">Claude App 裡 Haiku 5.5、Sonnet 5.6、Opus 5.6、Fable 5.2 關不掉 Thinking（思考），想調整請改推理程度。2026/12/22 查<a href="https://support.claude.com/en/articles/8664678" rel="noopener noreferrer" target="_blank">官方模型設定</a>。</p>
    <p class="small">同一級在不同模型的運算量可能不同。能不能選 xhigh、Max，以及有哪些模型可選，要看方案、版本和管理員設定。</p>
    <h3 id="ch2-s6" class="heading-2">3. 選型自學練習</h3>
    <p class="normal">拿你職務的同一個案例做兩次：一次用 Haiku／低（有的話），一次用 Sonnet／中。需求、權限和驗收標準都不變。</p>
    <p class="normal">記下兩次的漏項、數字和來源錯誤、改了幾次、花了多少時間和用量。最後選達標且成本最低的。</p>
    <p class="normal">要找兩份制度互相矛盾的地方，用 Sonnet＋高或 Opus，再逐項核對原文。</p>
    <p class="normal">結果不達標時，先把需求講清楚或補資料，還不行才升級模型。大工作拆成小份，每一份都由人審查核准。</p>
    <p class="small"><a href="https://support.claude.com/en/articles/8664678" rel="noopener noreferrer" target="_blank">官方推理程度（Effort）設定說明</a></p>
    <p class="small">給 IT 與工程人員：<a href="#claude-model-effort">API 規格、跑分、Claude Code 指令與工程分工（第 16 章）</a></p><RoleContext chapter="2" />
  </Chapter>
</template>
