<script setup>
import Container from "../../../components/ui/Container.vue";
import NextTopic from "../../../components/NextTopic.vue";
</script>
<template>
<Container class="guide-tail guide-narrow">
<NextTopic class="next-topic" :links="[{href:'codex-models.html#models',title:'選 Codex 模型',description:'查每種工作建議用哪個模型。'},{href:'workflow.html#flow',title:'我的 AI 工作流程',description:'看 OpenSpec、Orca 和 worktree 實際怎麼搭在一起用。'}]" />
</Container>
</template>
