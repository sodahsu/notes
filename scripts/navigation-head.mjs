// 建置與開發伺服器共用的 <head> 附加內容，兩邊的換頁行為才一致。
// 換頁不閃白（#51）交給瀏覽器原生能力：支援者先 prerender 目標頁，再以跨文件 view transition 接手；
// 不支援者退回一般換頁。canvas 底色寫在 head，樣式到達前也不是白底（HUB-15）。
const transition = 'html{background:#e4e4e2}'
  + '@media (prefers-reduced-motion:no-preference){@view-transition{navigation:auto}::view-transition-group(root){animation-duration:.15s}}';

// moderate＝滑入或按下時才抓，不會一開頁就把整站抓下來。
const speculation = {
  prerender: [{
    where: { and: [{ href_matches: './*' }, { not: { selector_matches: '[target=_blank],[download],[href^="#"]' } }] },
    eagerness: 'moderate',
  }],
};

export const navigationHead = `<style>${transition}</style><script type="speculationrules">${JSON.stringify(speculation)}</script>`;
