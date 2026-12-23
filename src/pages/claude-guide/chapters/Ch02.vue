<script setup>
import Chapter from './Chapter.vue';
import LabTable from './LabTable.vue';
import RoleContext from './RoleContext.vue';
import ScreenGuide from './ScreenGuide.vue';

const steps03 = [
  '選模型：日常使用 Sonnet',
  '選 努力程度：先 預設，簡單任務可用 低 / 中',
];
</script>

<template>
  <Chapter
    id="ch2"
    num="02"
    stage="初階"
    title="選擇模型與推理程度"
    check="能按工作難度選擇模型與推理程度，說明各模型的限制，並核對輸出。"
  ><div class="frame-table lab-table" role="region" tabindex="0" aria-labelledby="frame-title"><span class="table-scroll-hint" aria-hidden="true">← 左右滑動查看表格 →</span><h3 id="frame-title">模型、推理、協作：三件不同的事</h3><table aria-label="模型、推理、協作：三件不同的事"><thead>
      <tr>
        <th scope="col">模型</th>
        <th scope="col">推理</th>
        <th scope="col">協作</th>
      </tr>
    </thead><tbody>
      <tr>
        <td data-label="模型">行政日常以 Sonnet 為主；官方一般知識工作建議可從 Opus 開始。依工作難度及結果品質選擇，不是模型越貴越好。</td>
        <td data-label="推理">模型決定能力上限；推理程度決定投入多少思考。較高等級通常更慢、耗額度，並不會新增工具權限，也不保證正確。</td>
        <td data-label="協作">提問適合由你逐輪引導；交辦適合需要跨步驟或工具的完整工作。如果工作需要獨立分工，可要求 Claude 在功能支援時使用子代理人；由主代理人彙整結果。</td>
      </tr>
    </tbody></table></div><p class="path"><strong>介面對照</strong> 輸入框 → 模型選單 → 努力程度（Effort）</p>
    <ScreenGuide no="03" title="模型與推理程度" :steps="steps03" href="https://support.claude.com/en/articles/8664678-change-the-model-effort-and-thinking-settings" />
    <h3 id="ch2-s2" class="heading-2">1. 四種模型怎麼選？</h3>
    <p class="normal">Claude 模型依工作難度選：短通知用 Haiku（低），一般行政文件用 Sonnet（中），複雜文件用 Sonnet（高）或 Opus（中／高），極難的長程工作才考慮 Fable（高）；括號是推理程度。</p>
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
    <p class="normal">行政日常以 Sonnet 為主；官方一般知識工作建議可從 Opus 開始。依工作難度及結果品質選擇，不是模型越貴越好。用量為相對比較，實際消耗受任務、附件、推理程度及方案影響。</p>
    <h3 id="ch2-s3" class="heading-2">所有模型共同的能力界線</h3>
    <p class="normal">事實與判斷：不能保證回答、金額、日期、法律或合約解讀正確；須查原文及經權責人員核准。</p>
    <p class="normal">資料與工具：沒有授權、附件、搜尋或連接器，就不能取得相應的最新資訊或公司資料；選較強模型也不會增加權限。</p>
    <p class="normal">圖片與檔案：可理解上傳圖片；不能像專用生圖工具直接產生照片或插畫。可用工具製作圖表、SVG、HTML 及辦公檔案，依功能開放情況而定。</p>
    <p class="normal">自主工作：模型本身不會定時執行，也不能保證長程任務完成；須使用適當的交辦、Code 或排程功能、可用額度及授權，並檢查結果。</p>
    <p class="small"><a href="https://academy.claude.com/zh-TW/tutorials/choosing-a-claude-model-for-work" rel="noopener noreferrer" target="_blank">官方模型比較</a></p>
    <p class="small"><a href="https://support.claude.com/en/articles/9002504" rel="noopener noreferrer" target="_blank">官方圖片能力說明</a></p>
    <h3 id="ch2-s4" class="heading-2">2. 推理程度（Effort）是什麼？</h3>
    <p class="normal">模型決定能力上限；推理程度決定投入多少思考。較高等級通常更慢、耗額度，並不會新增工具權限，也不保證正確。</p>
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
    <h3 id="ch2-s5" class="heading-2">3. 如何調整與節省使用額度</h3>
    <p class="step">1. 在輸入框旁開啟模型選單，選擇模型，再開啟「努力程度」（即推理程度，Effort）。</p>
    <p class="step">2. 選單的「預設」（Default）依模型、產品及帳號而定。不要把 API 或 Claude Code 的預設值直接套用到 Claude App 的對話。</p>
    <p class="small">思考（Thinking）與推理程度是不同設定；部分新模型固定開啟思考。同一推理程度在不同模型上的實際運算量也可能不同。可用模型與等級依方案、版本及管理員設定。</p>
    <h3 id="ch2-s6" class="heading-2">4. 選型自學練習</h3>
    <p class="normal">實作：選本職務同一個案例及同一份素材，分別用 Haiku／低（若可用）和 Sonnet／中。逐項記錄兩次的遺漏、數字、來源與等待時間；若低階模型已符合參考解答，不需升級。</p>
    <p class="normal">若需分析兩份制度的矛盾，改用 Sonnet＋高或 Opus，仍須逐項核對原文。</p>
    <p class="normal">選一件虛構任務，固定素材、需求、工具權限與驗收標準，用兩種配置做，記下錯誤、返工、時間與用量，選達標且成本最低的。未達標先釐清需求或補證據，必要時升級；大型任務拆小，保留人工審查與核准。</p>
    <p class="small"><a href="https://support.claude.com/en/articles/8664678" rel="noopener noreferrer" target="_blank">官方推理程度（Effort）設定說明</a></p>
    <div class="v2-block">
      <h3 id="ch2-s7">補充：模型、推理程度與思考的實際界線</h3>
      <p>依 2026/12/22 查核的 <a href="https://support.claude.com/en/articles/8664678" rel="noopener noreferrer" target="_blank">官方模型設定</a>，Haiku 5.5、Sonnet 5.6、Opus 5.6、Fable 5.2 在 Claude 介面中不能關閉 Thinking；改以可用的 Effort 控制投入。xhigh 及 Max 等級並非每個模型或帳號都有。以選單 Default 為起點。</p>
    </div><p class="small">給 IT 與工程人員：<a href="#claude-model-effort">API 規格、跑分、Claude Code 指令與工程分工（第 16 章）</a></p><RoleContext chapter="2" />
  </Chapter>
</template>
