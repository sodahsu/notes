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
    <LabTable>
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
            <td data-label="模型／用量">Haiku 5.5 ｜ 用量：<br />低</td>
            <td data-label="主要優勢">反應最快；適合大量、規則明確的資料處理。</td>
            <td data-label="適合的行政工作">短文翻譯、錯字修正、分類、欄位擷取及簡短摘要。</td>
            <td data-label="限制／不適合的工作">複雜推理較易漏掉細節；不宜獨立審查合約或執行長程任務。</td>
          </tr>
          <tr>
            <td data-label="模型／用量">Sonnet 5.6 ｜ 用量：<br />中</td>
            <td data-label="主要優勢">兼顧品質、速度及用量；行政日常主力。</td>
            <td data-label="適合的行政工作">Email、公告、會議紀錄、一般 Excel、文件及簡報草稿。</td>
            <td data-label="限制／不適合的工作">複雜例外規則或大量文件交叉分析可能漏項；難題需升級或人工核對。</td>
          </tr>
          <tr>
            <td data-label="模型／用量">Opus 5.6 ｜ 用量：<br />高</td>
            <td data-label="主要優勢">較強的判斷、規劃及多步驟推理能力。</td>
            <td data-label="適合的行政工作">採購方案比對、制度草案、複雜報表及交辦的多步驟任務。</td>
            <td data-label="限制／不適合的工作">較耗額度；不值得拿來大量處理簡單通知，也不能取代專業審查。</td>
          </tr>
          <tr>
            <td data-label="模型／用量">Fable 5.2 ｜ 用量：<br />很高</td>
            <td data-label="主要優勢">擅長開放式難題、深度研究及長程代理工作。</td>
            <td data-label="適合的行政工作">大型研究、跨部門流程規劃、複雜多步驟分析。</td>
            <td data-label="限制／不適合的工作">用量最高，部分方案另有限額或點數；一般行政文書不必使用。</td>
          </tr>
        </tbody>
      </table>
    </LabTable>
    <p class="normal">官方建議一般知識工作可以從 Opus 開始。依工作難度及結果品質選擇，不是模型越貴越好。用量為相對比較，實際消耗受任務、附件、推理程度及方案影響。</p>
    <h3 id="ch2-s3" class="heading-2">所有模型共同的能力界線</h3>
    <p class="normal">事實與判斷：回答、金額、日期、法律和合約解讀都可能錯。查原文，再讓負責的人核准。</p>
    <p class="normal">資料與工具：沒給授權、附件、搜尋或連接器，它就拿不到最新資訊和公司資料。選較強模型、調高推理程度也不會增加權限。</p>
    <p class="normal">圖片與檔案：可理解上傳圖片；不能像專用生圖工具直接產生照片或插畫。可用工具製作圖表、SVG、HTML 及辦公檔案，依功能開放情況而定。</p>
    <p class="normal">自主工作：模型自己不會定時做事，長工作也不一定做得完。要用交辦、Code 或排程，還要有額度和授權，做完要檢查。</p>
    <p class="small"><a href="https://academy.claude.com/zh-TW/tutorials/choosing-a-claude-model-for-work" rel="noopener noreferrer" target="_blank">官方模型比較</a></p>
    <p class="small"><a href="https://support.claude.com/en/articles/9002504" rel="noopener noreferrer" target="_blank">官方圖片能力說明</a></p>
    <h3 id="ch2-s4" class="heading-2">2. 推理程度（Effort）是什麼？</h3>
    <p class="normal">模型決定能力上限；推理程度決定投入多少思考。較高等級通常更慢、耗額度。</p>
    <LabTable>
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
            <td data-label="適合的工作／取捨">短通知、錯字修正、簡單分類；快速省量，但可能略過細節與檢查。</td>
          </tr>
          <tr>
            <td data-label="等級">中（Medium）</td>
            <td data-label="適合的工作／取捨">一般文書、會議紀錄及日常資料整理；行政新人建議起點。</td>
          </tr>
          <tr>
            <td data-label="等級">高（High）</td>
            <td data-label="適合的工作／取捨">跨文件差異、複雜報表、行政流程規劃；需要較深入推理。</td>
          </tr>
          <tr>
            <td data-label="等級">超高（Extra High／xhigh）</td>
            <td data-label="適合的工作／取捨">困難的長程交辦或 Code 任務；僅在高仍不足時評估。</td>
          </tr>
          <tr>
            <td data-label="等級">最高（Max）</td>
            <td data-label="適合的工作／取捨">極少數最高難度任務；耗時與耗量更大，提升不一定明顯。</td>
          </tr>
        </tbody>
      </table>
    </LabTable>
    <p class="normal">模型選單在輸入框旁邊。「努力程度」（即推理程度，Effort）也在裡面。</p>
    <p class="normal">「預設」（Default）是哪一級，看模型、產品和帳號。API 和 Claude Code 的預設值不適用這裡。</p>
    <p class="small">有些模型在 Claude App 關不掉 Thinking（思考）：Haiku 5.5、Sonnet 5.6、Opus 5.6、Fable 5.2。想控制它花多少力氣，改推理程度。這是 2026/12/22 查的<a href="https://support.claude.com/en/articles/8664678" rel="noopener noreferrer" target="_blank">官方模型設定</a>。</p>
    <p class="small">同一級推理程度，不同模型實際花的運算量可能不同。xhigh、Max 和能選哪些模型，看方案、版本和管理員設定。先從選單的 Default 開始。</p>
    <h3 id="ch2-s6" class="heading-2">3. 選型自學練習</h3>
    <p class="normal">實作：拿本職務的同一個案例和素材，做兩次。一次用 Haiku／低（有的話），一次用 Sonnet／中。需求、工具權限和驗收標準都不變。</p>
    <p class="normal">記下漏了什麼、數字和來源對不對、改了幾次、花多少時間和用量。選達標且成本最低的。低的那個已經對得上參考解答，就不用升級。</p>
    <p class="normal">要找兩份制度的矛盾，改用 Sonnet＋高或 Opus，結果一樣逐項核對原文。</p>
    <p class="normal">結果不達標，先把需求講清楚或補資料，需要才升級。大工作拆小，每份都由人審查和核准。</p>
    <p class="small"><a href="https://support.claude.com/en/articles/8664678" rel="noopener noreferrer" target="_blank">官方推理程度（Effort）設定說明</a></p>
    <p class="small">給 IT 與工程人員：<a href="#claude-model-effort">API 規格、跑分、Claude Code 指令與工程分工（第 16 章）</a></p><RoleContext chapter="2" />
  </Chapter>
</template>
