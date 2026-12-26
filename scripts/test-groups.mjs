// 瀏覽器測試的分組只寫在這裡：npm run test:all 和正式站 CI 共用，兩邊才不會各漏各的。
const suite = (file, ...args) => ['--test', ...args, `tests/${file}`];
const only = pattern => `--test-name-pattern=${pattern}`;
const except = pattern => `--test-skip-pattern=${pattern}`;
const serial = '--test-concurrency=1';

// 同一個檔案拆組時，最後一組用「其餘全部」，之後新增的測試才不會漏跑。
const smoke = ['learning hub and standalone|real Chromium|HUB-06|HUB-30', 'HUB-29|HUB-34|HUB-27', 'HUB-22|HUB-23|HUB-12|HUB-28'];
const matrix = ['^chromium 1280 ', '^chromium 390 ', '^webkit 1280 '];

export const browserGroups = {
  ...Object.fromEntries(smoke.map((pattern, i) => [`smoke-${i + 1}`, suite('browser-smoke.mjs', only(pattern))])),
  'smoke-rest': suite('browser-smoke.mjs', except(smoke.join('|'))),
  readability: suite('browser-readability.mjs'),
  'transitions-chromium-1280': suite('browser-transitions.mjs', serial, only(matrix[0])),
  'transitions-chromium-390': suite('browser-transitions.mjs', serial, only(matrix[1])),
  'transitions-webkit-1280': suite('browser-transitions.mjs', serial, only(matrix[2])),
  'transitions-rest': suite('browser-transitions.mjs', serial, except(matrix.join('|'))),
  'navigation-chromium': suite('browser-navigation.mjs', only('^chromium')),
  'navigation-rest': suite('browser-navigation.mjs', except('^chromium')),
  mobile: suite('browser-mobile.mjs', serial),
  'not-found': suite('browser-not-found.mjs'),
  workflow: suite('browser-workflow.mjs'),
};

// CI 一個工作一台機器，組內逐一跑；換頁會量時間，一台只放一組。
const job = (browsers, ...groups) => ({ browsers, groups });
export const ciJobs = {
  'pages-1': job('chromium', 'smoke-1', 'readability'),
  'pages-2': job('chromium', 'smoke-2', 'smoke-rest', 'not-found'),
  'pages-3': job('chromium', 'smoke-3'),
  'navigation-chromium': job('chromium', 'navigation-chromium'),
  'navigation-webkit': job('webkit', 'navigation-rest'),
  mobile: job('chromium webkit', 'mobile', 'workflow'),
  'transitions-chromium-1280': job('chromium', 'transitions-chromium-1280'),
  'transitions-chromium-390': job('chromium', 'transitions-chromium-390'),
  'transitions-webkit-1280': job('webkit', 'transitions-webkit-1280'),
  'transitions-webkit-390': job('webkit', 'transitions-rest'),
};
