<script setup>
import SiteLink from '../../components/SiteLink.vue';
</script>
<template>
<div class="table-wrap" tabindex="0" role="region" aria-label="角色派工建議"><span class="table-scroll-hint">← 左右滑動查看表格 →</span><table><thead><tr><th>角色／任務</th><th>建議模型</th></tr></thead><tbody><tr><td data-label="角色／任務">Commander 規劃整合</td><td data-label="建議模型">GPT-6.2 Sol · Medium</td></tr><tr><td data-label="角色／任務">完整功能、複雜 Review</td><td data-label="建議模型">GPT-6.2 Sol · Medium／High</td></tr><tr><td data-label="角色／任務">Vue／PrimeVue 切版、局部修正</td><td data-label="建議模型">GPT-6.1 Terra · Low／Medium</td></tr><tr><td data-label="角色／任務">文件、分類、例行驗證</td><td data-label="建議模型">GPT-6 Luna · Low 起步</td></tr><tr><td data-label="角色／任務">架構、高風險專項分析</td><td data-label="建議模型">GPT-6.3 Astra · Medium／High</td></tr></tbody></table></div><p>先選一個可獨立驗收的小任務，依表格指定模型與推理程度，完成後檢查變更及測試結果。Ultra 適合能分開調查、需要更深入驗證且有額度預算的工作。避免層層派出子代理造成重複讀取；預設唯讀、限制可修改的檔案，不讓多個代理同時修改同一份檔案，高風險變更仍由人員審查。</p><p><SiteLink href="luna-ultracode-guide.html">延伸：Luna × UltraCode 派工指南 →</SiteLink> · <SiteLink href="guide.html#orchestration">Orca 完整協作教學 →</SiteLink></p>
</template>
