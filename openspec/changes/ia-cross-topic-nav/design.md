# Design：專題互連導覽

靜態 HTML 沒有 include 機制，下列片段由各頁各自貼入，標記、class 與 CSS 必須一致。顏色只用 HUB-06 色票（#087B70／#173B39／#506B68／#A8DFD3／#F4FAF7／#D8E8E3）與 HUB-01 的白色卡片。

## 全站導覽

```html
<nav class="site-nav" aria-label="全站導覽">
  <a href="learning.html">學習中心</a>
  <a href="claude-guide.html">Claude</a>
  <a href="index.html">Orca</a>
  <a href="codex-models.html">Codex</a>
  <a href="luna-ultracode-guide.html">Luna</a>
</nav>
```

```css
/* site-nav：#36 共用，六頁一致 */
.site-nav{display:flex;gap:4px;overflow-x:auto;padding:6px max(16px,calc((100% - 1440px)/2));background:#173B39;scrollbar-width:none}
.site-nav a{flex:none;display:inline-flex;align-items:center;min-height:44px;padding:0 14px;border-radius:8px;color:#F4FAF7;font-size:15px;font-weight:500;text-decoration:none;white-space:nowrap}
.site-nav a:hover{background:#506B68}
.site-nav a:focus-visible{outline:2px solid #A8DFD3;outline-offset:2px}
.site-nav a[aria-current="page"]{background:#087B70;color:#fff;font-weight:700}
```

導覽內距以 1440px 對齊 HUB-09 的桌機版心上限。

## 接著學

```html
<aside class="next-topic" aria-labelledby="next-topic-title">
  <h2 id="next-topic-title">接著學</h2>
  <a href="（契約「目標」）"><strong>（契約「連結標題」）</strong><span>（契約「說明句」）</span></a>
</aside>
```

```css
/* next-topic：#36 共用 */
.next-topic{max-width:1440px;margin:48px auto;padding:24px clamp(16px,3vw,32px);border:1px solid #A8DFD3;border-radius:14px;background:#F4FAF7}
.next-topic h2{margin:0 0 12px;font-size:22px;color:#173B39}
.next-topic a{display:block;padding:14px 16px;border-radius:10px;background:#fff;border:1px solid #D8E8E3;color:#173B39;text-decoration:none}
.next-topic a+a{margin-top:10px}
.next-topic a:hover,.next-topic a:focus-visible{border-color:#087B70}
.next-topic strong{display:block;color:#087B70;font-size:17px}
.next-topic span{display:block;font-size:15px;line-height:1.6;color:#506B68}
```

## 與既有導覽並存

`.site-nav` 位於既有頁首導覽之上，不取代它們（Luna 頁的既有頁首是 `header.top`，沒有 `nav`）；class 不得用 `topnav`，因 `tests/roles-planning.test.mjs` 以 `<nav class="topnav"` 擷取 guide.html 的快速導覽。

## 決策

- 接著學的順序（Claude → Codex → Luna → Orca 派工；Orca 手冊 → Codex 派工設定）由 Driver 依內容相關性提案，非來源明載；P4 使用者核准即視為確認。
- 原型 A（`sodahsu/issue-36-ia-guide`）的導覽色 #E3F2EE、#4A6866 不在 HUB-06 色票內，本設計改為 #F4FAF7、#506B68。
