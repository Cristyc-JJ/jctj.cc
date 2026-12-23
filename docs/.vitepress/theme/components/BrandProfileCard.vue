<script setup lang="ts">
import { computed } from 'vue'
import brandsData from '../../../../src/data/brands.json'
import sourcesData from '../../../../src/data/brand-sources.json'
import { randomizeLinkTarget } from '../../../../src/utils/brand-link'

const props = defineProps<{
  slug: string
}>()

const brand = computed(() => brandsData.find((b) => b.slug === props.slug))
const source = computed(() => sourcesData.find((s) => s.brandId === props.slug))
</script>

<template>
  <div v-if="brand" class="op-profile-wrap">
    <div :class="brand.isFeatured ? 'op-obsidian-stage op-profile-card' : 'op-glass-card op-profile-card'">
      <div class="op-profile-head">
        <div class="op-profile-id">
          <img
            v-if="brand.logoUrl"
            :src="brand.logoUrl"
            :alt="`${brand.nameZh} Logo`"
            width="54"
            height="54"
            class="op-profile-logo"
          />
          <div v-else class="op-profile-monogram" :class="{ 'is-dark': !brand.isFeatured }">{{ brand.logoMark }}</div>
          <div>
            <span class="op-badge" :class="{ 'op-badge-obsidian': brand.isFeatured }">{{ brand.tierLabel }}</span>
            <h2 class="op-profile-name">
              {{ brand.nameZh }}<span v-if="brand.nameEn">（{{ brand.nameEn }}）</span>
            </h2>
          </div>
        </div>
        <a
          :href="brand.registerUrl"
          target="_blank"
          :rel="brand.relAttribute"
          :class="brand.isFeatured ? 'op-btn-white-sm' : 'op-btn-obsidian'"
          @click="randomizeLinkTarget(brand, $event)"
          @auxclick="randomizeLinkTarget(brand, $event)"
        >
          访问官方入口 ↗
        </a>
      </div>

      <p class="op-profile-summary">{{ brand.summary }}</p>

      <div class="op-profile-grid">
        <div class="op-kv"><span>核验状态</span><strong>{{ brand.verificationStatus }}</strong></div>
        <div class="op-kv"><span>核验日期</span><strong>{{ brand.verifiedAt }}</strong></div>
        <div class="op-kv"><span>线路类型</span><strong>{{ brand.lineType }}</strong></div>
        <div class="op-kv"><span>节点规模</span><strong>{{ brand.nodeCount }}</strong></div>
        <div class="op-kv"><span>流量倍率</span><strong>{{ brand.multiplier }}</strong></div>
        <div class="op-kv"><span>设备数量限制</span><strong>{{ brand.deviceLimit }}</strong></div>
        <div class="op-kv"><span>协议类型</span><strong>{{ brand.protocols }}</strong></div>
        <div class="op-kv"><span>支持客户端</span><strong>{{ brand.supportedClients.join(' / ') }}</strong></div>
        <div class="op-kv"><span>月付起步参考</span><strong>¥{{ brand.startingMonthlyPriceCny }}/月起<template v-if="brand.discountedMonthlyPriceCny && brand.discountedMonthlyPriceCny < brand.startingMonthlyPriceCny">（折后 ¥{{ brand.discountedMonthlyPriceCny }}）</template></strong></div>
        <div class="op-kv"><span>优惠码</span><strong>{{ brand.couponCode }}</strong></div>
        <div class="op-kv"><span>起步流量 / 套餐</span><strong>{{ brand.startingQuota }}</strong></div>
        <div class="op-kv"><span>退款与试用政策</span><strong>{{ brand.refundPolicy }}</strong></div>
      </div>

      <div v-if="source" class="op-profile-source">
        <span>来源探测：{{ source.probeStatus }} · 页面标题：{{ source.pageTitle }} · </span>
        <a :href="source.sourceUrl" target="_blank" :rel="brand.relAttribute">官方入口地址</a>
      </div>
    </div>
  </div>
</template>

<style scoped>
.op-profile-wrap {
  margin: 24px 0;
}
.op-profile-card {
  padding: 28px;
}
.op-profile-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}
.op-profile-id {
  display: flex;
  align-items: center;
  gap: 16px;
}
.op-profile-logo {
  width: 54px;
  height: 54px;
  border-radius: 14px;
  object-fit: cover;
  background: #FFFFFF;
  border: 1px solid var(--op-pearl);
}
.op-profile-monogram {
  width: 52px;
  height: 52px;
  border-radius: 14px;
  background: #FFFFFF;
  color: #171717;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  font-size: 16px;
  border: 1px solid var(--op-pearl);
}
.op-profile-monogram.is-dark {
  background: var(--op-obsidian);
  color: #FFFFFF;
}
.op-profile-name {
  margin: 6px 0 0 !important;
  padding: 0 !important;
  border: none !important;
  font-size: 1.45rem !important;
  color: inherit !important;
}
.op-btn-white-sm {
  display: inline-flex;
  align-items: center;
  padding: 10px 20px;
  border-radius: 999px;
  background: #FFFFFF;
  color: #171717 !important;
  font-weight: 700;
  font-size: 14px;
  text-decoration: none !important;
}
.op-profile-summary {
  margin: 18px 0;
  line-height: 1.75;
  opacity: 0.92;
}
.op-profile-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}
.op-kv {
  padding: 12px 14px;
  border-radius: 12px;
  background: rgba(166, 166, 166, 0.08);
  border: 1px solid rgba(166, 166, 166, 0.22);
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.op-kv span {
  font-size: 12px;
  opacity: 0.72;
}
.op-kv strong {
  font-size: 14px;
}
.op-profile-source {
  margin-top: 18px;
  padding-top: 14px;
  border-top: 1px solid rgba(166, 166, 166, 0.25);
  font-size: 12.5px;
  opacity: 0.85;
}
@media (max-width: 640px) {
  .op-profile-grid {
    grid-template-columns: 1fr;
  }
}
</style>
