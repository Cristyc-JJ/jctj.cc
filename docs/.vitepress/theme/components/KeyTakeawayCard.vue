<script setup lang="ts">
defineProps<{
  title: string
  badge?: string
}>()
</script>

<template>
  <aside class="op-glass-card op-takeaway">
    <span v-if="badge" class="op-badge">{{ badge }}</span>
    <h4 class="op-takeaway-title">{{ title }}</h4>
    <div class="op-takeaway-body">
      <slot />
    </div>
  </aside>
</template>

<style scoped>
.op-takeaway {
  padding: 20px 24px;
  margin: 22px 0;
  border-left: 4px solid var(--op-obsidian);
}
.op-takeaway-title {
  margin: 8px 0 6px !important;
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--op-obsidian);
}
.op-takeaway-body {
  font-size: 14.5px;
  line-height: 1.75;
}
</style>
