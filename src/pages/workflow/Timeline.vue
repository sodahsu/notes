<script setup>
// 網站改版那次派工，一列一個 worktree：[開始, 做了多久]，單位分鐘
const batches = [
  { name: '第一批', rows: [
    { name: '共用按鈕和卡片', bars: [[0, 16.5]] },
    { name: 'Claude 教材拆章', bars: [[0, 32.6]] },
    { name: '拿掉舊建置工具', bars: [[0, 62.6]] },
  ] },
  { name: '第二批', rows: [
    { name: '搜尋和說明文件', bars: [[65.3, 8.4]] },
    { name: 'Claude 頁', bars: [[65.3, 33.7]] },
    { name: '首頁和 Codex 頁', bars: [[65.3, 53.7]] },
    { name: '手冊', bars: [[65.3, 28.9]], retry: [94.8, 27.4] },
  ] },
];
const ticks = [0, 30, 60, 90, 120];
const marks = [64, 122.2];
// 右側多留一點，最後一個刻度字才不會超出
const at = minutes => `${minutes / 135 * 100}%`;
const before = minutes => ({ left: at(minutes), transform: 'translateX(-100%)' });
const columns = 'md:grid md:grid-cols-[18rem_minmax(0,1fr)] md:gap-x-4 lg:grid-cols-[22rem_minmax(0,1fr)]';
</script>
<template>
  <figure class="my-3">
    <div role="img" aria-label="時間圖：第一批三個 worktree 同時開工，最久的做了 63 分鐘；合併、測試後，第 65 分鐘開第二批四個，手冊那份退件補改一次，第 122 分鐘全部做完。">
      <div class="relative">
        <!-- 刻度線和合併標記排在線條前面，線條才蓋得住它們 -->
        <div :class="['absolute inset-0', columns]">
          <div class="relative h-full md:col-start-2">
            <span v-for="tick in ticks" :key="tick" class="absolute inset-y-0 border-l border-line-soft" :style="{ left: at(tick) }" />
            <span v-for="mark in marks" :key="mark" class="absolute inset-y-0 border-l border-ink" :style="{ left: at(mark) }" />
          </div>
        </div>
        <div :class="columns">
          <div class="relative h-6 text-note md:col-start-2">
            <span v-for="mark in marks" :key="mark" class="absolute whitespace-nowrap bg-bg px-1" :style="before(mark)">合併、測試</span>
          </div>
        </div>
        <div class="space-y-2">
          <div v-for="batch in batches" :key="batch.name" class="space-y-1 md:space-y-2">
            <p class="relative w-fit bg-bg pr-2 text-note font-bold">{{ batch.name }}</p>
            <div v-for="row in batch.rows" :key="row.name" :class="[columns, 'md:items-center', { 'pb-6': row.retry }]">
              <!-- 手機的名稱在線條上方，用底色蓋掉穿過文字的直線 -->
              <p class="relative w-fit bg-bg pr-2 text-note">{{ row.name }}</p>
              <div class="relative">
                <div class="relative h-2">
                  <span v-for="([start, length]) in row.bars" :key="start" class="absolute inset-y-0 border border-ink bg-ink" :style="{ left: at(start), width: at(length) }" />
                  <span v-if="row.retry" class="absolute inset-y-0 border border-ink bg-surface" :style="{ left: at(row.retry[0]), width: at(row.retry[1]) }" />
                </div>
                <span v-if="row.retry" class="absolute whitespace-nowrap bg-bg pl-1 text-note" :style="{ top: '100%', ...before(row.retry[0] + row.retry[1]) }">退件補改</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div :class="['mt-1', columns]">
        <div class="relative h-6 text-note text-ink-2 md:col-start-2">
          <span v-for="tick in ticks" :key="tick" :class="['absolute whitespace-nowrap', { '-translate-x-1/2': tick }]" :style="{ left: at(tick) }">{{ tick }}{{ tick === 120 ? ' 分鐘' : '' }}</span>
        </div>
      </div>
    </div>
    <figcaption class="mt-2 text-note text-ink-2">加起來 264 分鐘，同時做只花 122 分鐘。</figcaption>
  </figure>
</template>
