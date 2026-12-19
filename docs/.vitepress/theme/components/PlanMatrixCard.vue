<script setup lang="ts">
import { computed } from 'vue'
import plansData from '../../../../src/data/plans.json'

const props = defineProps<{
  brandId: string
}>()

const plans = computed(() => plansData.filter((p) => p.brandId === props.brandId))
</script>

<template>
  <div class="op-plan-grid">
    <div v-for="(plan, idx) in plans" :key="idx" class="op-glass-card op-plan-card">
      <div class="op-plan-top">
        <strong>{{ plan.planName }}</strong>
        <span class="op-badge">{{ plan.billingCycle }}</span>
      </div>
      <div class="op-plan-price">
        <template v-if="plan.priceCny !== null">
          <span class="op-price-main">¥{{ plan.discountedPriceCny ?? plan.priceCny }}</span>
          <span v-if="plan.discountedPriceCny && plan.discountedPriceCny < plan.priceCny" class="op-price-orig">
            原价 ¥{{ plan.priceCny }}
          </span>
        </template>
        <template v-else>
          <span class="op-price-pending">待核验</span>
        </template>
      </div>
      <ul class="op-plan-meta">
        <li>每月流量：{{ plan.monthlyTrafficGb !== null ? `${plan.monthlyTrafficGb} GB` : '待核验' }}</li>
        <li>重置方式：{{ plan.resetRule }}</li>
        <li>节点倍率：{{ plan.multiplier }}</li>
        <li>设备限制：{{ plan.deviceLimit }}</li>
      </ul>
      <p class="op-plan-status">状态：{{ plan.status }}</p>
    </div>
  </div>
</template>

<style scoped>
.op-plan-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 16px;
  margin: 20px 0;
}
.op-plan-card {
  padding: 20px;
}
.op-plan-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}
.op-plan-price {
  margin: 14px 0;
}
.op-price-main {
  font-size: 1.75rem;
  font-weight: 800;
  color: var(--op-obsidian);
}
.op-price-orig {
  margin-left: 8px;
  font-size: 13px;
  color: var(--op-silver);
  text-decoration: line-through;
}
.op-price-pending {
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--op-silver);
}
.op-plan-meta {
  list-style: none !important;
  padding: 0 !important;
  margin: 0 0 12px !important;
  font-size: 13.5px;
  line-height: 1.8;
}
.op-plan-status {
  margin: 0;
  font-size: 12px;
  color: #666;
}
</style>
