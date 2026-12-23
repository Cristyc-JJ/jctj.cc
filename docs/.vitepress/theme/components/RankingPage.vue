<script setup lang="ts">
import { ref, computed } from 'vue'
import brandsData from '../../../../src/data/brands.json'
import { RANKING_ITEMS, type RankingTier } from '../../../../src/data/ranking'
import { RANKING_HISTORY } from '../../../../src/data/ranking-history'
import { randomizeLinkTarget } from '../../../../src/utils/brand-link'

type FilterKey = '全部' | 'S 级' | 'A 级' | 'B 级' | '月付' | '年付' | '不限时流量' | 'IEPL/IPLC'

const activeFilter = ref<FilterKey>('全部')
const filters: FilterKey[] = ['全部', 'S 级', 'A 级', 'B 级', '月付', '年付', '不限时流量', 'IEPL/IPLC']

const mergedList = computed(() => {
  return RANKING_ITEMS.map((r) => {
    const brand = brandsData.find((b) => b.id === r.brandId)!
    return { ...r, brand }
  })
})

const filteredList = computed(() => {
  const f = activeFilter.value
  if (f === '全部') return mergedList.value
  if (f === 'S 级') return mergedList.value.filter((x) => x.tier === 'S')
  if (f === 'A 级') return mergedList.value.filter((x) => x.tier === 'A')
  if (f === 'B 级') return mergedList.value.filter((x) => x.tier === 'B')
  return mergedList.value.filter((x) => x.filterTags.includes(f as any))
})

const tierS = computed(() => filteredList.value.filter((x) => x.tier === 'S'))
const tierA = computed(() => filteredList.value.filter((x) => x.tier === 'A'))
const tierB = computed(() => filteredList.value.filter((x) => x.tier === 'B'))

const expandedDims = ref<Record<string, boolean>>({})
function toggleDims(id: string) {
  expandedDims.value[id] = !expandedDims.value[id]
}
</script>

<template>
  <div class="op-ranking-page">
    <!-- 顶部标题与说明 -->
    <section class="op-rank-hero">
      <div class="op-rank-container">
        <span class="op-badge">JCTJ.CC · S/A/B 独立评级体系 · 更新于 2026-12-19</span>
        <h1 class="op-rank-h1">2026—2027 机场推荐排行榜｜12 家机场品牌资料与 S/A/B 分级比较</h1>
        <p class="op-rank-desc">
          本排行榜严格依据「套餐透明度、流量与倍率、线路资料、客户端支持、售后政策、运营证据完整度」六大维度分级。<strong>边缘节点（EdgeNova）</strong>为全站唯一 S 级重点推荐；其余 11 家依据已核验资料完整度分别进入 A 级候选推荐与 B 级观察名单，绝不把未实测的官方宣传包装为独立实测。
        </p>
        <div class="op-rank-meta-links">
          <a href="#criteria" class="op-btn-pearl-sm">查看六维评级标准 ↓</a>
          <a href="/compare/" class="op-btn-pearl-sm">双品牌横向对比 →</a>
          <a href="/value/" class="op-btn-pearl-sm">每 GB 成本计算器 →</a>
        </div>

        <!-- 筛选器 -->
        <div class="op-filter-bar" role="tablist" aria-label="排行榜筛选器">
          <button
            v-for="f in filters"
            :key="f"
            type="button"
            class="op-filter-pill"
            :class="{ 'is-active': activeFilter === f }"
            @click="activeFilter = f"
          >
            {{ f }}
          </button>
        </div>
      </div>
    </section>

    <div class="op-rank-container op-rank-body">
      <!-- S 级区域：黑曜石背景 -->
      <section v-if="tierS.length" class="op-tier-section">
        <div class="op-tier-head">
          <span class="op-tier-pill op-tier-s">S 级 · 重点推荐</span>
          <p>全站唯一重点推广与资料完整度最高品牌</p>
        </div>

        <article
          v-for="item in tierS"
          :key="item.brandId"
          class="op-obsidian-stage op-s-card"
        >
          <div class="op-card-header">
            <div class="op-brand-id">
              <img :src="item.brand.logoUrl" :alt="item.brand.nameZh" width="54" height="54" class="op-logo-lg" />
              <div>
                <div class="op-title-row">
                  <h2>{{ item.brand.nameZh }} · {{ item.brand.nameEn }}</h2>
                  <span class="op-badge op-badge-obsidian">{{ item.tierTitle }}</span>
                </div>
                <p class="op-rating-date">评级日期：{{ item.ratedAt }} · 适用标签：{{ item.filterTags.join(' / ') }}</p>
              </div>
            </div>
            <div v-if="item.evidenceScore !== null" class="op-score-box is-s">
              <span>证据综合参考</span>
              <strong>{{ item.evidenceScore.toFixed(1) }}</strong>
            </div>
          </div>

          <p class="op-basis-text">{{ item.ratingBasis }}</p>

          <div class="op-specs-4">
            <div class="op-spec-cell"><span>起步价 / 折后</span><strong>¥{{ item.brand.startingMonthlyPriceCny }}/月（折后 ¥{{ item.brand.discountedMonthlyPriceCny }}）</strong></div>
            <div class="op-spec-cell"><span>流量 / 倍率</span><strong>{{ item.brand.multiplier }} 倍率 · 码 {{ item.brand.couponCode }}</strong></div>
            <div class="op-spec-cell"><span>线路架构</span><strong>{{ item.brand.lineType }}</strong></div>
            <div class="op-spec-cell"><span>设备规则</span><strong>{{ item.brand.deviceLimit }}</strong></div>
          </div>

          <div class="op-pros-cons">
            <div>
              <h4>核心优势</h4>
              <ul><li v-for="(p, i) in item.pros" :key="i">{{ p }}</li></ul>
            </div>
            <div>
              <h4>注意事项与待核验</h4>
              <ul><li v-for="(c, i) in item.caveats" :key="i">{{ c }}</li></ul>
            </div>
          </div>

          <div class="op-card-footer">
            <div class="op-card-actions">
              <a :href="item.brand.registerUrl" target="_blank" :rel="item.brand.relAttribute" class="op-btn-white" @click="randomizeLinkTarget(item.brand, $event)" @auxclick="randomizeLinkTarget(item.brand, $event)">前往官方入口 ↗</a>
              <a :href="`/brands/${item.brand.slug}/`" class="op-btn-outline-silver">品牌档案</a>
              <a href="/2026/" class="op-btn-outline-silver">2026 深度推荐</a>
            </div>
            <button type="button" class="op-dim-toggle is-dark" @click="toggleDims(item.brandId)">
              {{ expandedDims[item.brandId] ? '收起六维依据 ▲' : '展开六维评价依据 ▼' }}
            </button>
          </div>

          <div v-if="expandedDims[item.brandId]" class="op-dims-panel is-dark">
            <div v-for="(dim, key) in item.dimensions" :key="key" class="op-dim-row">
              <strong>{{ dim.label }}</strong>
              <span>{{ dim.status }}</span>
              <em>{{ dim.sourceType }}</em>
            </div>
          </div>
        </article>
      </section>

      <!-- A 级区域：白色银灰玻璃 -->
      <section v-if="tierA.length" class="op-tier-section">
        <div class="op-tier-head">
          <span class="op-tier-pill op-tier-a">A 级 · 候选推荐</span>
          <p>具备明确月付起步价、公开 GB 流量配额及官方入口 HTTP 200 连通性</p>
        </div>

        <div class="op-a-grid">
          <article v-for="item in tierA" :key="item.brandId" class="op-glass-card op-a-card">
            <div class="op-card-header">
              <div class="op-brand-id">
                <img :src="item.brand.logoUrl" :alt="item.brand.nameZh" width="46" height="46" loading="lazy" class="op-logo-md" />
                <div>
                  <h3>{{ item.brand.nameZh }} <small>{{ item.brand.nameEn }}</small></h3>
                  <span class="op-badge">{{ item.tierTitle }}</span>
                </div>
              </div>
              <div v-if="item.evidenceScore !== null" class="op-score-box">
                <span>证据参考</span>
                <strong>{{ item.evidenceScore.toFixed(1) }}</strong>
              </div>
            </div>

            <p class="op-basis-text-light">{{ item.ratingBasis }}</p>

            <div class="op-specs-2">
              <div class="op-spec-cell-light"><span>起步价</span><strong>¥{{ item.brand.startingMonthlyPriceCny }}/月（折后 ¥{{ item.brand.discountedMonthlyPriceCny }}）</strong></div>
              <div class="op-spec-cell-light"><span>流量与优惠码</span><strong>{{ item.brand.startingQuota }}</strong></div>
              <div class="op-spec-cell-light"><span>线路架构</span><strong>{{ item.brand.lineType }}</strong></div>
              <div class="op-spec-cell-light"><span>设备规则</span><strong>{{ item.brand.deviceLimit }}</strong></div>
            </div>

            <div class="op-pros-cons-light">
              <p><strong>优势：</strong>{{ item.pros[0] }}</p>
              <p><strong>注意：</strong>{{ item.caveats[0] }}</p>
            </div>

            <div class="op-card-footer">
              <div class="op-card-actions">
                <a :href="item.brand.registerUrl" target="_blank" :rel="item.brand.relAttribute" class="op-btn-obsidian-sm" @click="randomizeLinkTarget(item.brand, $event)" @auxclick="randomizeLinkTarget(item.brand, $event)">官方入口 ↗</a>
                <a :href="`/brands/${item.brand.slug}/`" class="op-btn-pearl-sm">品牌档案</a>
              </div>
              <button type="button" class="op-dim-toggle" @click="toggleDims(item.brandId)">
                {{ expandedDims[item.brandId] ? '收起六维 ▲' : '六维依据 ▼' }}
              </button>
            </div>

            <div v-if="expandedDims[item.brandId]" class="op-dims-panel">
              <div v-for="(dim, key) in item.dimensions" :key="key" class="op-dim-row">
                <strong>{{ dim.label }}</strong>
                <span>{{ dim.status }}</span>
                <em>{{ dim.sourceType }}</em>
              </div>
            </div>
          </article>
        </div>
      </section>

      <!-- B 级区域：轻量观察卡片 -->
      <section v-if="tierB.length" class="op-tier-section">
        <div class="op-tier-head">
          <span class="op-tier-pill op-tier-b">B 级 · 观察名单</span>
          <p>已收录月付参考价与专线类型，但基础档 GB 配额待面板核验（或主域探测超时）</p>
        </div>

        <div class="op-b-grid">
          <article v-for="item in tierB" :key="item.brandId" class="op-b-card">
            <div class="op-b-top">
              <div class="op-brand-id">
                <img :src="item.brand.logoUrl" :alt="item.brand.nameZh" width="38" height="38" loading="lazy" class="op-logo-sm" />
                <div>
                  <h3>{{ item.brand.nameZh }}</h3>
                  <small>{{ item.brand.nameEn }}</small>
                </div>
              </div>
              <span class="op-badge">B 级观察</span>
            </div>
            <p class="op-b-basis">{{ item.ratingBasis }}</p>
            <div class="op-b-meta">
              <span>起步：¥{{ item.brand.startingMonthlyPriceCny }}/月（折后 ¥{{ item.brand.discountedMonthlyPriceCny }}）</span>
              <span>线路：{{ item.brand.lineType }}</span>
              <span>优惠码：<code>{{ item.brand.couponCode }}</code></span>
            </div>
            <p class="op-b-pending">待核验：{{ item.pendingChecks.join('；') }}</p>
            <div class="op-card-actions">
              <a :href="`/brands/${item.brand.slug}/`" class="op-btn-pearl-sm">查看档案</a>
              <a :href="item.brand.registerUrl" target="_blank" :rel="item.brand.relAttribute" class="op-btn-obsidian-sm" @click="randomizeLinkTarget(item.brand, $event)" @auxclick="randomizeLinkTarget(item.brand, $event)">官方入口 ↗</a>
            </div>
          </article>
        </div>
      </section>

      <!-- 六维评级标准与变更历史 -->
      <section id="criteria" class="op-glass-card op-criteria-box">
        <h2>S / A / B 六维评级标准与资料来源规则</h2>
        <p>本站不虚构实时测速或 AI 解锁保证，所有评级均基于可核查的公开证据与入口实测：</p>
        <ol>
          <li><strong>套餐与价格透明度</strong>：是否明示月付起步价、优惠码及长周期价格。</li>
          <li><strong>流量和倍率规则</strong>：是否明确标注每月 GB 配额与 1x/2x 倍率。</li>
          <li><strong>线路资料透明度</strong>：是否披露 IEPL / IPLC / BGP / 中转架构。</li>
          <li><strong>客户端支持</strong>：是否兼容 Clash / Mihomo / Shadowrocket / V2RayN。</li>
          <li><strong>退款与售后政策</strong>：退款条款及工单入口是否明确（未核验统一标「尚未验证」）。</li>
          <li><strong>运营记录与证据完整度</strong>：官方入口探测连通性及多站公开历史记录。</li>
        </ol>

        <h3>评级变更历史</h3>
        <ul class="op-history-list">
          <li v-for="(h, idx) in RANKING_HISTORY" :key="idx">
            <span class="op-badge">{{ h.date }}</span>
            <strong>{{ h.brandId }}</strong>（{{ h.previousTier }} → {{ h.newTier }} 级）：{{ h.reason }}
          </li>
        </ul>
      </section>
    </div>
  </div>
</template>

<style scoped>
.op-ranking-page {
  background: var(--op-white);
  color: var(--op-graphite);
  padding-bottom: 64px;
}
.op-rank-container {
  max-width: 1140px;
  margin: 0 auto;
  padding: 0 24px;
}
.op-rank-hero {
  padding: 44px 0 28px;
  border-bottom: 1px solid var(--op-silver-mist);
  background: linear-gradient(180deg, #FFFFFF 0%, #F5F5F4 100%);
}
.op-rank-h1 {
  margin: 14px 0 12px;
  font-size: clamp(1.7rem, 2.7vw, 2.3rem);
  font-weight: 800;
  color: var(--op-obsidian);
  line-height: 1.25;
}
.op-rank-desc {
  max-width: 820px;
  line-height: 1.75;
  font-size: 15px;
  margin: 0 0 18px;
}
.op-rank-meta-links {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 22px;
}
.op-filter-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.op-filter-pill {
  padding: 8px 16px;
  border-radius: 999px;
  border: 1px solid var(--op-pearl);
  background: var(--op-white);
  color: var(--op-obsidian);
  font-size: 13.5px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}
.op-filter-pill.is-active,
.op-filter-pill:hover {
  background: var(--op-obsidian);
  color: var(--op-white);
  border-color: var(--op-obsidian);
}

.op-rank-body {
  padding-top: 36px;
  display: flex;
  flex-direction: column;
  gap: 44px;
}
.op-tier-head {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 18px;
}
.op-tier-head p {
  margin: 0;
  font-size: 14px;
  color: #666;
}
.op-tier-pill {
  padding: 5px 14px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 700;
}
.op-tier-s { background: var(--op-obsidian); color: #FFF; }
.op-tier-a { background: var(--op-silver-mist); color: var(--op-obsidian); border: 1px solid var(--op-silver); }
.op-tier-b { background: var(--op-mist); color: #555; border: 1px solid var(--op-pearl); }

.op-s-card {
  padding: 28px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.op-card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  flex-wrap: wrap;
}
.op-brand-id {
  display: flex;
  align-items: center;
  gap: 12px;
}
.op-logo-lg { width: 54px; height: 54px; border-radius: 14px; object-fit: cover; background: #FFF; }
.op-logo-md { width: 46px; height: 46px; border-radius: 12px; object-fit: cover; border: 1px solid var(--op-pearl); background: #FFF; }
.op-logo-sm { width: 38px; height: 38px; border-radius: 10px; object-fit: cover; border: 1px solid var(--op-pearl); background: #FFF; }

.op-title-row { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; }
.op-title-row h2 { margin: 0; font-size: 1.4rem; color: #FFF; }
.op-rating-date { margin: 4px 0 0; font-size: 12px; color: #A6A6A6; }

.op-score-box {
  padding: 8px 14px;
  border-radius: 12px;
  background: var(--op-mist);
  border: 1px solid var(--op-pearl);
  text-align: center;
}
.op-score-box.is-s {
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.25);
  color: #FFF;
}
.op-score-box span { display: block; font-size: 11px; opacity: 0.75; }
.op-score-box strong { font-size: 1.35rem; font-weight: 800; }

.op-basis-text { margin: 0; color: #D9D9D9; font-size: 14.5px; line-height: 1.7; }
.op-basis-text-light { margin: 0; font-size: 13.8px; line-height: 1.65; color: var(--op-graphite); }

.op-specs-4 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; }
.op-spec-cell { background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.14); border-radius: 12px; padding: 10px 12px; }
.op-spec-cell span { display: block; font-size: 11px; color: #A6A6A6; }
.op-spec-cell strong { font-size: 13px; color: #FFF; }

.op-specs-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
.op-spec-cell-light { background: var(--op-mist); border: 1px solid var(--op-silver-mist); border-radius: 10px; padding: 9px 11px; }
.op-spec-cell-light span { display: block; font-size: 11px; color: #666; }
.op-spec-cell-light strong { font-size: 12.8px; color: var(--op-obsidian); }

.op-pros-cons { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.op-pros-cons h4 { margin: 0 0 6px; font-size: 13.5px; color: #FFF; }
.op-pros-cons ul { margin: 0; padding-left: 18px; font-size: 13px; color: #D9D9D9; line-height: 1.65; }
.op-pros-cons-light p { margin: 4px 0; font-size: 13px; line-height: 1.6; }

.op-a-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; }
.op-a-card { padding: 22px; display: flex; flex-direction: column; gap: 14px; }
.op-a-card h3 { margin: 0 0 4px; font-size: 1.1rem; color: var(--op-obsidian); }
.op-a-card h3 small { font-weight: 500; color: var(--op-silver); font-size: 0.85rem; }

.op-b-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
.op-b-card {
  background: var(--op-white);
  border: 1px solid var(--op-pearl);
  border-radius: 16px;
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.op-b-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; }
.op-b-top h3 { margin: 0; font-size: 1rem; color: var(--op-obsidian); }
.op-b-top small { color: #777; font-size: 12px; }
.op-b-basis { margin: 0; font-size: 13px; line-height: 1.6; color: #555; }
.op-b-meta { display: flex; flex-direction: column; gap: 3px; font-size: 12.5px; background: var(--op-mist); padding: 9px 11px; border-radius: 10px; }
.op-b-pending { margin: 0; font-size: 12px; color: #777; }

.op-card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: auto;
}
.op-card-actions { display: flex; flex-wrap: wrap; gap: 8px; }
.op-btn-white { display: inline-flex; align-items: center; padding: 9px 18px; border-radius: 999px; background: #FFF; color: #171717 !important; font-weight: 700; font-size: 13px; text-decoration: none !important; }
.op-btn-outline-silver { display: inline-flex; align-items: center; padding: 9px 16px; border-radius: 999px; border: 1px solid rgba(166,166,166,0.5); color: #ECECEC !important; font-weight: 600; font-size: 13px; text-decoration: none !important; }
.op-btn-obsidian-sm { display: inline-flex; align-items: center; padding: 8px 15px; border-radius: 999px; background: var(--op-obsidian); color: #FFF !important; font-weight: 600; font-size: 13px; text-decoration: none !important; }
.op-btn-pearl-sm { display: inline-flex; align-items: center; padding: 8px 15px; border-radius: 999px; background: var(--op-white); border: 1px solid var(--op-pearl); color: var(--op-obsidian) !important; font-weight: 600; font-size: 13px; text-decoration: none !important; }

.op-dim-toggle {
  background: transparent;
  border: none;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--op-obsidian);
  cursor: pointer;
}
.op-dim-toggle.is-dark { color: #D9D9D9; }

.op-dims-panel {
  border-top: 1px solid var(--op-silver-mist);
  padding-top: 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.op-dims-panel.is-dark { border-color: rgba(255,255,255,0.14); }
.op-dim-row {
  display: grid;
  grid-template-columns: 140px 1fr auto;
  gap: 10px;
  font-size: 12.5px;
  align-items: center;
}
.op-dim-row em {
  font-style: normal;
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(166,166,166,0.18);
}

.op-criteria-box { padding: 26px; }
.op-criteria-box h2 { margin: 0 0 10px; font-size: 1.25rem; color: var(--op-obsidian); }
.op-criteria-box h3 { margin: 20px 0 10px; font-size: 1.05rem; color: var(--op-obsidian); }
.op-criteria-box ol { margin: 0; padding-left: 20px; line-height: 1.8; font-size: 14px; }
.op-history-list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 8px; font-size: 13.5px; }

@media (max-width: 960px) {
  .op-specs-4, .op-b-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .op-a-grid, .op-pros-cons { grid-template-columns: 1fr; }
}
@media (max-width: 640px) {
  .op-specs-4, .op-specs-2, .op-b-grid { grid-template-columns: 1fr; }
  .op-dim-row { grid-template-columns: 1fr; gap: 2px; }
}
</style>
