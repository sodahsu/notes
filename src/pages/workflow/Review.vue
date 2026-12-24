<script setup>
import Card from './Card.vue';
import Part from './Part.vue';
import Prompt from './Prompt.vue';
import Robot from './Robot.vue';
const checkPrompt = '列出你改了哪些檔案、跑了哪些檢查和結果、哪些沒檢查。沒跑的寫「沒跑」，不要寫完成。';
</script>
<template>
  <div class="space-y-8">
    <p>跑完又改，就再跑一次。畫面留到最後一次看完。</p>


    <div class="space-y-6">
      <h4 class="font-bold">真的退過的</h4>
      <ul class="!list-none grid gap-x-6 gap-y-8 !pl-0 lg:grid-cols-3">
        <li class="m-0!">
          <Card>
            <template #pic>
              <svg viewBox="0 0 320 120" role="img" aria-label="示意圖：機器人回報全部都對，放大鏡一抽查，找到兩處漏看，還有一題查不到來源。" font-size="15" fill="#111">
                <Robot :x="34" :y="72" />
                <path d="M66 36h104v40H82L66 90z" fill="#f4f4f2" stroke="#111" stroke-width="3" />
                <text x="118" y="61" text-anchor="middle">全部都對</text>
                <circle cx="214" cy="54" r="30" fill="none" stroke="#111" stroke-width="6" />
                <path d="M236 76l20 24" stroke="#111" stroke-width="8" />
                <path d="M198 40l14 14M212 40l-14 14M216 56l14 14M230 56l-14 14" stroke="#111" stroke-width="4" />
                <path d="M270 34h40v52h-40z" fill="none" stroke="#111" stroke-width="3" stroke-dasharray="6 5" />
                <text x="290" y="68" text-anchor="middle" font-size="26">?</text>
                <text x="290" y="108" text-anchor="middle">沒來源</text><text x="214" y="112" text-anchor="middle">漏兩處</text>
              </svg>
            </template>
            <p>回報「全部都對」，抽查才發現漏看兩處，還有一題查不到來源。</p>
          </Card>
        </li>
        <li class="m-0!">
          <Card>
            <template #pic>
              <svg viewBox="0 0 320 120" role="img" aria-label="示意圖：左邊測試全部打勾，右邊是真的系統，中間是不等號，兩邊有地方不一樣。" font-size="15" fill="#111">
                <path d="M10 8h112v82H10z" fill="#f4f4f2" stroke="#111" stroke-width="3" />
                <path d="M26 26l7 7 12-13M26 48l7 7 12-13M26 70l7 7 12-13" fill="none" stroke="#111" stroke-width="5" />
                <path d="M56 28h52M56 50h52M56 72h52" stroke="#4a4a48" stroke-width="4" />
                <path d="M136 38h48M136 60h48M174 24l-28 50" stroke="#111" stroke-width="6" />
                <path d="M198 8h112v82H198z" fill="none" stroke="#111" stroke-width="5" />
                <path d="M198 26h112" stroke="#111" stroke-width="5" />
                <path d="M214 44h60M214 74h72" stroke="#4a4a48" stroke-width="4" />
                <path d="M214 59h36" stroke="#111" stroke-width="8" />
                <g text-anchor="middle"><text x="66" y="112">測試全過</text><text x="254" y="112">真的系統</text></g>
              </svg>
            </template>
            <p>測試全過，卻沒跟真的系統比過。一比就有地方不一樣。</p>
          </Card>
        </li>
        <li class="m-0!">
          <Card>
            <template #pic>
              <svg viewBox="0 0 320 120" role="img" aria-label="示意圖：三個機器人一起報了一長串問題，逐條核對後，其中幾條被劃掉，根本不成立。" font-size="15" fill="#111">
                <Robot :x="30" :y="42" :size="0.8" /><Robot :x="80" :y="42" :size="0.8" /><Robot :x="55" :y="92" :size="0.8" />
                <path d="M112 62h28M132 52l10 10-10 10" fill="none" stroke="#111" stroke-width="5" />
                <path d="M158 6h90v108h-90z" fill="#f4f4f2" stroke="#111" stroke-width="3" />
                <path d="M170 22h66M170 56h66M170 90h66" stroke="#111" stroke-width="5" />
                <path d="M170 39h66M170 73h66M170 104h66" stroke="#4a4a48" stroke-width="3" stroke-dasharray="5 4" />
                <path d="M258 32l14 14M272 32l-14 14M258 66l14 14M272 66l-14 14M258 97l14 14M272 97l-14 14" stroke="#111" stroke-width="4" />
                <text x="298" y="56" text-anchor="middle">不</text><text x="298" y="76" text-anchor="middle">成立</text>
              </svg>
            </template>
            <p>好幾個代理人報了一長串，逐條核對，有些根本不成立。</p>
          </Card>
        </li>
      </ul>
    </div>

    <Part title="貼給做事的 AI">
      <Prompt :text="checkPrompt" class="not-supports-[field-sizing:content]:[&_textarea]:min-h-40 md:not-supports-[field-sizing:content]:[&_textarea]:min-h-24" />
    </Part>
  </div>
</template>
