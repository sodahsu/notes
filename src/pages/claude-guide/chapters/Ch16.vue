<script setup>
import Chapter from './Chapter.vue';
import LabTable from './LabTable.vue';
</script>

<template>
  <Chapter
    id="ch16"
    num="16"
    stage="參考"
    title="官方操作參考與速查"
    check="能依任務查找對應章節及官方操作說明。"
  >
    <p class="path"><strong>介面對照</strong> 官方說明與功能速查</p>
    <p class="subtitle">模型、權限及介面會更新，請以官方文件與實際帳號設定為準。</p>
    <h3 id="ch16-s1" class="heading-2">1. 官方操作參考</h3>
    <p class="small">Claude 下載：<a href="https://claude.com/download" rel="noopener noreferrer" target="_blank">https://claude.com/download</a></p>
    <p class="small">安裝桌面版（繁中）：<a href="https://support.claude.com/zh-TW/articles/10065433" rel="noopener noreferrer" target="_blank">https://support.claude.com/zh-TW/articles/10065433</a></p>
    <p class="small">附件上傳：<a href="https://support.claude.com/en/articles/8241126" rel="noopener noreferrer" target="_blank">https://support.claude.com/en/articles/8241126</a></p>
    <p class="small">建立專案：<a href="https://support.claude.com/en/articles/9519177" rel="noopener noreferrer" target="_blank">https://support.claude.com/en/articles/9519177</a></p>
    <p class="small">檔案建立：<a href="https://support.claude.com/en/articles/12111783" rel="noopener noreferrer" target="_blank">https://support.claude.com/en/articles/12111783</a></p>
    <p class="small">網路搜尋：<a href="https://support.claude.com/en/articles/10684626" rel="noopener noreferrer" target="_blank">https://support.claude.com/en/articles/10684626</a></p>
    <p class="small">模型、推理程度與思考：<a href="https://support.claude.com/en/articles/8664678" rel="noopener noreferrer" target="_blank">https://support.claude.com/en/articles/8664678</a></p>
    <p class="small">交辦工作（Cowork）入門：<a href="https://support.claude.com/en/articles/13345190" rel="noopener noreferrer" target="_blank">https://support.claude.com/en/articles/13345190</a></p>
    <p class="small">Claude Code 桌面版入門：<a href="https://code.claude.com/docs/en/desktop-quickstart" rel="noopener noreferrer" target="_blank">https://code.claude.com/docs/en/desktop-quickstart</a></p>
    <p class="small">Claude Code 模型與推理：<a href="https://code.claude.com/docs/en/model-config" rel="noopener noreferrer" target="_blank">https://code.claude.com/docs/en/model-config</a></p>
    <p class="small">語言設定：<a href="https://support.claude.com/en/articles/10769299" rel="noopener noreferrer" target="_blank">https://support.claude.com/en/articles/10769299</a></p>
    <p class="small">使用額度：<a href="https://support.claude.com/en/articles/11647753" rel="noopener noreferrer" target="_blank">https://support.claude.com/en/articles/11647753</a></p>
    <p class="small">使用技能：<a href="https://support.claude.com/en/articles/12512180" rel="noopener noreferrer" target="_blank">https://support.claude.com/en/articles/12512180</a></p>
    <p class="small">自訂技能：<a href="https://support.claude.com/en/articles/12512198" rel="noopener noreferrer" target="_blank">https://support.claude.com/en/articles/12512198</a></p>
    <p class="small">外掛與子代理人：<a href="https://support.claude.com/en/articles/13837440" rel="noopener noreferrer" target="_blank">https://support.claude.com/en/articles/13837440</a></p>
    <p class="small">排程任務：<a href="https://support.claude.com/en/articles/13854387" rel="noopener noreferrer" target="_blank">https://support.claude.com/en/articles/13854387</a></p>
    <h3 id="ch16-s2" class="heading-2">2. 行政新人速查</h3>
    <LabTable>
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
          <tr>
            <td data-label="我要做什麼">建立可重複使用的小工具</td>
            <td data-label="建議使用">Code＋規劃／手動核准，須經 IT 核准與驗證</td>
          </tr>
          <tr>
            <td data-label="我要做什麼">固定行政作業與週報</td>
            <td data-label="建議使用">Skill＋交辦；必要時委派子代理人</td>
          </tr>
          <tr>
            <td data-label="我要做什麼">定期產出草稿</td>
            <td data-label="建議使用">排程任務；先手動測試並確認額度及權限</td>
          </tr>
        </tbody>
      </table>
    </LabTable>
    <p class="small">查核：2026/12/12。中文術語為近期桌面版實測與官方繁中教學對照；未必所有按鈕皆已翻譯。以實際版本及公司權限為準。</p>
    <div class="v2-block">
      <h3 id="ch16-s3">v2.0 更新紀錄與查核範圍</h3>
      <p>2026/12/01：新增 18 個職務案例、練習素材與參考解答，調整答案核對、搜尋與圖解放大。新增新版整合介面、Verified Ultra、上下文長度、Skill／Code／MCP 實作與安全界線。產品資訊以官方文件及公司實際版本為準；教材所有操作圖仍為重繪示意，不是實機截圖。</p>
      <p><a href="https://support.claude.com/en/articles/16761823" rel="noopener noreferrer" target="_blank">新版整合介面</a> · <a href="https://support.claude.com/en/articles/8664678" rel="noopener noreferrer" target="_blank">模型設定</a> · <a href="https://support.claude.com/en/articles/11647753" rel="noopener noreferrer" target="_blank">額度與長度</a></p>
    </div>
  </Chapter>
</template>
