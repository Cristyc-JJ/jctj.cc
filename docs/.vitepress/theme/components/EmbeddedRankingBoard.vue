<script setup lang="ts">
import { computed } from 'vue'
import brandsData from '../../../../src/data/brands.json'
import { RANKING_ITEMS } from '../../../../src/data/ranking'
import { randomizeLinkTarget } from '../../../../src/utils/brand-link'

const props = withDefaults(
  defineProps<{
    mode?: 'tier-split' | 'cards' | 'budget' | 'table'
    title?: string
    subtitle?: string
  }>(),
  {
    mode: 'table',
    title: '2026—2027 机场推荐榜（12 家核验数据）',
    subtitle: '以下数据同步自站内 S/A/B 评级数据库，边缘节点（EdgeNova）为唯一 S 级重点推荐。'
  }
)

const items = computed(() => {
  const merged = RANKING_ITEMS.map((r) => {
    const b = brandsData.find((x) => x.id === r.brandId)!
    return { ...r, brand: b }
  })
  if (props.mode === 'budget') {
    return [...merged].sort(
      (a, b) =>
        (a.brand.discountedMonthlyPriceCny ?? a.brand.startingMonthlyPriceCny ?? 99) -
        (b.brand.discountedMonthlyPriceCny ?? b.brand.startingMonthlyPriceCny ?? 99)
    )
  }
  return merged
})
</script>

<template>
  <div class="op-emb-board">
    <div class="op-emb-head">
      <div>
        <span class="op-badge">JCTJ.CC · 实时同步榜单</span>
        <h3>{{ title }}</h3>
        <p>{{ subtitle }}</p>
      </div>
      <a href="/ranking/" class="op-btn-pearl-sm">查看完整 S/A/B 筛选榜 →</a>
    </div>

    <!-- Mode 1: tier-split (S/A/B 分层展示) -->
    <div v-if="mode === 'tier-split'" class="op-emb-tiers">
      <div v-for="item in items" :key="item.brandId" class="op-emb-tier-row" :class="`tier-${item.tier.toLowerCase()}`">
        <div class="op-emb-left">
          <img :src="item.brand.logoUrl" :alt="item.brand.nameZh" width="36" height="36" loading="lazy" class="op-emb-logo" />
          <div>
            <strong>{{ item.brand.nameZh }} <small>{{ item.brand.nameEn }}</small></strong>
            <span class="op-emb-meta">{{ item.brand.lineType }} · {{ item.brand.startingQuota }}</span>
          </div>
        </div>
        <div class="op-emb-right">
          <span class="op-tier-tag" :class="`is-${item.tier.toLowerCase()}`">{{ item.tier }} 级</span>
          <span class="op-emb-price">¥{{ item.brand.discountedMonthlyPriceCny ?? item.brand.startingMonthlyPriceCny }}/月起</span>
          <a :href="`/brands/${item.brand.slug}/`" class="op-emb-link">档案</a>
          <a :href="item.brand.registerUrl" target="_blank" :rel="item.brand.relAttribute" class="op-emb-cta" @click="randomizeLinkTarget(item.brand, $event)" @auxclick="randomizeLinkTarget(item.brand, $event)">入口 ↗</a>
        </div>
      </div>
    </div>

    <!-- Mode 2: cards (精选卡片矩阵) -->
    <div v-else-if="mode === 'cards'" class="op-emb-cards">
      <div v-for="item in items" :key="item.brandId" class="op-glass-card op-emb-card" :class="{ 'is-s': item.tier === 'S' }">
        <div class="op-emb-card-top">
          <img :src="item.brand.logoUrl" :alt="item.brand.nameZh" width="34" height="34" loading="lazy" class="op-emb-logo" />
          <div>
            <strong>{{ item.brand.nameZh }}</strong>
            <span class="op-tier-tag" :class="`is-${item.tier.toLowerCase()}`">{{ item.tier }} 级</span>
          </div>
        </div>
        <p class="op-emb-card-line">{{ item.brand.lineType }}</p>
        <p class="op-emb-card-price">月付 ¥{{ item.brand.startingMonthlyPriceCny }}（折后 ¥{{ item.brand.discountedMonthlyPriceCny }}）· 码 <code>{{ item.brand.couponCode }}</code></p>
        <div class="op-emb-card-acts">
          <a :href="`/brands/${item.brand.slug}/`">档案</a>
          <a :href="item.brand.registerUrl" target="_blank" :rel="item.brand.relAttribute" @click="randomizeLinkTarget(item.brand, $event)" @auxclick="randomizeLinkTarget(item.brand, $event)">官方入口 ↗</a>
        </div>
      </div>
    </div>

    <!-- Mode 3 & 4: budget / table -->
    <div v-else class="op-emb-table-wrap">
      <table class="op-emb-table">
        <thead>
          <tr>
            <th>评级</th>
            <th>品牌</th>
            <th>线路架构</th>
            <th>月付原价</th>
            <th>折后参考</th>
            <th>优惠码</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in items" :key="item.brandId" :class="{ 'is-s-row': item.tier === 'S' }">
            <td><span class="op-tier-tag" :class="`is-${item.tier.toLowerCase()}`">{{ item.tier }}</span></td>
            <td>
              <a :href="`/brands/${item.brand.slug}/`" class="op-emb-brand-link">
                <img :src="item.brand.logoUrl" :alt="item.brand.nameZh" width="24" height="24" loading="lazy" class="op-emb-logo-sm" />
                <strong>{{ item.brand.nameZh }}</strong>
              </a>
            </td>
            <td>{{ item.brand.lineType }}</td>
            <td>¥{{ item.brand.startingMonthlyPriceCny }}</td>
            <td><strong>¥{{ item.brand.discountedMonthlyPriceCny }}</strong></td>
            <td><code>{{ item.brand.couponCode }}</code></td>
            <td><a :href="item.brand.registerUrl" target="_blank" :rel="item.brand.relAttribute" @click="randomizeLinkTarget(item.brand, $event)" @auxclick="randomizeLinkTarget(item.brand, $event)">注册 ↗</a></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.op-emb-board {
  margin: 26px 0;
  padding: 22px;
  border-radius: 18px;
  border: 1px solid var(--op-pearl);
  background: var(--op-mist);
}
.op-emb-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 14px;
  flex-wrap: wrap;
  margin-bottom: 16px;
}
.op-emb-head h3 { margin: 8px 0 4px !important; font-size: 1.15rem !important; border: none !important; padding: 0 !important; }
.op-emb-head p { margin: 0; font-size: 13px; color: #555; }
.op-btn-pearl-sm {
  padding: 7px 14px;
  border-radius: 999px;
  background: #FFF;
  border: 1px solid var(--op-pearl);
  font-size: 12.5px;
  font-weight: 600;
  text-decoration: none !important;
}
.op-tier-tag {
  display: inline-block;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 700;
}
.op-tier-tag.is-s { background: var(--op-obsidian); color: #FFF; }
.op-tier-tag.is-a { background: #E5E5E5; color: var(--op-obsidian); }
.op-tier-tag.is-b { background: #FFF; color: #666; border: 1px solid var(--op-pearl); }

.op-emb-tiers { display: flex; flex-direction: column; gap: 8px; }
.op-emb-tier-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  padding: 12px 14px;
  border-radius: 12px;
  background: #FFF;
  border: 1px solid var(--op-pearl);
}
.op-emb-tier-row.tier-s { border-color: var(--op-obsidian); background: #171717; color: #FFF; }
.op-emb-tier-row.tier-s .op-emb-meta,
.op-emb-tier-row.tier-s a { color: #D9D9D9 !important; }
.op-emb-left { display: flex; align-items: center; gap: 10px; }
.op-emb-logo { width: 34px; height: 34px; border-radius: 8px; object-fit: cover; background: #FFF; }
.op-emb-logo-sm { width: 24px; height: 24px; border-radius: 6px; object-fit: cover; }
.op-emb-meta { display: block; font-size: 12px; color: #666; }
.op-emb-right { display: flex; align-items: center; gap: 10px; font-size: 13px; }
.op-emb-price { font-weight: 700; }

.op-emb-cards { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
.op-emb-card { padding: 14px; display: flex; flex-direction: column; gap: 6px; }
.op-emb-card.is-s { border-color: var(--op-obsidian); }
.op-emb-card-top { display: flex; align-items: center; gap: 10px; }
.op-emb-card-top > div { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.op-emb-card-line, .op-emb-card-price { margin: 0; font-size: 12.5px; color: #444; }
.op-emb-card-acts { margin-top: auto; display: flex; justify-content: space-between; font-size: 12.5px; font-weight: 600; }

.op-emb-table-wrap { overflow-x: auto; background: #FFF; border-radius: 12px; border: 1px solid var(--op-pearl); }
.op-emb-table { width: 100%; border-collapse: collapse; font-size: 13px; margin: 0 !important; border: none !important; }
.op-emb-brand-link { display: inline-flex; align-items: center; gap: 8px; text-decoration: none; }
.op-emb-table tr.is-s-row { background: rgba(23, 23, 23, 0.04); }

@media (max-width: 768px) {
  .op-emb-cards { grid-template-columns: 1fr; }
}
</style>
