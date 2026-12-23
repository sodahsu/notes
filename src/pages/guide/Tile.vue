<script setup>
import Icon from '../../components/Icon.vue';
// plain 給黑底步驟沿用圖示排版但不加框。
defineProps({ as: { type: String, default: 'div' }, icon: String, plain: Boolean });
</script>

<template>
  <component :is="as" :class="[!plain && 'card tile min-w-0 border border-ink bg-surface p-5', icon && 'icon-card']">
    <slot name="before" />
    <Icon v-if="icon" :name="icon" />
    <slot />
  </component>
</template>
