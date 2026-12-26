<script setup>
import Chapter from './Chapter.vue';
import ChapterGrid from '../ChapterGrid.vue';
import ChapterPic from '../ChapterPic.vue';
import LabTable from './LabTable.vue';
import Ch16Pic from '../art/Ch16Pic.vue';
</script>

<template>
  <Chapter
    id="ch16"
    num="16"
    stage="參考"
    title="官方操作參考與速查"
  >
    <p class="subtitle">介面和權限會變，以官方文件和帳號畫面為準。</p>
    <ChapterGrid kind="picFirst">
      <ChapterPic small><Ch16Pic /></ChapterPic>
      <div>
        <h3 id="ch16-s1" class="heading-2">1. 官方操作參考</h3>
        <ChapterGrid kind="links" tag="ul">
          <li><a class="flex min-h-11 items-center" href="https://claude.com/download" rel="noopener noreferrer" target="_blank">Claude 下載</a></li>
          <li><a class="flex min-h-11 items-center" href="https://support.claude.com/zh-TW/articles/10065433" rel="noopener noreferrer" target="_blank">安裝桌面版（繁中）</a></li>
          <li><a class="flex min-h-11 items-center" href="https://support.claude.com/en/articles/8241126" rel="noopener noreferrer" target="_blank">附件上傳</a></li>
          <li><a class="flex min-h-11 items-center" href="https://support.claude.com/en/articles/9519177" rel="noopener noreferrer" target="_blank">建立專案</a></li>
          <li><a class="flex min-h-11 items-center" href="https://support.claude.com/en/articles/12111783" rel="noopener noreferrer" target="_blank">檔案建立</a></li>
          <li><a class="flex min-h-11 items-center" href="https://support.claude.com/en/articles/10684626" rel="noopener noreferrer" target="_blank">網路搜尋</a></li>
          <li><a class="flex min-h-11 items-center" href="https://support.claude.com/en/articles/8664678" rel="noopener noreferrer" target="_blank">模型、推理程度與思考</a></li>
          <li><a class="flex min-h-11 items-center" href="https://support.claude.com/en/articles/13345190" rel="noopener noreferrer" target="_blank">交辦工作（Cowork）入門</a></li>
          <li><a class="flex min-h-11 items-center" href="https://code.claude.com/docs/en/desktop-quickstart" rel="noopener noreferrer" target="_blank">Claude Code 桌面版入門</a></li>
          <li><a class="flex min-h-11 items-center" href="https://code.claude.com/docs/en/model-config" rel="noopener noreferrer" target="_blank">Claude Code 模型與推理</a></li>
          <li><a class="flex min-h-11 items-center" href="https://support.claude.com/en/articles/10769299" rel="noopener noreferrer" target="_blank">語言設定</a></li>
          <li><a class="flex min-h-11 items-center" href="https://support.claude.com/en/articles/11647753" rel="noopener noreferrer" target="_blank">使用額度</a></li>
          <li><a class="flex min-h-11 items-center" href="https://support.claude.com/en/articles/12512180" rel="noopener noreferrer" target="_blank">使用技能</a></li>
          <li><a class="flex min-h-11 items-center" href="https://support.claude.com/en/articles/12512198" rel="noopener noreferrer" target="_blank">自訂技能</a></li>
          <li><a class="flex min-h-11 items-center" href="https://support.claude.com/en/articles/13837440" rel="noopener noreferrer" target="_blank">外掛與子代理人</a></li>
          <li><a class="flex min-h-11 items-center" href="https://support.claude.com/en/articles/13854387" rel="noopener noreferrer" target="_blank">排程任務</a></li>
        </ChapterGrid>
      </div>
    </ChapterGrid>
    <h3 id="ch16-s2" class="heading-2">2. 行政新人速查</h3>
    <LabTable labelledby="ch16-s2">
      <table>
        <thead>
          <tr>
            <th scope="col">我要做什麼</th>
            <th scope="col">建議使用</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td data-label="我要做什麼">寫通知、會議紀錄、摘要</td>
            <td data-label="建議使用">聊天＋Sonnet／中</td>
          </tr>
          <tr>
            <td data-label="我要做什麼">翻譯、簡單修正</td>
            <td data-label="建議使用">聊天＋Haiku／低或中</td>
          </tr>
          <tr>
            <td data-label="我要做什麼">比對多份複雜文件</td>
            <td data-label="建議使用">聊天＋Sonnet／高；必要時 Opus</td>
          </tr>
          <tr>
            <td data-label="我要做什麼">處理多份檔案並交付報表</td>
            <td data-label="建議使用">交辦＋手動核准，先確認計畫與資料權限</td>
          </tr>
        </tbody>
      </table>
    </LabTable>
    <p class="small">查核：2026/12/12；資料核對：2026/12/01。中文名稱對照桌面版與官方繁中教學，部分按鈕仍是英文。</p>
    <div class="v2-block">
      <h3 id="ch16-s3">查核範圍</h3>
      <p><a href="https://support.claude.com/en/articles/16761823" rel="noopener noreferrer" target="_blank">新版整合介面</a> · <a href="https://support.claude.com/en/articles/8664678" rel="noopener noreferrer" target="_blank">模型設定</a> · <a href="https://support.claude.com/en/articles/11647753" rel="noopener noreferrer" target="_blank">額度與長度</a></p>
    </div>
<div class="v2-block" id="claude-model-effort"><h3 id="ch2-s8">給 IT 與工程人員：API 規格、跑分、Claude Code 指令與工程分工</h3><p class="small">官方資料查核：2026-12-22。矩陣與派工是教材建議，不是官方評分。</p><h4 id="claude-model-api">API 規格與基本價格</h4><LabTable labelledby="claude-model-api">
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
    </LabTable><ul>
      <li>四款在 Claude API 都是 1M Token 上下文、128K 最大輸出，可以輸入文字與圖片，也能用工具。App 和 Code 實際能用什麼，要看版本與帳號。</li>
      <li>Haiku 列的是起價；供應商、快取、快模式和用量條件，都可能影響實際費率。</li>
      <li>Mythos 5.2 只開放給通過 Anthropic 驗證的組織，不是訂閱方案的選項。</li>
      <li>還在用舊型號的話，要查它的退役時間。</li>
    </ul><p class="small">來源：<a href="https://platform.claude.com/docs/en/models/overview" rel="noopener noreferrer" target="_blank">模型規格與價格</a>、<a href="https://platform.claude.com/docs/en/models/haiku-5-5/overview" rel="noopener noreferrer" target="_blank">Haiku 價格細節</a>、<a href="https://support.claude.com/en/articles/15425695-covered-models" rel="noopener noreferrer" target="_blank">受限模型</a>、<a href="https://platform.claude.com/docs/en/about-claude/model-deprecations" rel="noopener noreferrer" target="_blank">模型退役資訊</a>。</p><h4>Code 與 API 的設定差異</h4><ul>
      <li><strong>Claude Code：</strong>四款預設都是 Medium，但可能被設定覆寫；用 /model、/effort 檢查。</li>
      <li><b>最低版本：</b>Fable 5.2 為 v2.1.321，Opus／Sonnet 5.6 為 v2.1.354。</li>
      <li><code>haiku</code> 別名自 v2.1.293 指向 Haiku 5.5。別名因供應商及版本而異。</li>
    </ul><p><strong>Claude API：</strong>四款皆支援 Low、Medium、High、XHigh、Max，以 <code>output_config.effort</code> 指定。</p>
    <ul>
      <li>Adaptive Thinking 會依任務調整思考量。</li>
      <li>Opus 5.6、Sonnet 5.6、Fable 5.2 不可停用 thinking，設 <code>between_tools</code> 也會回 400；Haiku 5.5 在 High 以下可停用。</li>
      <li>Max 不代表能無限輸出，思考也算在 <code>max_tokens</code> 裡；Effort 也不是固定的 Token 預算。</li>
    </ul><p class="small">來源：<a href="https://support.claude.com/en/articles/8664678-change-the-model-effort-and-thinking-settings" rel="noopener noreferrer" target="_blank">App 設定</a>、<a href="https://code.claude.com/docs/en/model-config" rel="noopener noreferrer" target="_blank">Code 模型與 Effort</a>、<a href="https://platform.claude.com/docs/en/build-with-claude/effort" rel="noopener noreferrer" target="_blank">API Effort</a>。</p><h4 id="claude-effort-matrix">模型 × Effort 建議選擇矩陣</h4><LabTable labelledby="claude-effort-matrix">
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
    </LabTable><p>想要更好的結果，換高一級模型、改善指令、提高 Effort，都值得比較。</p><h4 id="claude-effort-benchmarks">前代模型官方測試（不是通用排名）</h4><LabTable labelledby="claude-effort-benchmarks">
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
    </LabTable><ul>
      <li>FrontierCode 2.0 測程式變更能否達到合併標準。官方報告中，Fable 5.2 High 與 Opus 5.5 Max 得分接近，前者每題約一半成本。</li>
      <li>CursorBench 測多檔案工程題；Opus 5.5 Medium 在該測試優於較早的 Fable 5.1 Max。</li>
      <li>兩個測試不能混在一起排名，也不代表專案成功率或訂閱額度。沒有同條件數據時，不能說 Sonnet Max 和 Opus Medium 誰一定比較強。</li>
    </ul><p class="small">來源：<a href="https://www.anthropic.com/claude-fable-and-mythos-5-2" rel="noopener noreferrer" target="_blank">Fable 5.2 發布報告</a>、<a href="https://www.anthropic.com/claude-opus-5-5" rel="noopener noreferrer" target="_blank">Opus 5.5 發布報告</a>。</p><h4>訂閱與 API 費用不要混算</h4><ul>
      <li>API 按 Token 和適用費率計價；App 與 Code 的訂閱用量，看方案、工作量和帳號限制。</li>
      <li>Fable 不含在 Pro／標準 Team 方案額度，走 Usage Credits。</li>
      <li>Max、Ultra、進階席次可用既有每週額度最多 50%（非額外增加）。組織限制另查。</li>
    </ul><p class="small">來源：<a href="https://support.claude.com/en/articles/15424964-claude-fable-models-on-your-plan" rel="noopener noreferrer" target="_blank">Fable 方案用量</a>。</p><h4>Ultracode 是協作，不是第六個 Effort</h4><ul>
      <li>Claude Code 可針對實質工作編排動態 workflow，代理數量及分工依任務而定。</li>
      <li>v2.1.284 起能分開調整 Ultracode 與 Effort；停用 workflows 或模型不支援 XHigh 時不可用。</li>
      <li>CLI 的 <code>--effort ultracode</code> 是特殊捷徑，v2.1.203 起同時要求 XHigh 與 Ultracode，可能受設定上限限制。</li>
    </ul><pre><code>claude --model sonnet --effort medium
claude --model sonnet --effort high
claude --model opus --effort medium
claude --model opus --effort high
claude --model opus --effort ultracode</code></pre><p>工作中用 <code>/effort ultracode</code>、<code>/effort ultracode off</code> 或 <code>/effort</code> 選單切換。</p>
<p>執行前確認版本、模型與權限；多代理不等於自動批准或更高權限。這些指令只照文件核對過，沒有實機執行。</p><p class="small">來源：<a href="https://code.claude.com/docs/en/model-config#adjust-effort-level" rel="noopener noreferrer" target="_blank">Code Effort 與 Ultracode 官方說明</a>。</p><h4 id="claude-dispatch-matrix">工程團隊調度範例（非產品內建分工）</h4><LabTable labelledby="claude-dispatch-matrix">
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
    </LabTable><p><strong>調度升級順序：</strong>Sonnet Medium → Sonnet High → Opus Medium → Opus High → Opus XHigh → Fable High。</p>
    <p>這是省用量的建議，不是絕對能力排名。官方建議多數工作從 Opus 5.6 開始；如果另外有 Codex 負責執行，派工可以先用 Sonnet。</p></div>
  </Chapter>
</template>
