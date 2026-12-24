<script setup>
// 原生 popover：不寫 JavaScript 也能開關
import CodeBlock from '../../components/CodeBlock.vue';
import Robot from './Robot.vue';
const report = `判斷：一個完整功能，開一個 worktree
Worktree：task/list（../admin-wt/報名名單-list）
範圍：版面、假資料、搜尋、篩選、分頁
驗收：找得到、找不到時有提示、手機看得到
下一步：先做表格`;
const folders = [
  { y: 4, name: ['admin'], text: '原本的專案，不動' },
  { y: 76, name: ['admin-wt/', '整合版-integration'], text: '隨時能預覽的那一版' },
  { y: 148, name: ['admin-wt/', '報名名單-list'], text: '這個功能', robot: true },
  { y: 220, name: ['admin-wt/', '審核-review'], text: '另一個代理人在做', robot: true },
];
const folderLabel = '示意圖：四個資料夾。admin 是原本的專案，不動；整合版-integration 是隨時能預覽的那一版；報名名單-list 和審核-review 各有一個代理人在做。';
</script>
<template>
  <div class="space-y-8">
    <!-- Safari 點按鈕預設不給焦點，寫了 tabindex 才會，關掉燈箱才回得來 -->
    <button type="button" tabindex="0" popovertarget="flow-example" class="min-h-11 cursor-pointer border border-ink bg-ink px-6 py-2 font-semibold text-white">看 feature-worktree-flow 範例</button>
    <!-- 瀏覽器的「點外面關閉」不會把焦點還給按鈕，所以 popover 鋪滿畫面，面板後面墊一顆關閉鈕。這一層不能加 grid／flex，會蓋掉 popover 的隱藏 -->
    <div id="flow-example" popover role="dialog" aria-labelledby="flow-example-title" class="m-0 size-full max-h-none max-w-none border-0 bg-transparent p-0 backdrop:bg-[#111111c7]">
      <button type="button" tabindex="-1" aria-hidden="true" popovertarget="flow-example" popovertargetaction="hide" class="absolute inset-0 size-full"></button>
      <div class="absolute inset-0 m-auto h-fit max-h-[92vh] w-[min(96vw,1000px)] overflow-auto overscroll-contain border border-ink bg-surface text-ink">
        <div class="sticky top-0 flex items-center justify-between gap-3 border-b border-ink bg-surface px-4 py-3 md:px-5">
          <h4 id="flow-example-title" class="font-bold">範例：做一個報名名單頁</h4>
          <button type="button" tabindex="0" autofocus popovertarget="flow-example" popovertargetaction="hide" class="min-h-11 shrink-0 cursor-pointer border border-ink px-4 font-semibold">關閉</button>
        </div>
        <div class="space-y-6 p-4 md:p-5">
          <p class="text-note text-ink-2">虛構的活動報名後台。指令是 AI 打的，我只看回報。</p>
          <div>
            <p class="font-bold">我說</p>
            <blockquote class="mt-2 max-w-none! border-l-4 border-accent pl-4">用 feature-worktree-flow 做報名名單：搜尋、篩選、分頁，先用假資料。</blockquote>
          </div>
          <div>
            <p class="mb-2 font-bold">AI 先回報</p>
            <CodeBlock :code="report" class="whitespace-pre-wrap break-words" />
          </div>
          <ol class="steps grid gap-x-8 gap-y-6 md:grid-cols-2 [&>li]:mt-0! [&>li]:min-w-0 [&_pre]:mt-2 [&_pre]:break-words [&_pre]:whitespace-pre-wrap">
            <li>
              <p class="font-bold">開</p>
              <svg viewBox="0 0 240 104" width="240" role="img" aria-label="示意圖：從整合分支長出一個新資料夾。" style="max-width:100%;height:auto" font-size="15" fill="#111">
                <path d="M4 76H236M148 76V56" fill="none" stroke="#111" stroke-width="6" />
                <path d="M140 62l8-10l8 10z" />
                <path d="M112 4h36v12h44v36h-80z" fill="#f4f4f2" stroke="#111" stroke-width="3" />
                <text x="4" y="66">整合分支</text>
              </svg>
              <p>從最新的整合分支開。</p>
              <pre class="lab-code"><code>git worktree add <span class="whitespace-nowrap">-b</span> task/list ../admin-wt/報名名單-list integration</code></pre>
            </li>
            <li>
              <p class="font-bold">做</p>
              <svg viewBox="0 0 240 104" width="240" role="img" aria-label="示意圖：代理人在資料夾裡做事，做完打勾。" style="max-width:100%;height:auto" fill="#111">
                <path d="M40 6h36v12h94v80H40z" fill="#f4f4f2" stroke="#111" stroke-width="3" />
                <Robot :x="105" :y="62" />
                <path d="M186 58l14 14l28-32" fill="none" stroke="#111" stroke-width="7" />
              </svg>
              <p>只在這個資料夾裡改，測過就存檔。</p>
              <pre class="lab-code"><code>cd ../admin-wt/報名名單-list
git add src/pages/list
git commit <span class="whitespace-nowrap">-m</span> "feat(list): 名單可以搜尋和篩選"</code></pre>
            </li>
            <li>
              <p class="font-bold">合</p>
              <svg viewBox="0 0 240 104" width="240" role="img" aria-label="示意圖：資料夾裡的成果接回整合分支。" style="max-width:100%;height:auto" font-size="15" fill="#111">
                <path d="M4 76H236M148 40V72" fill="none" stroke="#111" stroke-width="6" />
                <path d="M138 62l10 14l10-14z" />
                <path d="M112 4h36v12h44v36h-80z" fill="#f4f4f2" stroke="#111" stroke-width="3" />
                <text x="4" y="66">整合分支</text>
              </svg>
              <p>到整合分支的資料夾合併，再測一次。</p>
              <pre class="lab-code"><code>cd ../整合版-integration
git merge --no-ff task/list</code></pre>
            </li>
            <li>
              <p class="font-bold">收</p>
              <svg viewBox="0 0 240 104" width="240" role="img" aria-label="示意圖：資料夾收掉了，整合分支還在。" style="max-width:100%;height:auto" font-size="15" fill="#111">
                <path d="M4 76H236" stroke="#111" stroke-width="6" />
                <path d="M112 4h36v12h44v36h-80z" fill="none" stroke="#4a4a48" stroke-width="3" stroke-dasharray="7 6" />
                <text x="4" y="66">整合分支</text>
              </svg>
              <p>確認合併了，先移除資料夾，再刪分支。</p>
              <pre class="lab-code"><code>git worktree remove ../報名名單-list
git branch <span class="whitespace-nowrap">-d</span> task/list</code></pre>
            </li>
          </ol>
          <div>
            <p class="mb-3 font-bold">電腦裡會多出這些資料夾</p>
            <svg viewBox="0 0 320 286" width="320" role="img" :aria-label="folderLabel" style="max-width:100%;height:auto" font-size="15" fill="#111">
              <g v-for="folder in folders" :key="folder.y">
                <path :d="`M4 ${folder.y}h36v10h44v52h-80z`" fill="#f4f4f2" stroke="#111" stroke-width="3" />
                <Robot v-if="folder.robot" :x="44" :y="folder.y + 40" :size="0.8" />
                <text v-for="(line, i) in folder.name" :key="line" x="100" :y="folder.y + 16 + i * 19" font-weight="700">{{ line }}</text>
                <text x="100" :y="folder.y + 16 + folder.name.length * 19" fill="#4a4a48">{{ folder.text }}</text>
              </g>
            </svg>
          </div>
          <p>第 4 步被擋下來，代表還有東西沒存檔或沒合併。先看清楚，不要硬刪。</p>
        </div>
      </div>
    </div>
  </div>
</template>
