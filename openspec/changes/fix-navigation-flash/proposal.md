# 修正切頁閃爍（#51）

使用者回報切頁閃爍。靜態檢查確認 CSS 連結位於正文後、Hero 每次載入重播動畫；尚未取得 iOS 實機錄影，不能斷定唯一根因。保留 SSG、URL、教材及 hover，將 stylesheet 移入 head（維持 cascade）並停用 Hero 進場，使用既有灰底避免預設白色 canvas。此 PR 不改 SEO、路由或正式發布。
