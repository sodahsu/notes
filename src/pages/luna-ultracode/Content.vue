<script setup>
import { onMounted } from 'vue';
import SiteLink from "../../components/SiteLink.vue";
import PageHeader from '../../components/PageHeader.vue';

// 本頁已併入 codex-models.html；舊錨點對到新章節，外部書籤與分享連結才不會失效。
const moved = {
  'definition-title': 'luna',
  'models-title': 'models',
  'effort-title': 'luna-effort',
  'tasks-title': 'luna-tasks',
  'fleet-title': 'luna-fleet',
  'rules-title': 'luna-rules',
  'metrics-title': 'luna-rules',
};
const links = [
  { href: 'codex-models.html#luna', label: 'Luna × UltraCode 是什麼' },
  { href: 'codex-models.html#luna-effort', label: 'Luna 的推理程度' },
  { href: 'codex-models.html#luna-tasks', label: '哪些任務適合先交給 Luna' },
  { href: 'codex-models.html#luna-fleet', label: '派工配置：Sol 拆解、Luna 執行、Sol 審查' },
  { href: 'codex-models.html#luna-rules', label: '何時值得開 UltraCode，怎麼證明划算' },
];
onMounted(() => {
  const id = moved[decodeURIComponent(location.hash.slice(1))] || 'luna';
  location.replace('codex-models.html#' + id);
});
</script>

<template>
  <PageHeader title="Luna × UltraCode" subtitle="已併入 Codex 模型與派工" href="codex-models.html#luna" />
  <main class="luna-main lab-container">
    <section class="lab-section" aria-labelledby="main-title">
      <div class="lab-section-head">
        <span class="lab-section-no">→</span>
        <small class="lab-section-eyebrow">MOVED</small>
        <div>
          <h1 id="main-title">Luna × UltraCode 已併入「Codex 模型與派工」</h1>
          <p class="sub">Luna 是 Codex 的四個模型之一，模型怎麼選、推理程度怎麼開與怎麼分工，現在都在同一頁。頁面會自動前往新位置；沒有跳轉時，請點下方連結。</p>
        </div>
      </div>
      <ul>
        <li v-for="link in links" :key="link.href"><SiteLink :href="link.href">{{ link.label }} →</SiteLink></li>
      </ul>
    </section>
  </main>
</template>
