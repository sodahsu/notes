<script setup>
import FlowMap from '../../components/FlowMap.vue';
import Accordion from '../../components/Accordion.vue';
</script>
<template>
<p>GPT-6 Luna 是小型、快速的模型，適合範圍清楚的小任務。UltraCode 是一種做法：把工作拆開，讓多個 AI 同時做，再整合結果。這樣可能比較快，但不保證更準確。</p>
<div class="note"><strong>別混淆：</strong>UltraCode 不是新模型，也不是官方的 Ultra 功能。Luna 不支援 Ultra，能力也不等於 Astra。</div>
<h3 id="luna-tasks">哪些任務適合先交給 Luna？</h3><p>先問三件事：要做什麼清楚嗎？只改一小塊嗎？做完看得出對錯嗎？</p><div class="flow"><div><strong>✓ 適合｜清楚、範圍小、好檢查</strong><p>整理文件、比對規格差異、批次改樣式、準備測試資料。</p></div><div><strong>△ 先拆小再給｜做完要檢查</strong><p>要改好幾個檔案的功能、小範圍的錯誤修正。</p></div><div><strong>× 不要只交給它｜高風險、牽涉整套系統</strong><p>系統架構、大規模改寫、找複雜錯誤的原因、資安審查與核准。</p></div></div>
<h3 id="luna-fleet">派工配置：Sol 拆解、Luna 執行、Sol 審查</h3><FlowMap label="拆解：Sol High。執行：Luna × UltraCode，幾個 Luna 同時做不同的小任務，不改同一份檔案。審查：Sol High，檢查成果並決定過不過" from="拆解|Sol High" :items="['執行|Luna','執行|Luna','執行|Luna']" to="審查|Sol High" /><div class="note"><strong>什麼時候該停：</strong>需求不清楚、影響到其他部分，或一直檢查不過，就先停手，交回 Sol 判斷；必要時再請 Astra 深入分析。</div>
<h3 id="luna-rules">何時值得開 UltraCode，怎麼證明划算？</h3><div class="flow"><div><strong>能拆分</strong><p>每件事可以分開做，不用等別件做完。</p></div><div><strong>能控制</strong><p>先限制幾個 AI 同時做、能改哪些檔案、最多用多少額度。</p></div><div><strong>能驗收</strong><p>做完看得出來對不對。</p></div></div><p>三項都符合才值得。只有一件簡單的事，交給一個 AI 通常更快。</p><Accordion title="怎麼證明划算：四個指標與第一次試用方法"><div class="table-wrap" tabindex="0" role="region" aria-label="UltraCode 成本驗證指標"><span class="table-scroll-hint">← 左右滑動查看表格 →</span><table><thead><tr><th>指標</th><th>看什麼</th></tr></thead><tbody><tr><td data-label="指標">首次通過率</td><td data-label="看什麼">首次驗收是否成功</td></tr><tr><td data-label="指標">重工次數</td><td data-label="看什麼">修改與修正的輪數</td></tr><tr><td data-label="指標">端到端耗時</td><td data-label="看什麼">含排隊、編排與審查</td></tr><tr><td data-label="指標">總額度消耗</td><td data-label="看什麼">含全部代理及重試</td></tr></tbody></table></div><p>第一次試用可選同一批小任務，分別使用 Luna × UltraCode 與 Sol Medium。比較驗收結果、重做次數、總時間及額度；品質沒有下降且總成本較低，才擴大使用。</p></Accordion>
</template>
