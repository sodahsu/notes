// GA4 是本站唯一允許的第三方腳本（SPEC HUB-06）。評估 ID 本來就公開在網頁上，和作品集站、lab 共用，以主機名稱區分。
export const GA_MEASUREMENT_ID = 'G-0W97NGQBF3';
export const GA_SCRIPT_URL = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;

// 本機、預覽與測試的流量不能混進報表，所以只認正式站的主機與子路徑；自動瀏覽器打開正式站也會被算成訪客，一併排除。
export const shouldLoadAnalytics = ({ hostname, pathname }, webdriver) =>
  webdriver !== true && hostname === 'sodahsu.github.io' && /^\/notes(\/|$)/.test(pathname);

export function loadAnalytics(win = window, doc = document) {
  if (!shouldLoadAnalytics(win.location, win.navigator?.webdriver) || win.gtag) return;
  win.dataLayer ||= [];
  // gtag.js 只認 arguments 物件，換成陣列不會生效。
  win.gtag = function gtag() { win.dataLayer.push(arguments); };
  win.gtag('js', new Date());
  win.gtag('config', GA_MEASUREMENT_ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
  const script = doc.createElement('script');
  script.async = true;
  script.src = GA_SCRIPT_URL;
  doc.head.appendChild(script);
}

// 等頁面 load 完且閒置才載入，不和第一次顯示搶資源。
// speculation rules 會預先載入下一頁，讀者真的打開（prerenderingchange）才算一次瀏覽。
export function scheduleAnalytics(win = window, doc = document) {
  if (!shouldLoadAnalytics(win.location, win.navigator?.webdriver)) return;
  const load = () => loadAnalytics(win, doc);
  const whenIdle = () => (win.requestIdleCallback ? win.requestIdleCallback(load) : win.setTimeout(load, 1));
  const afterLoad = () => (doc.readyState === 'complete' ? whenIdle() : win.addEventListener('load', whenIdle, { once: true }));
  if (doc.prerendering) doc.addEventListener('prerenderingchange', afterLoad, { once: true });
  else afterLoad();
}
