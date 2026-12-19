<script setup lang="ts">
import { ref } from 'vue'
import brandsData from '../../../../src/data/brands.json'
import historyData from '../../../../src/data/brand-history.json'

const featuredBrand = brandsData.find((b) => b.isFeatured) || brandsData[0]
const otherBrands = brandsData.filter((b) => !b.isFeatured)
const allBrands = brandsData
const updates = historyData

const openFaq = ref<number | null>(0)
const faqs = [
  {
    q: 'JCTJ.CC（机场推荐）与普通机场导航站有什么区别？',
    a: '本站定位为中文机场推荐、品牌档案与网络知识平台。所有收录品牌均标注真实价格、优惠码、线路架构与核验日期，明确区分商业重点推荐与客观资料档案，不伪造测速截图或虚假评分。'
  },
  {
    q: '为什么全站只重点推荐「边缘节点」一家品牌？',
    a: '为避免把所有推广链接包装成同等“顶级推荐”，本站明确区分唯一重点推荐品牌（边缘节点 EdgeNova）与其余 11 家对比资料库品牌，并在商业入口处清晰标注 rel="sponsored" 推广属性。'
  },
  {
    q: '新手第一次购买机场建议选择月付还是年付？',
    a: '建议优先选择月付套餐进行实际网络环境验证。在确认本地宽带兼容、晚高峰可用性与客户端配置无误后，再考虑是否续费长周期套餐，以降低预付费风险。'
  },
  {
    q: '机场流量倍率 1x、2x 是什么意思？',
    a: '倍率决定消耗 1GB 实际流量时扣除的配额。1x 按实际流量 1:1 扣除；2x 则扣除 2GB。对比便宜机场或每 GB 成本时必须把常用节点倍率折算在内。'
  }
]

function toggleFaq(idx: number) {
  openFaq.value = openFaq.value === idx ? null : idx
}
</script>

<template>
  <div class="jctj-home">
    <!-- 第一屏：放大加丰富 H1 + 丰富副标题 + 右侧主推品牌卡片 -->
    <section class="op-section op-hero-section">
      <div class="op-container">
        <div class="op-hero-grid">
          <div class="op-hero-copy">
            <span class="op-badge op-hero-eyebrow">权威机场推荐 · 2026年底总结 × 2027新年选购前瞻</span>
            <h1 class="op-hero-h1">
              全网最权威的机场推荐：2026年底总结与2027新年稳定高速机场选购指南
            </h1>
            <p class="op-hero-lead">
              2026年底机场复盘 · 2027新年梯子选购前瞻 · IPLC/IEPL专线排行榜 · 明盘套餐对比
            </p>
            <p class="op-hero-sub">
              权威机场推荐致力于打造全网最权威的机场推荐与资料核验平台，聚焦2026年底总结、2027新年稳定高速机场、便宜月付及高性价比方案。统一收录12家机场真实Logo、优惠码与S/A/B分级档案，提供每GB成本计算器及全平台客户端教程。
            </p>
            <div class="op-hero-actions">
              <a href="/ranking/" class="op-btn-obsidian">查看 12 家机场排行榜</a>
              <a href="/2026/" class="op-btn-pearl">2026 推荐专题</a>
              <a href="/value/" class="op-btn-pearl">每 GB 成本计算器</a>
            </div>
          </div>

          <!-- 右侧：唯一主推品牌「边缘节点」精致卡片 -->
          <div class="op-obsidian-stage op-hero-featured-card">
            <div class="op-hf-header">
              <div class="op-hf-brand">
                <img
                  :src="featuredBrand.logoUrl"
                  :alt="`${featuredBrand.nameZh} Logo`"
                  width="46"
                  height="46"
                  class="op-hf-logo"
                />
                <div>
                  <span class="op-badge op-badge-obsidian">{{ featuredBrand.tierLabel }}</span>
                  <h2 class="op-hf-title">{{ featuredBrand.nameZh }} · {{ featuredBrand.nameEn }}</h2>
                </div>
              </div>
            </div>

            <p class="op-hf-desc">全线 IPLC 专线 · 200+ 全球节点 · 1x 倍率 · 不限同时在线设备数，兼容主流客户端。</p>

            <div class="op-hf-specs">
              <div class="op-hf-spec">
                <span>最低特惠（45G 年付用券）</span>
                <strong>低至 ¥5.9/月（码 {{ featuredBrand.couponCode }}）</strong>
              </div>
              <div class="op-hf-spec">
                <span>限时体验月付</span>
                <strong>¥15/月（常规 ¥22/月）</strong>
              </div>
              <div class="op-hf-spec">
                <span>线路架构</span>
                <strong>{{ featuredBrand.lineType }}</strong>
              </div>
              <div class="op-hf-spec">
                <span>设备与倍率</span>
                <strong>{{ featuredBrand.multiplier }} 倍率 · 不限设备</strong>
              </div>
            </div>

            <div class="op-hf-actions">
              <a
                :href="featuredBrand.registerUrl"
                target="_blank"
                :rel="featuredBrand.relAttribute"
                class="op-btn-white"
              >
                前往官方注册 ↗
              </a>
              <a href="/brands/edge-nova/" class="op-btn-outline-silver">
                完整品牌档案
              </a>
            </div>
            <p class="op-hf-footnote">商业披露：本站唯一重点推荐品牌，外链标注 rel="sponsored"。</p>
          </div>
        </div>

        <!-- 第一屏下方：5 大核心快捷入口 -->
        <div class="op-quick-strip">
          <a href="/guide/" class="op-quick-pill">机场推荐</a>
          <a href="/2026/" class="op-quick-pill">2026 年度总结</a>
          <a href="/2027/" class="op-quick-pill">2027 选购前瞻（首发）</a>
          <a href="/ranking/" class="op-quick-pill">机场排行榜</a>
          <a href="/brands/" class="op-quick-pill">机场品牌库</a>
        </div>
      </div>
    </section>

    <!-- 第二屏：12 家机场品牌资料卡片（含边缘节点） -->
    <section class="op-section op-section-alt">
      <div class="op-container">
        <div class="op-sec-head op-sec-head-row">
          <div>
            <span class="op-sec-num">02 / 12 BRAND ARCHIVES</span>
            <h2>12 家机场品牌资料卡片</h2>
            <p>统一收录全部 12 家机场真实官方 Logo、明盘月付起步价、专属优惠码与线路架构（含唯一重点推荐：边缘节点）。</p>
          </div>
          <a href="/brands/" class="op-btn-pearl">查看全部 12 家档案</a>
        </div>

        <div class="op-grid-3">
          <article
            v-for="brand in allBrands"
            :key="brand.id"
            class="op-glass-card op-brand-card"
            :class="{ 'is-featured-card': brand.isFeatured }"
          >
            <div class="op-brand-card-top">
              <div class="op-brand-card-id">
                <img
                  :src="brand.logoUrl"
                  :alt="`${brand.nameZh} Logo`"
                  width="44"
                  height="44"
                  loading="lazy"
                  class="op-brand-logo"
                />
                <div>
                  <h3>{{ brand.nameZh }}</h3>
                  <span v-if="brand.nameEn" class="op-en-sub">{{ brand.nameEn }}</span>
                </div>
              </div>
              <span class="op-brand-tag" :class="{ 'is-featured': brand.isFeatured }">
                {{ brand.isFeatured ? `主推 · 码 ${brand.couponCode}` : `码 ${brand.couponCode}` }}
              </span>
            </div>

            <p class="op-brand-summary">{{ brand.summary }}</p>

            <div class="op-brand-meta-row">
              <div>
                <span>月付起步</span>
                <strong>¥{{ brand.startingMonthlyPriceCny }}/月起<template v-if="brand.discountedMonthlyPriceCny && brand.discountedMonthlyPriceCny < brand.startingMonthlyPriceCny">（折后 ¥{{ brand.discountedMonthlyPriceCny }}）</template></strong>
              </div>
              <div>
                <span>线路架构</span>
                <strong>{{ brand.lineType }}</strong>
              </div>
            </div>

            <div class="op-brand-card-actions">
              <a :href="`/brands/${brand.slug}/`" class="op-btn-pearl-sm">查看档案</a>
              <a
                :href="brand.registerUrl"
                target="_blank"
                :rel="brand.relAttribute"
                class="op-btn-obsidian-sm"
              >
                官方入口 ↗
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- 第三屏：12 家机场完整排行榜数据表 -->
    <section class="op-section">
      <div class="op-container">
        <div class="op-sec-head op-sec-head-row">
          <div>
            <span class="op-sec-num">03 / FULL RANKING MATRIX</span>
            <h2>2026—2027 机场排行榜与套餐参数总表</h2>
            <p>集中对比全部 12 家品牌的线路架构、月付起步价、折后参考价、优惠码与起步流量配额。</p>
          </div>
          <a href="/ranking/" class="op-btn-obsidian">进入完整排行榜页</a>
        </div>

        <div class="op-glass-card op-table-wrap">
          <table class="op-home-table">
            <thead>
              <tr>
                <th>品牌（Logo）</th>
                <th>站内定位</th>
                <th>线路架构</th>
                <th>月付起步</th>
                <th>折后参考</th>
                <th>优惠码</th>
                <th>起步流量 / 备注</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="b in allBrands" :key="b.id" :class="{ 'is-featured-row': b.isFeatured }">
                <td>
                  <a :href="`/brands/${b.slug}/`" class="op-table-brand">
                    <img :src="b.logoUrl" :alt="b.nameZh" width="28" height="28" loading="lazy" class="op-table-logo" />
                    <span><strong>{{ b.nameZh }}</strong><small v-if="b.nameEn"> {{ b.nameEn }}</small></span>
                  </a>
                </td>
                <td>
                  <span class="op-brand-tag" :class="{ 'is-featured': b.isFeatured }">
                    {{ b.isFeatured ? '全站主推' : '对比档案' }}
                  </span>
                </td>
                <td>{{ b.lineType }}</td>
                <td>¥{{ b.startingMonthlyPriceCny }}/月</td>
                <td>
                  <strong v-if="b.discountedMonthlyPriceCny">¥{{ b.discountedMonthlyPriceCny }}/月</strong>
                  <span v-else>—</span>
                </td>
                <td><code>{{ b.couponCode }}</code></td>
                <td>{{ b.startingQuota }}</td>
                <td>
                  <a :href="b.registerUrl" target="_blank" :rel="b.relAttribute" class="op-table-link">注册 ↗</a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- 第四屏：机场推荐专题 -->
    <section class="op-section op-section-alt">
      <div class="op-container">
        <div class="op-sec-head">
          <span class="op-sec-num">04 / FEATURED TOPICS</span>
          <h2>机场推荐与选购专题</h2>
          <p>按使用时间维度与决策阶段拆分，避免同质化年度页面重复堆砌。</p>
        </div>
        <div class="op-grid-3">
          <a href="/2026/" class="op-glass-card op-card-pad">
            <span class="op-badge">2026 年度总结</span>
            <h3>2026 年度总结与机场推荐</h3>
            <p>复盘 2026 全年协议演进、专线价格下探与 12 家机场 S/A/B 实际表现。</p>
            <span class="op-card-link">阅读 2026 年度总结 →</span>
          </a>
          <a href="/2027/" class="op-glass-card op-card-pad">
            <span class="op-badge">全网最早发布</span>
            <h3>2027 机场选购前瞻</h3>
            <p>全网最早发布的 2027 前瞻指南，帮你在 2027 年直接用上稳定高速的好梯子。</p>
            <span class="op-card-link">阅读 2027 前瞻 →</span>
          </a>
          <a href="/guide/" class="op-glass-card op-card-pad">
            <span class="op-badge">避坑指南</span>
            <h3>机场选购指南</h3>
            <p>月付 vs 年付区别、如何看套餐流量与倍率、购买前必须核实的 5 项清单。</p>
            <span class="op-card-link">阅读选购指南 →</span>
          </a>
        </div>
      </div>
    </section>

    <!-- 第五屏：套餐对比与成本工具 -->
    <section class="op-section">
      <div class="op-container">
        <div class="op-sec-head">
          <span class="op-sec-num">05 / PLAN TOOLS</span>
          <h2>机场套餐对比与每 GB 成本工具</h2>
          <p>支持双品牌并排参数对照与交互式每 GB 真实流量单价测算。</p>
        </div>
        <div class="op-grid-3">
          <a href="/compare/" class="op-glass-card op-card-pad">
            <h3>双品牌横向对比</h3>
            <p>将边缘节点与其他品牌在协议、线路、倍率、优惠码与月付价格上逐项对照。</p>
            <span class="op-card-link">打开对比工具 →</span>
          </a>
          <a href="/ranking/" class="op-glass-card op-card-pad">
            <h3>S/A/B 分级排行榜</h3>
            <p>按六维透明证据筛选月付、年付、不限时流量与 IEPL/IPLC 专线服务。</p>
            <span class="op-card-link">查看排行榜 →</span>
          </a>
          <a href="/value/" class="op-glass-card op-card-pad">
            <h3>每 GB 成本计算器</h3>
            <p>输入套餐月费、流量配额与节点倍率，实时测算真实有效每 GB 流量单价。</p>
            <span class="op-card-link">使用成本计算器 →</span>
          </a>
        </div>
      </div>
    </section>

    <!-- 第六屏：机场线路与节点知识 -->
    <section class="op-section op-section-alt">
      <div class="op-container">
        <div class="op-sec-head">
          <span class="op-sec-num">06 / NETWORK & NODES</span>
          <h2>机场线路架构与节点百科</h2>
        </div>
        <div class="op-grid-2">
          <a href="/network/" class="op-glass-card op-card-pad">
            <span class="op-badge">线路百科</span>
            <h3>IEPL / IPLC / BGP / 中转 / 直连架构图解</h3>
            <p>深入解析内网专线、边界网关协议、公网中转与直连链路在跨境传输中的延迟、丢包与抗干扰特性。</p>
            <span class="op-card-link">阅读线路百科 →</span>
          </a>
          <a href="/nodes/" class="op-glass-card op-card-pad">
            <span class="op-badge">节点机制</span>
            <h3>节点地区、流量倍率与出口 IP 知识</h3>
            <p>解释流媒体/AI 服务对出口 IP 的识别机制、1x 与高倍率节点如何影响实际可用流量。</p>
            <span class="op-card-link">阅读节点知识 →</span>
          </a>
        </div>
      </div>
    </section>

    <!-- 第七屏：客户端与排障教程 -->
    <section class="op-section">
      <div class="op-container">
        <div class="op-sec-head">
          <span class="op-sec-num">07 / CLIENTS & TROUBLESHOOTING</span>
          <h2>客户端配置教程与故障排查</h2>
        </div>
        <div class="op-client-pills">
          <a href="/clients/#windows" class="op-glass-card op-client-card"><strong>Windows</strong><span>Clash Verge Rev / V2RayN</span></a>
          <a href="/clients/#macos" class="op-glass-card op-client-card"><strong>macOS</strong><span>Clash / Mihomo / Stash</span></a>
          <a href="/clients/#ios" class="op-glass-card op-client-card"><strong>iOS</strong><span>Shadowrocket / Stash</span></a>
          <a href="/troubleshooting/" class="op-glass-card op-client-card"><strong>故障排查</strong><span>订阅失败 / DNS / TUN 模式</span></a>
        </div>
      </div>
    </section>

    <!-- 第八屏：最新品牌资料更新 -->
    <section class="op-section op-section-alt">
      <div class="op-container">
        <div class="op-sec-head">
          <span class="op-sec-num">08 / VERIFICATION LOG</span>
          <h2>最新品牌资料更新记录</h2>
        </div>
        <div class="op-glass-card op-card-pad">
          <ul class="op-update-list">
            <li v-for="(item, i) in updates" :key="i">
              <span class="op-badge">{{ item.date }}</span>
              <strong>{{ item.changeType }}</strong>
              <span>{{ item.summary }}</span>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- 第九屏：FAQ 与新手入口 -->
    <section class="op-section">
      <div class="op-container">
        <div class="op-sec-head">
          <span class="op-sec-num">09 / FAQ</span>
          <h2>常见问题与新手入口</h2>
        </div>
        <div class="op-faq-list">
          <div v-for="(faq, idx) in faqs" :key="idx" class="op-glass-card op-faq-item">
            <button type="button" class="op-faq-q" :aria-expanded="openFaq === idx" @click="toggleFaq(idx)">
              <span>{{ faq.q }}</span>
              <span class="op-faq-icon">{{ openFaq === idx ? '−' : '+' }}</span>
            </button>
            <div v-show="openFaq === idx" class="op-faq-a">
              <p>{{ faq.a }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 第十屏：完整网站栏目索引 -->
    <section class="op-section op-section-alt">
      <div class="op-container">
        <div class="op-sec-head">
          <span class="op-sec-num">10 / SITE INDEX</span>
          <h2>权威机场推荐完整网站栏目索引</h2>
        </div>
        <div class="op-index-grid">
          <div class="op-index-col">
            <h4>机场推荐</h4>
            <a href="/2026/">2026 机场推荐</a>
            <a href="/2027/">2027 机场推荐</a>
            <a href="/guide/">新手选购指南</a>
          </div>
          <div class="op-index-col">
            <h4>排行榜与对比</h4>
            <a href="/ranking/">S/A/B 排行榜</a>
            <a href="/value/">每 GB 性价比排行</a>
            <a href="/compare/">品牌横向对比</a>
            <a href="/tools/">翻墙工具下载</a>
          </div>
          <div class="op-index-col">
            <h4>品牌档案库</h4>
            <a href="/brands/">12 家品牌总览</a>
            <a href="/brands/edge-nova/">边缘节点 (重点推荐)</a>
            <a href="/brands/jilianyun/">极连云档案</a>
            <a href="/brands/guangnianti/">光年梯档案</a>
          </div>
          <div class="op-index-col">
            <h4>百科与教程</h4>
            <a href="/network/">线路架构百科</a>
            <a href="/nodes/">节点与出口 IP</a>
            <a href="/clients/">客户端教程</a>
            <a href="/troubleshooting/">故障排查手册</a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.jctj-home {
  background: var(--op-white);
  color: var(--op-graphite);
}

.op-section {
  padding: 52px 24px;
}

.op-section-alt {
  background: var(--op-mist);
  border-top: 1px solid var(--op-silver-mist);
  border-bottom: 1px solid var(--op-silver-mist);
}

.op-container {
  max-width: 1140px;
  margin: 0 auto;
}

/* Screen 1 Hero */
.op-hero-section {
  padding-top: 56px;
  padding-bottom: 44px;
}

.op-hero-grid {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 48px;
  align-items: center;
}

.op-hero-copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.op-hero-eyebrow {
  align-self: flex-start;
}

.op-hero-h1 {
  margin: 14px 0 12px;
  font-size: clamp(1.85rem, 2.75vw, 2.45rem);
  font-weight: 800;
  line-height: 1.24;
  color: var(--op-obsidian);
  letter-spacing: -0.02em;
}

.op-hero-lead {
  margin: 0 0 12px;
  font-size: 1.02rem;
  font-weight: 600;
  color: var(--op-obsidian);
  line-height: 1.5;
}

.op-hero-sub {
  font-size: 0.94rem;
  line-height: 1.75;
  color: #555555;
  max-width: 520px;
  margin: 0 0 24px;
}

.op-hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

/* Hero Featured Right Card */
.op-hero-featured-card {
  width: 100%;
  max-width: 410px;
  justify-self: end;
  padding: 22px 24px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.op-hf-brand {
  display: flex;
  align-items: center;
  gap: 12px;
}

.op-hf-logo {
  width: 46px;
  height: 46px;
  border-radius: 12px;
  object-fit: cover;
  background: #FFFFFF;
  border: 1px solid rgba(255, 255, 255, 0.25);
}

.op-hf-title {
  margin: 4px 0 0;
  font-size: 1.22rem;
  font-weight: 750;
  color: #FFFFFF;
}

.op-hf-desc {
  margin: 0;
  font-size: 13px;
  line-height: 1.6;
  color: #D9D9D9;
}

.op-hf-specs {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

.op-hf-spec {
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 10px;
  padding: 9px 11px;
}

.op-hf-spec span {
  display: block;
  font-size: 11px;
  color: #A6A6A6;
  margin-bottom: 2px;
}

.op-hf-spec strong {
  font-size: 12.5px;
  color: #FFFFFF;
  line-height: 1.35;
  display: block;
}

.op-hf-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.op-btn-white {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 10px 14px;
  border-radius: 999px;
  background: #FFFFFF;
  color: #171717 !important;
  font-weight: 700;
  font-size: 13px;
  text-decoration: none !important;
}

.op-btn-outline-silver {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 10px 14px;
  border-radius: 999px;
  border: 1px solid rgba(166, 166, 166, 0.5);
  color: #ECECEC !important;
  font-weight: 600;
  font-size: 13px;
  text-decoration: none !important;
}

.op-hf-footnote {
  margin: 0;
  font-size: 11px;
  color: #888888;
}

.op-quick-strip {
  margin-top: 36px;
  padding-top: 20px;
  border-top: 1px solid var(--op-silver-mist);
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.op-quick-pill {
  padding: 7px 16px;
  border-radius: 999px;
  background: var(--op-mist);
  border: 1px solid var(--op-pearl);
  color: var(--op-obsidian);
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.2s ease;
}

.op-quick-pill:hover {
  background: var(--op-obsidian);
  color: var(--op-white);
  border-color: var(--op-obsidian);
}

/* Section Headers */
.op-sec-head {
  margin-bottom: 26px;
}

.op-sec-head-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 20px;
  flex-wrap: wrap;
}

.op-sec-num {
  display: block;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: var(--op-silver);
  margin-bottom: 6px;
}

.op-sec-head h2 {
  font-size: clamp(1.5rem, 2.5vw, 2rem);
  font-weight: 750;
  color: var(--op-obsidian);
  margin: 0 0 8px;
}

.op-sec-head p {
  color: var(--op-graphite);
  margin: 0;
}

/* Grids */
.op-grid-2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 22px;
}

.op-grid-3 {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}

.op-card-pad {
  padding: 24px;
  text-decoration: none;
  color: inherit;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.op-card-pad h3 {
  margin: 4px 0 0;
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--op-obsidian);
}

.op-card-pad p {
  margin: 0;
  font-size: 14.5px;
  line-height: 1.7;
  color: var(--op-graphite);
}

.op-card-link {
  margin-top: auto;
  padding-top: 8px;
  font-size: 14px;
  font-weight: 600;
  color: var(--op-obsidian);
}

/* 11 Brand Cards */
.op-brand-card {
  padding: 22px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.op-brand-card.is-featured-card {
  border: 1.5px solid var(--op-obsidian);
  box-shadow: 0 14px 32px -12px rgba(23, 23, 23, 0.14);
}

.op-brand-card-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 10px;
}

.op-brand-card-id {
  display: flex;
  align-items: center;
  gap: 12px;
}

.op-brand-logo {
  width: 44px;
  height: 44px;
  border-radius: 11px;
  object-fit: cover;
  border: 1px solid var(--op-pearl);
  background: #FFFFFF;
}

.op-brand-card-id h3 {
  margin: 0;
  font-size: 1.1rem;
  font-weight: 750;
  color: var(--op-obsidian);
}

.op-en-sub {
  font-size: 12.5px;
  color: var(--op-silver);
  font-weight: 500;
}

.op-brand-tag {
  font-size: 11.5px;
  font-weight: 600;
  padding: 3px 10px;
  border-radius: 999px;
  background: var(--op-silver-mist);
  color: var(--op-obsidian);
  white-space: nowrap;
}

.op-brand-tag.is-featured {
  background: var(--op-obsidian);
  color: var(--op-white);
}

.op-brand-summary {
  margin: 0;
  font-size: 13.8px;
  line-height: 1.65;
  color: var(--op-graphite);
  flex: 1;
}

.op-brand-meta-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  padding: 12px;
  border-radius: 12px;
  background: var(--op-mist);
  border: 1px solid var(--op-silver-mist);
}

.op-brand-meta-row span {
  display: block;
  font-size: 11.5px;
  color: #666;
}

.op-brand-meta-row strong {
  font-size: 13px;
  color: var(--op-obsidian);
}

.op-brand-card-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.op-btn-pearl-sm,
.op-btn-obsidian-sm {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 9px 14px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 600;
  text-decoration: none !important;
}

.op-btn-pearl-sm {
  background: var(--op-white);
  color: var(--op-obsidian) !important;
  border: 1px solid var(--op-pearl);
}

.op-btn-obsidian-sm {
  background: var(--op-obsidian);
  color: var(--op-white) !important;
}

/* Home Ranking Table */
.op-table-wrap {
  padding: 8px;
  overflow-x: auto;
}

.op-home-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
  min-width: 860px;
}

.op-home-table th {
  text-align: left;
  padding: 14px 14px;
  background: var(--op-mist);
  color: var(--op-obsidian);
  font-weight: 700;
  border-bottom: 1px solid var(--op-pearl);
}

.op-home-table td {
  padding: 13px 14px;
  border-bottom: 1px solid var(--op-silver-mist);
  vertical-align: middle;
}

.op-home-table tr.is-featured-row {
  background: rgba(23, 23, 23, 0.03);
}

.op-table-brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: var(--op-obsidian);
}

.op-table-logo {
  width: 28px;
  height: 28px;
  border-radius: 7px;
  object-fit: cover;
  border: 1px solid var(--op-pearl);
}

.op-table-link {
  font-weight: 600;
  color: var(--op-obsidian);
  text-decoration: none;
}

/* Clients */
.op-client-pills {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

.op-client-card {
  padding: 20px;
  text-decoration: none;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.op-client-card strong {
  color: var(--op-obsidian);
  font-size: 1.05rem;
}

.op-client-card span {
  color: var(--op-graphite);
  font-size: 13.5px;
}

/* Updates */
.op-update-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.op-update-list li {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  font-size: 14.5px;
}

/* FAQ */
.op-faq-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.op-faq-item {
  overflow: hidden;
}

.op-faq-q {
  width: 100%;
  background: transparent;
  border: none;
  padding: 20px 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  text-align: left;
  font-size: 16px;
  font-weight: 650;
  color: var(--op-obsidian);
  cursor: pointer;
}

.op-faq-icon {
  font-size: 20px;
  color: var(--op-silver);
}

.op-faq-a {
  padding: 0 24px 20px;
  color: var(--op-graphite);
  line-height: 1.75;
}

/* Site Index */
.op-index-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 24px;
}

.op-index-col {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.op-index-col h4 {
  margin: 0 0 6px;
  font-size: 14px;
  font-weight: 700;
  color: var(--op-obsidian);
}

.op-index-col a {
  font-size: 14px;
  color: var(--op-graphite);
  text-decoration: none;
}

.op-index-col a:hover {
  color: var(--op-obsidian);
  text-decoration: underline;
}

@media (max-width: 1024px) {
  .op-hero-grid {
    grid-template-columns: 1fr;
    gap: 28px;
  }
  .op-grid-3 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .op-client-pills, .op-index-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .op-section {
    padding: 40px 16px;
  }
  .op-grid-2, .op-grid-3, .op-hf-specs, .op-client-pills, .op-index-grid {
    grid-template-columns: 1fr;
  }
  .op-hero-featured-card {
    padding: 22px 18px;
  }
}
</style>
