<script setup>
import SiteLink from '../../components/SiteLink.vue';
import Pic from './Pic.vue';
import Robot from './Robot.vue';
import Together from './Together.vue';
</script>
<template>
  <div class="space-y-8">
    <div class="space-y-4">
      <h4 class="font-bold">能不能同時做</h4>
      <Together />
      <!-- 欄寬和上面三張圖一致。清單不能帶 class，main.css 才會給項目符號 -->
      <div class="md:[&>ul]:grid md:[&>ul]:grid-cols-3 md:[&>ul]:justify-items-center md:[&>ul]:gap-4 md:[&_li]:m-0!">
        <ul>
          <li>只讀不改的，全部同時跑。</li>
          <li>會動到別人檔案的收尾，排最後，一個人做。</li>
          <li>名稱和格式先定好再開工。</li>
        </ul>
      </div>
    </div>
    <Pic>
      <template #pic>
      <svg viewBox="0 0 320 200" role="img" aria-label="示意圖：兩種代理人的對照。左邊是子代理，用來查資料，只讀不改，查完帶結論回來。右邊是 Worker，用來改檔案，有自己的資料夾（worktree），做到一半能發問，做完會回報。" font-size="15" fill="#111">
        <path d="M160 6V194" stroke="#4a4a48" stroke-width="2" />
        <g text-anchor="middle" font-weight="700"><text x="78" y="20">子代理</text><text x="242" y="20">Worker</text></g>
        <!-- 左：放大鏡代表只看不改 -->
        <Robot :x="50" :y="78" />
        <circle cx="112" cy="68" r="15" fill="#f4f4f2" stroke="#111" stroke-width="2" />
        <path d="M122 80L136 96" stroke="#111" stroke-width="3" />
        <path d="M184 52h36v12h80v50H184z" fill="#f4f4f2" stroke="#111" stroke-width="2" />
        <Robot :x="242" :y="88" />
        <g text-anchor="middle">
          <text x="78" y="138">查資料、只讀</text><text x="78" y="160">查完帶結論回來</text>
          <text x="242" y="138">改檔案</text><text x="242" y="160">有自己的資料夾</text><text x="242" y="182">能發問、做完回報</text>
        </g>
      </svg>
      </template>
      <h4 class="font-bold">什麼時候不派</h4>
      <p>一行指令、查一件事就直接做，方向還沒定就先跟我談清楚。</p>
      <div class="flex flex-wrap gap-x-6">
        <SiteLink class="inline-flex min-h-11 items-center underline" href="guide.html#git-worktree">第一次開 worktree →</SiteLink>
        <SiteLink class="inline-flex min-h-11 items-center underline" href="guide.html#orchestration">多個 AI 協作教學 →</SiteLink>
      </div>
    </Pic>
  </div>
</template>
