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
    <p class="subtitle">選型看工作難度、可靠度與用量，不必每次使用最高規格。</p>
    <h3 id="ch2-s2" class="heading-2">1. 四種模型怎麼選？</h3>
    <p class="normal">Claude 模型依工作難度選：短通知可用 Haiku，一般行政文件用 Sonnet，複雜文件用 Sonnet 或 Opus，極難長程工作才考慮 Fable。</p>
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
    <p class="step">2. 短通知可用 Haiku＋低；一般行政文件用 Sonnet＋中；複雜文件先用 Sonnet＋高或 Opus＋中／高；極難長程工作才考慮 Fable＋高。</p>
    <p class="step">3. 選單的「預設」（Default）依模型、產品及帳號而定。不要把 API 或 Claude Code 的預設值直接套用到 Claude App 的對話。</p>
    <p class="small">思考（Thinking）與推理程度是不同設定；部分新模型固定開啟思考。同一推理程度在不同模型上的實際運算量也可能不同。可用模型與等級依方案、版本及管理員設定。</p>
    <h3 id="ch2-s6" class="heading-2">4. 選型自學練習</h3>
    <p class="normal">自學練習：用同一組虛構會議筆記，分別以 Haiku＋低和 Sonnet＋中整理待辦，比較遺漏、日期與格式。若需分析兩份制度的矛盾，改用 Sonnet＋高或 Opus，仍須逐項核對原文。</p>
    <p class="small"><a href="https://support.claude.com/en/articles/8664678" rel="noopener noreferrer" target="_blank">官方推理程度（Effort）設定說明</a></p>
    <div class="v2-block">
      <h3 id="ch2-s7">補充：模型、推理程度與思考的實際界線</h3>
      <p>依 2026/12/22 查核的 <a href="https://support.claude.com/en/articles/8664678" rel="noopener noreferrer" target="_blank">官方模型設定</a>，Haiku 5.5、Sonnet 5.6、Opus 5.6、Fable 5.2 在 Claude 介面中不能關閉 Thinking；改以可用的 Effort 控制投入。xhigh 及 Max 等級並非每個模型或帳號都有。以選單 Default 為起點。</p>
      <p>實作：選本職務同一個案例及同一份素材，分別用 Haiku／低（若可用）和 Sonnet／中。逐項記錄兩次的遺漏、數字、來源與等待時間；若低階模型已符合參考解答，不需升級。這不是固定的模型速度或額度基準測試。</p>
    </div><div class="v2-block" id="claude-model-effort"><h3 id="ch2-s8">5. 進階選型：模型 × 推理程度 × 協作</h3><p class="small">官方資料查核：2026-12-22。規格為當日版本；矩陣與派工策略是教材建議，不是官方評分。入門讀者可直接跳到本章核對方式。</p><h4 id="claude-model-api">API 規格與基本價格</h4><LabTable labelledby="claude-model-api">
      <table>
        <thead>
          <tr>
            <th scope="col">模型</th>
            <th scope="col">速度</th>
            <th scope="col">輸入／輸出（USD／百萬 Token）</th>
            <th scope="col">API 預設</th>
            <th scope="col">Code 預設</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td data-label="模型">Haiku 5.5</td>
            <td data-label="速度">最快</td>
            <td data-label="輸入／輸出（USD／百萬 Token）">$0.10 起／$0.50 起</td>
            <td data-label="API 預設">Medium</td>
            <td data-label="Code 預設">Medium</td>
          </tr>
          <tr>
            <td data-label="模型">Sonnet 5.6</td>
            <td data-label="速度">快</td>
            <td data-label="輸入／輸出（USD／百萬 Token）">$2／$10</td>
            <td data-label="API 預設">Medium</td>
            <td data-label="Code 預設">Medium</td>
          </tr>
          <tr>
            <td data-label="模型">Opus 5.6</td>
            <td data-label="速度">中等</td>
            <td data-label="輸入／輸出（USD／百萬 Token）">$4／$20</td>
            <td data-label="API 預設">Medium</td>
            <td data-label="Code 預設">Medium</td>
          </tr>
          <tr>
            <td data-label="模型">Fable 5.2</td>
            <td data-label="速度">中等</td>
            <td data-label="輸入／輸出（USD／百萬 Token）">$8／$40</td>
            <td data-label="API 預設">High</td>
            <td data-label="Code 預設">Medium</td>
          </tr>
        </tbody>
      </table>
    </LabTable><p>四款主力在 Claude API 均有 1M Token 上下文及 128K Token 最大輸出，支援文字與圖片輸入、文字輸出及工具。實際 App／Code 功能依版本與帳號。Haiku 是起價；供應商、快取、快模式及用量條件可能影響費率。Mythos 5.2 限通過 Anthropic 驗證的組織，不是訂閱選項；舊型號須查退役時間。</p><p class="small">來源：<a href="https://platform.claude.com/docs/en/models/overview" rel="noopener noreferrer" target="_blank">模型規格與價格</a>、<a href="https://platform.claude.com/docs/en/models/haiku-5-5/overview" rel="noopener noreferrer" target="_blank">Haiku 價格細節</a>、<a href="https://support.claude.com/en/articles/15425695-covered-models" rel="noopener noreferrer" target="_blank">受限模型</a>、<a href="https://platform.claude.com/docs/en/about-claude/model-deprecations" rel="noopener noreferrer" target="_blank">模型退役資訊</a>。</p><h4>App、Code 與 API 的設定差異</h4><p><strong>Claude App：</strong>在模型選單選 Effort；以選單 Default、方案及管理者限制為準。上述四款在 Claude 介面不能關閉 Thinking。</p><p><strong>Claude Code：</strong>四款預設皆為 Medium（可被設定覆寫），用 /model、/effort 檢查。最低版本：Fable 5.2 為 v2.1.321，Opus／Sonnet 5.6 為 v2.1.354；<code>haiku</code> 別名自 v2.1.293 指向 Haiku 5.5。別名因供應商及版本而異。</p><p><strong>Claude API：</strong>四款皆支援 Low、Medium、High、XHigh、Max，以 <code>output_config.effort</code> 指定。Adaptive Thinking 依任務調整思考。Opus 5.6、Sonnet 5.6、Fable 5.2 不可停用 thinking，<code>between_tools</code> 也回 400；Haiku 5.5 在 High 以下可停用。Max 不是無限輸出，思考也占 <code>max_tokens</code>；Effort 並非固定 Token 預算。</p><p class="small">來源：<a href="https://support.claude.com/en/articles/8664678-change-the-model-effort-and-thinking-settings" rel="noopener noreferrer" target="_blank">App 設定</a>、<a href="https://code.claude.com/docs/en/model-config" rel="noopener noreferrer" target="_blank">Code 模型與 Effort</a>、<a href="https://platform.claude.com/docs/en/build-with-claude/effort" rel="noopener noreferrer" target="_blank">API Effort</a>。</p><h4 id="claude-effort-matrix">模型 × Effort 建議選擇矩陣</h4><LabTable labelledby="claude-effort-matrix">
      <table>
        <thead>
          <tr>
            <th scope="col">模型</th>
            <th scope="col">Low</th>
            <th scope="col">Medium</th>
            <th scope="col">High</th>
            <th scope="col">XHigh</th>
            <th scope="col">Max</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td data-label="模型">Haiku</td>
            <td data-label="Low">分類、抽取</td>
            <td data-label="Medium">摘要、Log</td>
            <td data-label="High">較嚴格的指令</td>
            <td data-label="XHigh">先比較 Sonnet</td>
            <td data-label="Max">先比較 Sonnet</td>
          </tr>
          <tr>
            <td data-label="模型">Sonnet</td>
            <td data-label="Low">短對話</td>
            <td data-label="Medium">日常派工</td>
            <td data-label="High">需求、規格</td>
            <td data-label="XHigh">複雜局部任務</td>
            <td data-label="Max">先比較 Opus</td>
          </tr>
          <tr>
            <td data-label="模型">Opus</td>
            <td data-label="Low">短評估</td>
            <td data-label="Medium">審查、知識工作</td>
            <td data-label="High">架構設計</td>
            <td data-label="XHigh">跨模組除錯</td>
            <td data-label="Max">極難問題</td>
          </tr>
          <tr>
            <td data-label="模型">Fable</td>
            <td data-label="Low">快速難題初探</td>
            <td data-label="Medium">長程任務起點</td>
            <td data-label="High">高難度整體分析</td>
            <td data-label="XHigh">長程工程難題</td>
            <td data-label="Max">少數能力上限測試</td>
          </tr>
        </tbody>
      </table>
    </LabTable><p>Low 優先效率；Medium 適合明確日常任務；High 增加分析與驗證；XHigh 適合艱難長程工作；Max 保留給收益明確的少數難題。五個名稱在不同模型上不代表相同運算量。提高模型等級、改善指令與提高 Effort 都值得比較。</p><h4 id="claude-effort-benchmarks">前代模型官方測試（不是通用排名）</h4><LabTable labelledby="claude-effort-benchmarks">
      <table>
        <thead>
          <tr>
            <th scope="col">測試／發布日</th>
            <th scope="col">模型／Effort</th>
            <th scope="col">成績</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td data-label="測試／發布日">FrontierCode 2.0／2026-11-09</td>
            <td data-label="模型／Effort">Fable 5.2／XHigh</td>
            <td data-label="成績">49.1%</td>
          </tr>
          <tr>
            <td data-label="測試／發布日">FrontierCode 2.0／2026-11-09</td>
            <td data-label="模型／Effort">Fable 5.2／High</td>
            <td data-label="成績">45.3%</td>
          </tr>
          <tr>
            <td data-label="測試／發布日">FrontierCode 2.0／2026-11-09</td>
            <td data-label="模型／Effort">Opus 5.5／Max</td>
            <td data-label="成績">45.5%</td>
          </tr>
          <tr>
            <td data-label="測試／發布日">CursorBench／2026-09-22</td>
            <td data-label="模型／Effort">Opus 5.5／Medium</td>
            <td data-label="成績">52.5%</td>
          </tr>
          <tr>
            <td data-label="測試／發布日">CursorBench／2026-09-22</td>
            <td data-label="模型／Effort">Fable 5.1／Max</td>
            <td data-label="成績">51.8%</td>
          </tr>
          <tr>
            <td data-label="測試／發布日">CursorBench／2026-09-22</td>
            <td data-label="模型／Effort">Opus 5／Max</td>
            <td data-label="成績">46.6%</td>
          </tr>
        </tbody>
      </table>
    </LabTable><p>FrontierCode 2.0 衡量程式變更是否達維護者合併標準；官方報告中 Fable 5.2 High 與 Opus 5.5 Max 得分接近，前者每題約一半成本。CursorBench 評估多檔案工程題；Opus 5.5 Medium 在該測試優於較早的 Fable 5.1 Max。兩個測試不可混成同一排名，也不等同專案成功率或訂閱額度。缺少同條件數據時，不宣稱 Sonnet Max 與 Opus Medium 的固定勝負。</p><p class="small">來源：<a href="https://www.anthropic.com/claude-fable-and-mythos-5-2" rel="noopener noreferrer" target="_blank">Fable 5.2 發布報告</a>、<a href="https://www.anthropic.com/claude-opus-5-5" rel="noopener noreferrer" target="_blank">Opus 5.5 發布報告</a>。</p><h4>訂閱與 API 費用不要混算</h4><p>API 依 Token 及適用費率計價；App 與 Code 訂閱用量依方案、工作負載及帳號限制。Fable 不含在 Pro／標準 Team 方案額度，走 Usage Credits；Max、Ultra、進階席次可用既有每週額度最多 50%（非額外增加）。上市優惠在 Pro／標準 Team 已於 2026-11-16 結束。組織限制另查。其他模型的實際可選清單以帳號選單及管理政策為準。</p><p class="small">來源：<a href="https://support.claude.com/en/articles/15424964-claude-fable-models-on-your-plan" rel="noopener noreferrer" target="_blank">Fable 方案用量</a>、<a href="https://support.claude.com/en/articles/17506494-claude-fable-5-2-launch-offers" rel="noopener noreferrer" target="_blank">上市優惠規則</a>。</p><h4>Ultracode 是協作，不是第六個 Effort</h4><p>Claude Code 可針對實質工作編排動態 workflow，代理數量及分工依任務而定。v2.1.284 起能分開調整 Ultracode 與 Effort；停用 workflows 或模型不支援 XHigh 時不可用。CLI 的 <code>--effort ultracode</code> 是特殊捷徑，v2.1.203 起同時要求 XHigh 與 Ultracode，可能受設定上限限制。</p><pre><code>claude --model sonnet --effort medium
claude --model sonnet --effort high
claude --model opus --effort medium
claude --model opus --effort high
claude --model opus --effort ultracode</code></pre><p>工作階段中用 <code>/effort ultracode</code> 或 <code>/effort ultracode off</code> 切換協作，新版也可用 <code>/effort</code> 選單切換。執行前確認版本、模型與權限；多代理不等於自動批准或更高權限。指令為文件核對，未實機執行。</p><p class="small">來源：<a href="https://code.claude.com/docs/en/model-config#adjust-effort-level" rel="noopener noreferrer" target="_blank">Code Effort 與 Ultracode 官方說明</a>。</p><h4 id="claude-dispatch-matrix">工程團隊調度範例（非產品內建分工）</h4><LabTable labelledby="claude-dispatch-matrix">
      <table>
        <thead>
          <tr>
            <th scope="col">任務</th>
            <th scope="col">模型／Effort</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td data-label="任務">日常對話、Dispatcher</td>
            <td data-label="模型／Effort">Sonnet／Medium</td>
          </tr>
          <tr>
            <td data-label="任務">PM、SA、UI/UX、OpenSpec、Execution Brief</td>
            <td data-label="模型／Effort">Sonnet／High</td>
          </tr>
          <tr>
            <td data-label="任務">規格與 PR Code Review</td>
            <td data-label="模型／Effort">Opus／Medium</td>
          </tr>
          <tr>
            <td data-label="任務">架構與重大技術決策</td>
            <td data-label="模型／Effort">Opus／High</td>
          </tr>
          <tr>
            <td data-label="任務">跨模組重構、疑難除錯</td>
            <td data-label="模型／Effort">Opus／XHigh</td>
          </tr>
          <tr>
            <td data-label="任務">大型可拆解工程</td>
            <td data-label="模型／Effort">Opus／XHigh + Ultracode（須支援）</td>
          </tr>
          <tr>
            <td data-label="任務">極難分析</td>
            <td data-label="模型／Effort">Fable／High（確認費用與權限）</td>
          </tr>
          <tr>
            <td data-label="任務">Log、摘要、輕量子任務</td>
            <td data-label="模型／Effort">Haiku／Medium</td>
          </tr>
          <tr>
            <td data-label="任務">程式實作、測試、PR</td>
            <td data-label="模型／Effort">Codex／依任務複雜度（另一套工具）</td>
          </tr>
        </tbody>
      </table>
    </LabTable><p><strong>調度升級順序：</strong>Sonnet Medium → Sonnet High → Opus Medium → Opus High → Opus XHigh → Fable High。這是節約用量的建議路徑，不是絕對能力排名。官方建議多數工作從 Opus 5.6 開始；團隊若另有 Codex 執行者，可先採上述 Sonnet 派工策略。</p><p>選一件虛構文件比較或小型工程任務，固定素材、需求、工具權限及驗收標準。用兩種配置記錄通過條件、錯誤、返工、時間及實際用量，選達標的最低成本配置。未達標先釐清需求或補證據，必要時升級；大型任務拆為可驗收子項，保留人工審查與核准。此為建議練習，非已執行實測。</p></div><RoleContext chapter="2" />
  </Chapter>
</template>
