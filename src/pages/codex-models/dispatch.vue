<script setup>
import SiteLink from '../../components/SiteLink.vue';
import Accordion from '../../components/Accordion.vue';
</script>
<template>
<p>先挑一件小事試，做完檢查改了什麼。</p><Accordion title="派工表：各角色用哪個模型"><div class="table-wrap" tabindex="0" role="region" aria-label="角色派工建議"><span class="table-scroll-hint">← 左右滑動查看表格 →</span><table><thead><tr><th>角色／任務</th><th>建議模型</th></tr></thead><tbody><tr><td data-label="角色／任務">Commander（拆解、指派任務的主代理）</td><td data-label="建議模型">GPT-6.2 Sol · Medium</td></tr><tr><td data-label="角色／任務">做完整功能、檢查複雜的程式</td><td data-label="建議模型">GPT-6.2 Sol · Medium／High</td></tr><tr><td data-label="角色／任務">切版、小範圍修正</td><td data-label="建議模型">GPT-6.1 Terra · Low／Medium</td></tr><tr><td data-label="角色／任務">整理文件、分類、例行檢查</td><td data-label="建議模型">GPT-6 Luna · Low 起步</td></tr><tr><td data-label="角色／任務">系統架構、高風險分析</td><td data-label="建議模型">GPT-6.3 Astra · Medium／High</td></tr></tbody></table></div></Accordion><p>同時用多個 AI 時：先只讓它們讀、不讓它們改；要改時，講清楚能改哪些檔案，同一份檔案不要給兩個 AI 改。高風險的變更仍要由人檢查。</p><p><SiteLink href="#luna">延伸：Luna × UltraCode 分工 →</SiteLink> · <SiteLink href="guide.html#orchestration">Orca 完整協作教學 →</SiteLink></p>
</template>
