<script setup>
import SiteLink from '../../components/SiteLink.vue';
import Card from './Card.vue';
import Robot from './Robot.vue';
</script>
<template>
  <div class="grid gap-8 lg:grid-cols-2">
    <Card>
      <template #pic>
        <svg viewBox="0 -6 320 306" role="img" aria-label="示意圖：三個代理人的分支依序合進整合分支，別人要用到的第一個合，每合一條就測一次。全部合完，整套測試過了，才送出合併申請進開發版（dev）。" font-size="15" fill="#111">
          <Robot :x="44" :y="52" /><Robot :x="134" :y="52" /><Robot :x="224" :y="52" />
          <path d="M44 72V134H62M134 72V134H152M224 72V134H242" fill="none" stroke="#111" stroke-width="5" />
          <path d="M16 134H298V188" fill="none" stroke="#111" stroke-width="6" />
          <!-- 每合一條就有一個打勾方塊 -->
          <path d="M70 122h24v24H70zM160 122h24v24h-24zM250 122h24v24h-24z" />
          <path d="M75 134l5 5 9-10M165 134l5 5 9-10M255 134l5 5 9-10" fill="none" stroke="#fff" stroke-width="4" />
          <path d="M290 178l8 12 8-12z" />
          <path d="M168 192h144v36H168z" fill="#f4f4f2" stroke="#111" stroke-width="3" />
          <path d="M168 266h144v30H168z" />
          <path d="M240 228v32M232 252l8 10 8-10" fill="none" stroke="#111" stroke-width="5" />
          <g text-anchor="middle">
            <text x="44" y="14">別人要用的</text><text x="134" y="14">第二條</text><text x="224" y="14">第三條</text>
            <text x="82" y="166">測</text><text x="172" y="166">測</text><text x="262" y="166">測</text>
            <text x="240" y="216">整套測試過</text><text x="240" y="286" fill="#fff">開發版（dev）</text>
          </g>
          <text x="10" y="112">先合</text>
          <text x="12" y="216">整合分支</text>
          <text x="226" y="252" text-anchor="end">合併申請（PR）</text>
        </svg>
      </template>
      <h4 class="font-bold">合併的順序</h4>
      <p>先合進整合分支，不直接合進開發版（dev）。</p>
      <p>改到同一個檔案，兩邊都看過再解；判斷不了就問我。</p>
    </Card>

    <Card>
      <template #pic>
        <svg viewBox="0 0 320 236" role="img" aria-label="示意圖：收掉 worktree 之前檢查三件事。修改都存檔也合併了；沒有別的代理人還在裡面做事；看過沒放進 Git 的檔案，例如影片素材，它們會跟著資料夾一起刪掉。" font-size="15" fill="#111">
          <path d="M8 26h24v24H8zM8 106h24v24H8zM8 186h24v24H8z" fill="none" stroke="#111" stroke-width="4" />
          <path d="M13 38l6 6 16-20M13 118l6 6 16-20M13 198l6 6 16-20" fill="none" stroke="#111" stroke-width="5" />
          <path d="M52 16h30v10h38v46H52z" fill="#f4f4f2" stroke="#111" stroke-width="3" />
          <path d="M68 48l10 10 24-24" fill="none" stroke="#111" stroke-width="6" />
          <path d="M52 96h30v10h38v46H52z" fill="none" stroke="#111" stroke-width="3" stroke-dasharray="7 5" />
          <Robot :x="86" :y="132" :size="0.7" />
          <path d="M68 112l36 36" stroke="#111" stroke-width="5" />
          <path d="M52 176h30v10h38v46H52z" fill="#f4f4f2" stroke="#111" stroke-width="3" />
          <path d="M68 192h36v30H68z" />
          <path d="M80 199v16l14-8z" fill="#fff" />
          <text x="132" y="40">修改存檔了</text><text x="132" y="62">也合併了</text>
          <text x="132" y="120">沒有別的代理人</text><text x="132" y="142">還在裡面做事</text>
          <text x="132" y="200">沒放進 Git 的</text><text x="132" y="222">檔案看過了</text>
        </svg>
      </template>
      <h4 class="font-bold">收掉 worktree 之前</h4>
      <p>沒放進 Git 的檔案（例如影片素材）會跟著資料夾一起刪掉。</p>
      <SiteLink class="inline-flex min-h-11 items-center underline" href="#launch">從分支到正式站，要過四站 →</SiteLink>
    </Card>
  </div>
</template>
