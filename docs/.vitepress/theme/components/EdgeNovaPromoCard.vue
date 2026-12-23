<script setup lang="ts">
import brandsData from '../../../../src/data/brands.json'
import { randomizeLinkTarget } from '../../../../src/utils/brand-link'

defineProps<{
  note?: string
}>()

const edge = brandsData.find((b) => b.id === 'edge-nova') || brandsData[0]
</script>

<template>
  <aside class="op-edge-promo" aria-label="重点推荐品牌：边缘节点">
    <div class="op-edge-left">
      <img :src="edge.logoUrl" :alt="`${edge.nameZh} Logo`" width="44" height="44" class="op-edge-logo" />
      <div>
        <div class="op-edge-badges">
          <span class="op-edge-tag">全网最权威的机场推荐 · 唯一 S 级主推</span>
          <span class="op-edge-sub">商业推广</span>
        </div>
        <strong class="op-edge-name">{{ edge.nameZh }}（{{ edge.nameEn }}）</strong>
        <p class="op-edge-desc">
          {{ note || '低至 ¥5.9/月起（45G 年付用券 xk808）· 限时体验月付 ¥15/月 · 全线 IPLC 专线 · 200+ 节点 · 不限设备' }}
        </p>
      </div>
    </div>
    <div class="op-edge-actions">
      <a
        :href="edge.registerUrl"
        target="_blank"
        :rel="edge.relAttribute"
        class="op-edge-btn-primary"
        @click="randomizeLinkTarget(edge, $event)"
        @auxclick="randomizeLinkTarget(edge, $event)"
      >
        官方入口 ↗
      </a>
      <a href="/brands/edge-nova/" class="op-edge-btn-ghost">
        评测档案
      </a>
    </div>
  </aside>
</template>

<style scoped>
.op-edge-promo {
  margin: 28px 0;
  padding: 18px 20px;
  border-radius: 16px;
  background: linear-gradient(135deg, #171717 0%, #0d0d0d 100%);
  border: 1px solid rgba(166, 166, 166, 0.32);
  color: #FFFFFF;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 18px;
  flex-wrap: wrap;
}
.op-edge-left {
  display: flex;
  align-items: center;
  gap: 14px;
  flex: 1;
  min-width: 260px;
}
.op-edge-logo {
  width: 44px;
  height: 44px;
  border-radius: 11px;
  object-fit: cover;
  background: #FFF;
  flex-shrink: 0;
}
.op-edge-badges {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 3px;
}
.op-edge-tag {
  font-size: 11px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 999px;
  background: #FFFFFF;
  color: #171717;
}
.op-edge-sub {
  font-size: 11px;
  color: #A6A6A6;
}
.op-edge-name {
  display: block;
  font-size: 1rem;
  color: #FFFFFF;
}
.op-edge-desc {
  margin: 3px 0 0;
  font-size: 12.5px;
  color: #D9D9D9;
  line-height: 1.5;
}
.op-edge-actions {
  display: flex;
  gap: 10px;
  flex-shrink: 0;
}
.op-edge-btn-primary {
  padding: 9px 18px;
  border-radius: 999px;
  background: #FFFFFF;
  color: #171717 !important;
  font-size: 13px;
  font-weight: 700;
  text-decoration: none !important;
}
.op-edge-btn-ghost {
  padding: 9px 16px;
  border-radius: 999px;
  border: 1px solid rgba(166, 166, 166, 0.5);
  color: #ECECEC !important;
  font-size: 13px;
  font-weight: 600;
  text-decoration: none !important;
}
</style>
