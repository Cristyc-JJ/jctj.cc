<script setup lang="ts">
import { ref, computed } from 'vue'

const priceCny = ref(22)
const quotaGb = ref(150)
const multiplier = ref(1)
const billingMonths = ref(1)

const effectiveGb = computed(() => {
  if (multiplier.value <= 0) return 0
  return quotaGb.value / multiplier.value
})

const monthlyCost = computed(() => {
  if (billingMonths.value <= 0) return 0
  return priceCny.value / billingMonths.value
})

const costPerGb = computed(() => {
  if (effectiveGb.value <= 0) return 0
  return monthlyCost.value / effectiveGb.value
})
</script>

<template>
  <div class="op-glass-card op-calc-box">
    <div class="op-calc-head">
      <span class="op-badge">交互式测算工具</span>
      <h3>机场套餐实际每 GB 成本计算器</h3>
      <p>输入任意套餐的实付价格、名义流量、节点倍率与计费月数，测算实际可用的每 GB 流量单价。</p>
    </div>

    <div class="op-calc-inputs">
      <label class="op-field">
        <span>套餐实付金额 (元 / RMB)</span>
        <input v-model.number="priceCny" type="number" min="1" step="0.1" />
      </label>
      <label class="op-field">
        <span>名义每月流量 (GB)</span>
        <input v-model.number="quotaGb" type="number" min="1" step="10" />
      </label>
      <label class="op-field">
        <span>常用节点倍率 (如 1x / 2x)</span>
        <input v-model.number="multiplier" type="number" min="0.1" step="0.5" />
      </label>
      <label class="op-field">
        <span>计费周期 (月数: 1=月付, 12=年付)</span>
        <input v-model.number="billingMonths" type="number" min="1" max="36" step="1" />
      </label>
    </div>

    <div class="op-calc-results">
      <div class="op-res-item">
        <span>折合月均支出</span>
        <strong>¥{{ monthlyCost.toFixed(2) }} / 月</strong>
      </div>
      <div class="op-res-item">
        <span>倍率折算后实际可用流量</span>
        <strong>{{ effectiveGb.toFixed(1) }} GB / 月</strong>
      </div>
      <div class="op-res-item is-highlight">
        <span>实际每 GB 成本</span>
        <strong>¥{{ costPerGb.toFixed(3) }} / GB</strong>
      </div>
    </div>
  </div>
</template>

<style scoped>
.op-calc-box {
  padding: 26px;
  margin: 24px 0;
}
.op-calc-head h3 {
  margin: 10px 0 6px !important;
}
.op-calc-head p {
  margin: 0 0 18px;
  font-size: 14px;
}
.op-calc-inputs {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}
.op-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 13px;
  font-weight: 600;
  color: var(--op-obsidian);
}
.op-field input {
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid var(--op-pearl);
  background: var(--op-mist);
  color: var(--op-obsidian);
  font-size: 15px;
}
.op-calc-results {
  margin-top: 20px;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}
.op-res-item {
  padding: 14px;
  border-radius: 12px;
  background: var(--op-mist);
  border: 1px solid var(--op-silver-mist);
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.op-res-item.is-highlight {
  background: var(--op-obsidian);
  color: var(--op-white);
  border-color: var(--op-obsidian);
}
.op-res-item span {
  font-size: 12px;
  opacity: 0.8;
}
.op-res-item strong {
  font-size: 1.15rem;
}
@media (max-width: 640px) {
  .op-calc-inputs, .op-calc-results {
    grid-template-columns: 1fr;
  }
}
</style>
