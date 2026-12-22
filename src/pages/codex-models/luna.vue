<script setup>
import FlowMap from '../../components/FlowMap.vue';
import Accordion from '../../components/Accordion.vue';
import Icon from '../../components/Icon.vue';
</script>
<template>
<p>GPT-6 Luna 小而快，適合清楚的小任務。UltraCode 是一種做法：拆開工作、多個 AI 同時做再整合，可能比較快，但不保證更準確。</p>
<div class="note"><strong>別混淆：</strong>UltraCode 不是新模型，也不是官方的 Ultra 功能。Luna 不支援 Ultra，能力也不等於 Astra。</div>
<h3 id="luna-tasks">哪些任務適合先交給 Luna？</h3><p>先問：清楚嗎？範圍小嗎？看得出對錯嗎？</p><div class="flow"><div><Icon name="check" /><strong>適合</strong><p>整理文件、比對規格、批次改樣式、備測試資料。</p></div><div><Icon name="search" /><strong>先拆小｜做完要檢查</strong><p>跨多檔的功能、小範圍修錯。</p></div><div><Icon name="stop" /><strong>不要只交給它</strong><p>系統架構、大規模改寫、複雜除錯、資安審查與核准。</p></div></div>
<h3 id="luna-fleet">派工配置：Sol 拆解、Luna 執行、Sol 審查</h3><FlowMap label="拆解：Sol High。執行：Luna × UltraCode，幾個 Luna 同時做不同的小任務，不改同一份檔案。審查：Sol High，檢查成果並決定過不過" from="拆解|Sol High" :items="['執行|Luna','執行|Luna','執行|Luna']" to="審查|Sol High" /><div class="note"><strong>什麼時候該停：</strong>需求不清楚、波及其他部分或一直檢查不過，就停手交回 Sol；必要時請 Astra。</div>
<h3 id="luna-rules">何時值得開 UltraCode，怎麼證明划算？</h3><div class="flow"><div><strong>能拆分</strong><p>每件事能分開做，不用互等。</p></div><div><strong>能控制</strong><p>限制 AI 數量、可改檔案與額度。</p></div><div><strong>能驗收</strong><p>做完看得出來對不對。</p></div></div><p>三項都符合才值得；簡單的事交給一個 AI 通常更快。</p><Accordion title="怎麼證明划算：四個指標與第一次試用方法"><div class="table-wrap" tabindex="0" role="region" aria-label="UltraCode 成本驗證指標"><span class="table-scroll-hint">← 左右滑動查看表格 →</span><table><thead><tr><th>指標</th><th>看什麼</th></tr></thead><tbody><tr><td data-label="指標">首次通過率</td><td data-label="看什麼">首次驗收是否成功</td></tr><tr><td data-label="指標">重工次數</td><td data-label="看什麼">修改與修正的輪數</td></tr><tr><td data-label="指標">端到端耗時</td><td data-label="看什麼">含排隊、編排與審查</td></tr><tr><td data-label="指標">總額度消耗</td><td data-label="看什麼">含全部代理及重試</td></tr></tbody></table></div><p>第一次試用可選同一批小任務，分別使用 Luna × UltraCode 與 Sol Medium。比較驗收結果、重做次數、總時間及額度；品質沒有下降且總成本較低，才擴大使用。</p></Accordion>
</template>
