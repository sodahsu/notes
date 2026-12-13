# #33 Nuxt SSG migration pilot

## Why
現行 Vite/Vue 3 預渲染多頁在跨教材時重建 document；#51 是首屏 CSS 與動畫止血。目標為保留靜態 SEO 的前提下使用 Vue 路由與可擴充 layout。

## Scope
Phase A/B 只做隔離試點 learning.html 與 luna-ultracode-guide.html；其他五個入口不變。先由既有 src 產生試點，驗證相容性，之後再移除 adapter、遷移全部教材及 package manager。現行 SPEC 是正式站契約，未改正式行為。原有 SEO #32 有衝突，另案移植其契約；不從舊 HTML 覆蓋新版。不在此變更改首頁、canonical、Pages 來源或 main。