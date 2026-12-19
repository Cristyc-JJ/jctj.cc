<script setup lang="ts">
// Pure SVG Line Architecture Diagram comparing 直连, 普通中转, BGP, and IEPL/IPLC
</script>

<template>
  <figure class="op-glass-card op-diagram-card">
    <figcaption class="op-diagram-title">机场跨境传输线路架构对比图解（直连 vs 中转 vs IEPL/IPLC）</figcaption>
    <svg viewBox="0 0 820 260" class="op-diagram-svg" role="img" aria-label="直连、普通中转与 IEPL IPLC 专线架构对比">
      <!-- Row 1: Direct -->
      <rect x="20" y="20" width="130" height="48" rx="10" fill="#F5F5F4" stroke="#D9D9D9"/>
      <text x="85" y="49" text-anchor="middle" fill="#171717" font-size="13" font-weight="600">本地客户端</text>
      <line x1="150" y1="44" x2="580" y2="44" stroke="#A6A6A6" stroke-width="2" stroke-dasharray="6 4"/>
      <text x="365" y="36" text-anchor="middle" fill="#666666" font-size="12">公网直连（易受晚高峰拥堵与跨境丢包影响）</text>
      <rect x="580" y="20" width="140" height="48" rx="10" fill="#F5F5F4" stroke="#D9D9D9"/>
      <text x="650" y="49" text-anchor="middle" fill="#171717" font-size="13" font-weight="600">海外落地节点</text>

      <!-- Row 2: Transit -->
      <rect x="20" y="102" width="130" height="48" rx="10" fill="#F5F5F4" stroke="#D9D9D9"/>
      <text x="85" y="131" text-anchor="middle" fill="#171717" font-size="13" font-weight="600">本地客户端</text>
      <line x1="150" y1="126" x2="290" y2="126" stroke="#383838" stroke-width="2"/>
      <rect x="290" y="102" width="150" height="48" rx="10" fill="#ECECEC" stroke="#A6A6A6"/>
      <text x="365" y="131" text-anchor="middle" fill="#171717" font-size="13" font-weight="600">国内 BGP 中转入口</text>
      <line x1="440" y1="126" x2="580" y2="126" stroke="#383838" stroke-width="2"/>
      <rect x="580" y="102" width="140" height="48" rx="10" fill="#F5F5F4" stroke="#D9D9D9"/>
      <text x="650" y="131" text-anchor="middle" fill="#171717" font-size="13" font-weight="600">海外落地节点</text>

      <!-- Row 3: IEPL / IPLC -->
      <rect x="20" y="184" width="130" height="48" rx="10" fill="#171717"/>
      <text x="85" y="213" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="600">本地客户端</text>
      <line x1="150" y1="208" x2="290" y2="208" stroke="#171717" stroke-width="2.5"/>
      <rect x="290" y="184" width="150" height="48" rx="10" fill="#171717" stroke="#A6A6A6"/>
      <text x="365" y="213" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="600">内网专线入口 (IPLC/IEPL)</text>
      <line x1="440" y1="208" x2="580" y2="208" stroke="#171717" stroke-width="3"/>
      <rect x="580" y="184" width="140" height="48" rx="10" fill="#171717"/>
      <text x="650" y="213" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="600">海外落地出口</text>
    </svg>
  </figure>
</template>

<style scoped>
.op-diagram-card {
  padding: 22px;
  margin: 24px 0;
}
.op-diagram-title {
  font-size: 14px;
  font-weight: 700;
  color: var(--op-obsidian);
  margin-bottom: 14px;
}
.op-diagram-svg {
  width: 100%;
  height: auto;
  display: block;
}
</style>
