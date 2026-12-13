# 修正工作情境排版 (#68)

## 問題
使用者截圖顯示第一張按鈕內容較低。原生 button 在等高 grid item 內未設定垂直對齊。截圖左邊疑似裁切，尚無直接證據為網站 overflow。

## 範圍
首頁情境卡 CSS：flex top alignment + desktop subgrid，使用現有 24px column gap、選取線與文字；手機維持自然高度。無新文案、色票、導覽、功能、資源或路由。保留既有 placeholder（等待使用者按鈕展開，符合 LANDING-02）。

## 驗收
Chromium/WebKit，320/390/768/1024/1280/1440px。逐卡驗證可視邊界、桌面三列頂端誤差 ≤2px、手機單欄順序、選取後幾何穩定、成果展開／換卡收合／鍵盤。儲存整個 #journey 截圖。對舊 immutable 視覺基準僅補上核准的三卡 CSS，保留其他逐像素與幾何門檻；不得放寬。原始未套修正的首頁截圖另存。實體瀏覽器 NOT_RUN，CI pending。

## 首輪證據與基準修正
CI 48822278181：93/93 整合測試成功（含 12 組卡片對齊與 viewport），七頁 HTML 一致。36 組視覺中 32 組通過；四組桌面首頁 main/footer 高度與位置差 48px，首屏像素差 0。原始 artifact 16543787610 的幾何報告確認四組完全相同的 48px 差異。改用 immutable reference source 套用明確、固定的 #68 CSS diff 後重新 Vite build，不再依賴執行階段注入 CSS 的 cascade 順序；原始 dist 與原始首頁/情境區截圖保留。額外比較完整 #journey 區域像素（原門檻 0.1%），其他頁面、2px 幾何門檻不變。新 CI 待驗證，不宣稱通過。
