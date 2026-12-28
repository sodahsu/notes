// 建置與開發伺服器共用的 <head> 附加內容，兩邊的換頁行為才一致。
// 換頁不閃白（#51）交給瀏覽器原生能力：支援者先 prerender 目標頁，再以跨文件 view transition 接手；
// 不支援者退回一般換頁。canvas 底色寫在 head，樣式到達前也不是白底（HUB-15）。
const transition = 'html{background:#e4e4e2}'
  + '@media (prefers-reduced-motion:no-preference){@view-transition{navigation:auto}::view-transition-group(root){animation-duration:.15s}}';

// 只挑站內相對連結：正式站在 /notes/、本機與測試在根目錄，寫死路徑前綴會有一邊比不中；
// 實測相對的 href_matches（./*）在 Chromium 一條都比不中，所以改用 selector。
// moderate＝滑入或按下時才抓，不會一開頁就把整站抓下來。
export const siteLinks = 'a[href]:not([href*=":"],[href^="#"],[href^="/"],[target],[download])';
const speculation = { prerender: [{ where: { selector_matches: siteLinks }, eagerness: 'moderate' }] };

export const navigationHead = `<style>${transition}</style><script type="speculationrules">${JSON.stringify(speculation)}</script>`;

// 「跳至主要內容」（HUB-11）的目標。在輸出時統一補上，各頁元件不必自己記得寫。
export const markMain = markup => markup.replace(/<main\b(?![^>]*\sid=)/, '<main id="main" tabindex="-1"');
