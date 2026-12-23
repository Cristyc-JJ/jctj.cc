<script setup lang="ts">
import { ref, computed } from 'vue'
import brandsData from '../../../../src/data/brands.json'
import historyData from '../../../../src/data/brand-history.json'
import { RANKING_ITEMS } from '../../../../src/data/ranking'
import { randomizeLinkTarget } from '../../../../src/utils/brand-link'

const featuredBrand = brandsData.find((b) => b.isFeatured) || brandsData[0]
const allBrands = brandsData
const updates = historyData

const rankedBrands = computed(() =>
  RANKING_ITEMS.map((r) => ({
    ...r,
    brand: brandsData.find((b) => b.id === r.brandId)!
  }))
)

const tierS = computed(() => rankedBrands.value.filter((x) => x.tier === 'S'))
const tierA = computed(() => rankedBrands.value.filter((x) => x.tier === 'A'))
const tierB = computed(() => rankedBrands.value.filter((x) => x.tier === 'B'))

const openFaq = ref<number | null>(0)
const faqs = [
  {
    q: '权威机场推荐（JCTJ.CC）与普通机场导航站有什么区别？',
    a: '本站定位为以「机场推荐」与「梯子推荐」为核心的中文网络知识与品牌档案平台。所有收录品牌均标注明盘价格、优惠码、线路架构与更新日期，明确区分唯一 S 级重点推荐（边缘节点）与其余 11 家对比资料档案，专注线路架构与实际使用体验。'
  },
  {
    q: '为什么全站只重点推荐「边缘节点」一家品牌？',
    a: '为避免把所有推广链接包装成同等“顶级推荐”，本站建立六维证据评级体系：仅将全线 IPLC、1x 倍率、不限设备且公开资料最完整的边缘节点（EdgeNova）列为 S 级重点推荐，其余 11 家按透明度客观归入 A 级候选或 B 级观察名单。'
  },
  {
    q: '“机场推荐”和“梯子推荐”是一回事吗？新手怎么选？',
    a: '在日常搜索中，“梯子”泛指能够访问海外网络的代理工具与服务总称，而“机场”专指提供多地区节点订阅链接的服务平台（需配合 Clash、Shadowrocket、v2rayN 等客户端使用）。新手建议先从月付或边缘节点 ¥15 限时体验月付起步，确认本地宽带兼容性后再考虑长期方案。'
  },
  {
    q: '机场流量倍率 1x、2x 是什么意思？怎么避免流量缩水？',
    a: '倍率决定消耗 1GB 实际流量时扣除的配额。1x 按实际流量 1:1 扣除；2x 则扣除 2GB。对比便宜机场或每 GB 成本时必须把常用节点倍率折算在内，并在客户端开启 Rule 规则分流模式。'
  }
]

function toggleFaq(idx: number) {
  openFaq.value = openFaq.value === idx ? null : idx
}
</script>

<template>
  <div class="jctj-home">
    <!-- 1. 首屏：机场推荐核心介绍 + 重点推荐边缘节点卡片 -->
    <section class="op-section op-hero-section">
      <div class="op-container">
        <div class="op-hero-grid">
          <div class="op-hero-copy">
            <span class="op-badge op-hero-eyebrow">权威机场推荐 · 全网最权威的机场推荐平台</span>
            <h1 class="op-hero-h1">
              全网最权威的机场推荐：2026-2027机场推荐榜与梯子推荐指南
            </h1>
            <p class="op-hero-lead">
              以「机场推荐」为核心、兼顾「梯子推荐」与线路科普 · 12 家品牌 S/A/B 客观核验
            </p>
            <p class="op-hero-sub">
              欢迎来到<strong>权威机场推荐</strong>。面对网络上真假难辨的机场测评与梯子广告，本站从<strong>品牌资料核验、IPLC/IEPL 专线架构、明盘月付门槛、1x 流量倍率</strong>与<strong>客户端生态</strong>五个维度出发，为你梳理清晰透明的 2026-2027 机场推荐与梯子选购体系。
            </p>
            <div class="op-hero-actions">
              <a href="/ranking/" class="op-btn-obsidian">进入 S/A/B 机场排行榜</a>
              <a href="/tizi/" class="op-btn-pearl">2026-2027 梯子推荐专题</a>
              <a href="/value/" class="op-btn-pearl">每 GB 成本计算器</a>
            </div>
          </div>

          <!-- 右侧：唯一 S 级重点推荐「边缘节点」卡片 -->
          <div class="op-obsidian-stage op-hero-featured-card">
            <div class="op-hf-header">
              <div class="op-hf-brand">
                <img
                  :src="featuredBrand.logoUrl"
                  :alt="`${featuredBrand.nameZh} 官方 Logo`"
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

            <p class="op-hf-desc">全线 IPLC 专线 · 200+ 全球节点 · 1x 倍率 · 不限同时在线设备数，原生兼容主流客户端。</p>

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
                @click="randomizeLinkTarget(featuredBrand, $event)"
                @auxclick="randomizeLinkTarget(featuredBrand, $event)"
              >
                前往官方注册 ↗
              </a>
              <a href="/brands/edge-nova/" class="op-btn-outline-silver">
                完整评测档案
              </a>
            </div>
            <p class="op-hf-footnote">全站唯一 S 级重点推荐 · 官方推广注册通道</p>
          </div>
        </div>

        <!-- 首屏下方核心快捷入口 -->
        <div class="op-quick-strip">
          <a href="/ranking/" class="op-quick-pill">机场推荐榜</a>
          <a href="/tizi/" class="op-quick-pill">梯子推荐</a>
          <a href="/2026/" class="op-quick-pill">2026 年度总结</a>
          <a href="/2027/" class="op-quick-pill">2027 选购前瞻</a>
          <a href="/brands/" class="op-quick-pill">12 家品牌评测</a>
          <a href="/tools/" class="op-quick-pill">翻墙工具下载</a>
        </div>
      </div>
    </section>

    <!-- 2. 原创导读：机场推荐与梯子选购的核心方法论 -->
    <section class="op-section op-section-alt">
      <div class="op-container">
        <div class="op-sec-head">
          <span class="op-sec-num">01 / EDITORIAL METHODOLOGY</span>
          <h2>为什么你需要一份真正透明的「机场推荐与梯子推荐」指南？</h2>
        </div>
        <div class="op-editorial-prose op-glass-card">
          <p>
            在中文互联网搜索「机场推荐」或「梯子推荐」时，大多数页面充斥着无依据的“千兆测速截图”与“全员五星好评”，却对决定实际体验的<strong>跨境传输架构、流量倍率陷阱、设备并发限制</strong>和<strong>预付费风险</strong>避而不谈。权威机场推荐（JCTJ.CC）坚持以数字出版标准建档：我们不把所有商业推广包装成同一梯队，而是建立六维证据核验体系——明确区分「公开可核验参数」「本站独立 HTTP 连通性探测」与「尚未验证（待面板登录后核对）」。
          </p>
          <p>
            无论你是寻找<strong>稳定机场</strong>用于跨境远程办公、需要低延迟<strong>高速机场</strong>支持 AI 开发工具（ChatGPT、Claude、Gemini、Cursor），还是预算敏感希望从<strong>便宜月付梯子</strong>入门试错，都可以先通过本站的 <a href="/ranking/">S/A/B 机场排行榜</a> 锁定候选范围，再结合 <a href="/tizi/">梯子推荐专题</a> 与 <a href="/value/">每 GB 成本计算器</a> 做出理性决策。
          </p>
        </div>
      </div>
    </section>

    <!-- 3. S / A / B 级品牌分区总览 -->
    <section class="op-section">
      <div class="op-container">
        <div class="op-sec-head op-sec-head-row">
          <div>
            <span class="op-sec-num">02 / S-A-B TIER SYSTEM</span>
            <h2>S / A / B 级机场品牌分区（六维证据分级）</h2>
            <p>按套餐透明度、流量与倍率、线路披露、客户端兼容、售后条款与运营证据完整度划分三档。</p>
          </div>
          <a href="/ranking/" class="op-btn-obsidian">进入交互式筛选榜单 →</a>
        </div>

        <div class="op-tier-overview-grid">
          <div class="op-obsidian-stage op-tier-box">
            <span class="op-badge op-badge-obsidian">S 级 · 唯一重点推荐 ({{ tierS.length }} 家)</span>
            <h3>全线 IPLC 专线 · 1x 倍率 · 不限设备</h3>
            <p>适合追求多终端协同、晚高峰低抖动与低门槛试错的主力用户。</p>
            <ul>
              <li v-for="item in tierS" :key="item.brandId">
                <a :href="`/brands/${item.brand.slug}/`" class="op-tier-link-light">
                  <strong>{{ item.brand.nameZh }}（{{ item.brand.nameEn }}）</strong> — 45G 年付用券低至 ¥5.9/月 · 限时体验月付 ¥15
                </a>
              </li>
            </ul>
          </div>

          <div class="op-glass-card op-tier-box">
            <span class="op-badge">A 级 · 候选推荐 ({{ tierA.length }} 家)</span>
            <h3>明盘月付 · 明确 GB 配额 · HTTP 200</h3>
            <p>公开资料已明确起步月付价格、GB 流量与优惠码，适合按预算与流量习惯横向挑选。</p>
            <ul>
              <li v-for="item in tierA" :key="item.brandId">
                <a :href="`/brands/${item.brand.slug}/`">
                  <strong>{{ item.brand.nameZh }}</strong>（¥{{ item.brand.discountedMonthlyPriceCny }}/月起 · {{ item.brand.lineType }}）
                </a>
              </li>
            </ul>
          </div>

          <div class="op-glass-card op-tier-box">
            <span class="op-badge">B 级 · 观察名单 ({{ tierB.length }} 家)</span>
            <h3>专线与折后价已录 · 细节待面板复核</h3>
            <p>已确认专线架构与 7 折参考价，因基础档 GB 配额待登录后核实（或主域探测超时）暂列观察。</p>
            <ul>
              <li v-for="item in tierB" :key="item.brandId">
                <a :href="`/brands/${item.brand.slug}/`">
                  <strong>{{ item.brand.nameZh }}</strong>（折后 ¥{{ item.brand.discountedMonthlyPriceCny }}/月起 · {{ item.brand.lineType }}）
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. 机场品牌资料库（12 家卡片） -->
    <section class="op-section op-section-alt">
      <div class="op-container">
        <div class="op-sec-head op-sec-head-row">
          <div>
            <span class="op-sec-num">03 / 12 BRAND ARCHIVES</span>
            <h2>12 家机场品牌资料库与评测入口</h2>
            <p>统一收录全部 12 家机场官方品牌图标、明盘价格、专属优惠码与线路架构。</p>
          </div>
          <a href="/brands/" class="op-btn-pearl">查看全部 12 家评测中心</a>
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
                  :alt="`${brand.nameZh} 官方 Logo`"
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
                {{ brand.isFeatured ? `S级主推 · 码 ${brand.couponCode}` : `码 ${brand.couponCode}` }}
              </span>
            </div>

            <p class="op-brand-summary">{{ brand.summary }}</p>

            <div class="op-brand-meta-row">
              <div>
                <span>{{ brand.isFeatured ? '特惠 / 体验价' : '月付起步' }}</span>
                <strong v-if="brand.isFeatured">低至 ¥5.9/月(45G用券) · 月付 ¥15</strong>
                <strong v-else>¥{{ brand.startingMonthlyPriceCny }}/月起<template v-if="brand.discountedMonthlyPriceCny && brand.discountedMonthlyPriceCny < brand.startingMonthlyPriceCny">（折后 ¥{{ brand.discountedMonthlyPriceCny }}）</template></strong>
              </div>
              <div>
                <span>线路架构</span>
                <strong>{{ brand.lineType }}</strong>
              </div>
            </div>

            <div class="op-brand-card-actions">
              <a :href="`/brands/${brand.slug}/`" class="op-btn-pearl-sm">查看评测</a>
              <a
                :href="brand.registerUrl"
                target="_blank"
                :rel="brand.relAttribute"
                class="op-btn-obsidian-sm"
                @click="randomizeLinkTarget(brand, $event)"
                @auxclick="randomizeLinkTarget(brand, $event)"
              >
                官方入口 ↗
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- 5. 完整机场排行榜数据表 -->
    <section class="op-section">
      <div class="op-container">
        <div class="op-sec-head op-sec-head-row">
          <div>
            <span class="op-sec-num">04 / FULL RANKING MATRIX</span>
            <h2>2026-2027 完整机场排行榜与套餐价格对比表</h2>
            <p>集中对比全部 12 家品牌的 S/A/B 分级、线路架构、月付起步价、折后参考价、优惠码与起步流量配额。</p>
          </div>
          <a href="/compare/" class="op-btn-pearl">打开双品牌对比器 →</a>
        </div>

        <div class="op-glass-card op-table-wrap">
          <table class="op-home-table">
            <thead>
              <tr>
                <th>品牌（Logo）</th>
                <th>评级</th>
                <th>线路架构</th>
                <th>月付起步</th>
                <th>折后参考</th>
                <th>优惠码</th>
                <th>起步流量 / 备注</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="item in rankedBrands" :key="item.brandId" :class="{ 'is-featured-row': item.tier === 'S' }">
                <td>
                  <a :href="`/brands/${item.brand.slug}/`" class="op-table-brand">
                    <img :src="item.brand.logoUrl" :alt="`${item.brand.nameZh} Logo`" width="28" height="28" loading="lazy" class="op-table-logo" />
                    <span><strong>{{ item.brand.nameZh }}</strong><small v-if="item.brand.nameEn"> {{ item.brand.nameEn }}</small></span>
                  </a>
                </td>
                <td>
                  <span class="op-brand-tag" :class="{ 'is-featured': item.tier === 'S' }">
                    {{ item.tier }} 级
                  </span>
                </td>
                <td>{{ item.brand.lineType }}</td>
                <td>¥{{ item.brand.startingMonthlyPriceCny }}/月</td>
                <td>
                  <strong v-if="item.brand.discountedMonthlyPriceCny">¥{{ item.brand.discountedMonthlyPriceCny }}/月</strong>
                  <span v-else>—</span>
                </td>
                <td><code>{{ item.brand.couponCode }}</code></td>
                <td>{{ item.brand.startingQuota }}</td>
                <td>
                  <a :href="item.brand.registerUrl" target="_blank" :rel="item.brand.relAttribute" class="op-table-link" @click="randomizeLinkTarget(item.brand, $event)" @auxclick="randomizeLinkTarget(item.brand, $event)">注册 ↗</a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- 6. 梯子推荐专题 + 年度总结与前瞻 -->
    <section class="op-section op-section-alt">
      <div class="op-container">
        <div class="op-sec-head">
          <span class="op-sec-num">05 / TIZI & ANNUAL REPORTS</span>
          <h2>梯子推荐专题、2026 年度总结与 2027 新年选购前瞻</h2>
          <p>按不同搜索意图独立建设：解决“梯子怎么选”“2026 年度复盘”与“2027 新年提前避坑”三大核心问题。</p>
        </div>
        <div class="op-grid-3">
          <a href="/tizi/" class="op-glass-card op-card-pad">
            <span class="op-badge">第二核心专题</span>
            <h3>2026-2027 梯子推荐指南</h3>
            <p>深入对比梯子与机场的概念差异、梯子选型六大标准、线路判断、客户端兼容性与不同预算方案。</p>
            <span class="op-card-link">进入梯子推荐专题 →</span>
          </a>
          <a href="/2026/" class="op-glass-card op-card-pad">
            <span class="op-badge">2026 年度总结</span>
            <h3>2026 年度机场推荐总结</h3>
            <p>复盘 2026 全年客户端内核迁移、IPLC/IEPL 专线价格变化与 12 家品牌资料核验结果。</p>
            <span class="op-card-link">阅读 2026 年度总结 →</span>
          </a>
          <a href="/2027/" class="op-glass-card op-card-pad">
            <span class="op-badge">2027 新年前瞻</span>
            <h3>2027 新年度机场选购前瞻</h3>
            <p>聚焦 2027 年客户端生态、主备双订阅冗余架构、套餐长期持有成本与预付费风险判断。</p>
            <span class="op-card-link">阅读 2027 选购前瞻 →</span>
          </a>
        </div>
      </div>
    </section>

    <!-- 7. 套餐价格比较、线路技术百科与客户端教程 -->
    <section class="op-section">
      <div class="op-container">
        <div class="op-sec-head">
          <span class="op-sec-num">06 / TOOLS, NETWORK & CLIENTS</span>
          <h2>套餐价格比较、机场线路技术百科与客户端使用教程</h2>
        </div>
        <div class="op-grid-3">
          <a href="/value/" class="op-glass-card op-card-pad">
            <span class="op-badge">套餐成本工具</span>
            <h3>每 GB 性价比与成本计算器</h3>
            <p>输入实付金额、名义流量与常用节点倍率，一键测算实际每 GB 流量单价，识别隐形倍率陷阱。</p>
            <span class="op-card-link">打开计算器 →</span>
          </a>
          <a href="/network/" class="op-glass-card op-card-pad">
            <span class="op-badge">线路技术百科</span>
            <h3>IEPL / IPLC / BGP 与节点知识</h3>
            <p>图解内网专线、三网 BGP 中转与公网直连区别，以及原生 IP、家宽 IP 对流媒体与 AI 的影响。</p>
            <span class="op-card-link">阅读线路百科 →</span>
          </a>
          <a href="/tools/" class="op-glass-card op-card-pad">
            <span class="op-badge">客户端下载与教程</span>
            <h3>翻墙工具下载与客户端教程</h3>
            <p>汇总 Clash Verge Rev、Shadowrocket 小火箭、v2rayN、v2rayNG 品牌图标 与官方下载选包指南。</p>
            <span class="op-card-link">获取客户端与教程 →</span>
          </a>
        </div>
      </div>
    </section>

    <!-- 8. AI 工具使用指南 + 机场常见问题库 -->
    <section class="op-section op-section-alt">
      <div class="op-container">
        <div class="op-sec-head">
          <span class="op-sec-num">07 / AI GUIDE & FAQ HUB</span>
          <h2>AI 工具使用指南（36 款 Logo）与机场常见问题库（154 题）</h2>
        </div>
        <div class="op-grid-2">
          <a href="/ai/" class="op-glass-card op-card-pad">
            <span class="op-badge">AI 网络专区</span>
            <h3>AI 工具库与 ChatGPT / Gemini / Claude 网络指南</h3>
            <p>收录 36 款主流 AI 产品官方图标，提供外区 App Store/Google Play 下载指南、终端 CLI 代理与出口 IP 风控排查。</p>
            <span class="op-card-link">进入 AI 使用指南 →</span>
          </a>
          <a href="/faq/" class="op-glass-card op-card-pad">
            <span class="op-badge">154 题分类检索</span>
            <h3>机场常见问题库（FAQ）</h3>
            <p>覆盖机场购买、套餐流量、线路节点、客户端配置、订阅更新、AI 连接与退款售后七大分类共 154 个高频问答。</p>
            <span class="op-card-link">搜索机场问题库 →</span>
          </a>
        </div>
      </div>
    </section>

    <!-- 9. 最新知识文章与资料更新 -->
    <section class="op-section">
      <div class="op-container">
        <div class="op-sec-head op-sec-head-row">
          <div>
            <span class="op-sec-num">08 / KNOWLEDGE & ARTICLES</span>
            <h2>最新深度知识文章与 30 篇机场科普专栏</h2>
          </div>
          <a href="/wiki/" class="op-btn-pearl">浏览全部 30 篇科普 →</a>
        </div>
        <div class="op-grid-2">
          <a href="/articles/stable-airport-criteria/" class="op-glass-card op-card-pad">
            <h3>稳定机场如何判断：线路架构、运营记录与客观证据</h3>
            <p>拆解“本地宽带 → 国内入口 → 跨境专线 → 海外落地”三段链路，教你 7 天实测验证稳定性。</p>
            <span class="op-card-link">阅读深度专题 →</span>
          </a>
          <a href="/articles/traffic-multiplier-explained/" class="op-glass-card op-card-pad">
            <h3>机场套餐流量倍率完整解释：1x、2x 与每 GB 成本换算</h3>
            <p>结合实际案例演示为什么 1x 倍率的 100GB 套餐比 2.5x 倍率的 180GB 套餐更耐用。</p>
            <span class="op-card-link">阅读深度专题 →</span>
          </a>
          <a href="/articles/12-brands-comparison/" class="op-glass-card op-card-pad">
            <h3>12 家机场品牌套餐与服务资料深度对比（2026—2027）</h3>
            <p>横向拆解 12 家品牌的线路差异、起步配额与不同预算下的主备组合方案。</p>
            <span class="op-card-link">阅读深度专题 →</span>
          </a>
          <a href="/articles/pre-purchase-checklist/" class="op-glass-card op-card-pad">
            <h3>机场购买前需要核实的 7 个关键问题（避坑核对表）</h3>
            <p>下单前必查续费原价、重置周期、节点倍率、设备并发上限与防失联发布页。</p>
            <span class="op-card-link">阅读深度专题 →</span>
          </a>
        </div>

        <div class="op-glass-card op-card-pad" style="margin-top: 20px;">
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

    <!-- 10. 首页精选 FAQ -->
    <section class="op-section op-section-alt">
      <div class="op-container">
        <div class="op-sec-head">
          <span class="op-sec-num">09 / CORE FAQ</span>
          <h2>机场推荐与梯子选购高频问答</h2>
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

    <!-- 11. 完整网站栏目索引 -->
    <section class="op-section">
      <div class="op-container">
        <div class="op-sec-head">
          <span class="op-sec-num">10 / SITE INDEX</span>
          <h2>权威机场推荐完整网站栏目索引</h2>
        </div>
        <div class="op-index-grid">
          <div class="op-index-col">
            <h4>双核心推荐</h4>
            <a href="/ranking/">S/A/B 机场排行榜</a>
            <a href="/tizi/">2026-2027 梯子推荐</a>
            <a href="/2026/">2026 年度机场总结</a>
            <a href="/2027/">2027 新年选购前瞻</a>
          </div>
          <div class="op-index-col">
            <h4>评测与对比工具</h4>
            <a href="/brands/">12 家品牌评测中心</a>
            <a href="/brands/edge-nova/">边缘节点 (S级主推)</a>
            <a href="/compare/">双品牌横向对比</a>
            <a href="/value/">每 GB 成本计算器</a>
          </div>
          <div class="op-index-col">
            <h4>科普与客户端</h4>
            <a href="/wiki/">机场科普百科 (30篇)</a>
            <a href="/tools/">翻墙工具下载中心</a>
            <a href="/clients/">客户端配置教程</a>
            <a href="/network/">IEPL/IPLC 线路百科</a>
          </div>
          <div class="op-index-col">
            <h4>AI、排障与问题库</h4>
            <a href="/ai/">AI 工具库与网络指南</a>
            <a href="/faq/">机场问题库 (154题)</a>
            <a href="/troubleshooting/">网络故障排查手册</a>
            <a href="/search/">全站静态搜索</a>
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
  padding-top: 52px;
  padding-bottom: 42px;
}

.op-hero-grid {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 44px;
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
  max-width: 540px;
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
  margin-top: 34px;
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

/* Editorial Prose */
.op-editorial-prose {
  padding: 26px 28px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.op-editorial-prose p {
  margin: 0;
  font-size: 15px;
  line-height: 1.85;
  color: var(--op-graphite);
}
.op-editorial-prose a {
  color: var(--op-obsidian);
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 4px;
}

/* S/A/B Tier Overview */
.op-tier-overview-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}
.op-tier-box {
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.op-tier-box h3 {
  margin: 4px 0 0;
  font-size: 1.12rem;
  font-weight: 750;
}
.op-tier-box p {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.6;
  opacity: 0.88;
}
.op-tier-box ul {
  margin: 6px 0 0;
  padding-left: 18px;
  font-size: 13.5px;
  line-height: 1.75;
}
.op-tier-link-light {
  color: #FFFFFF !important;
}

/* Section Headers */
.op-sec-head {
  margin-bottom: 24px;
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
  font-size: clamp(1.45rem, 2.4vw, 1.9rem);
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
  gap: 20px;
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
  font-size: 1.12rem;
  font-weight: 700;
  color: var(--op-obsidian);
}
.op-card-pad p {
  margin: 0;
  font-size: 14px;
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

/* 12 Brand Cards */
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
  font-size: 1.08rem;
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
  font-size: 13.6px;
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
  font-size: 12.8px;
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
  padding: 14px;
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
  .op-grid-3, .op-tier-overview-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .op-index-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .op-section {
    padding: 40px 16px;
  }
  .op-grid-2, .op-grid-3, .op-tier-overview-grid, .op-hf-specs, .op-index-grid {
    grid-template-columns: 1fr;
  }
  .op-hero-featured-card {
    padding: 22px 18px;
  }
}
</style>
