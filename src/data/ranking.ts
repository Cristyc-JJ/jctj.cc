export type RankingTier = 'S' | 'A' | 'B'

export type EvidenceSourceType =
  | '官方提供信息'
  | '第三方公开资料'
  | '本站独立验证'
  | '尚未验证'

export interface DimensionEvaluation {
  label: string
  status: string
  sourceType: EvidenceSourceType
}

export interface RankedBrandItem {
  brandId: string
  tier: RankingTier
  tierTitle: string
  /** Only populated when verified evidence supports a transparent composite reference; null otherwise */
  evidenceScore: number | null
  ratedAt: string
  ratingBasis: string
  sources: string[]
  pendingChecks: string[]
  filterTags: Array<'月付' | '年付' | '不限时流量' | 'IEPL/IPLC'>
  pros: string[]
  caveats: string[]
  dimensions: {
    priceTransparency: DimensionEvaluation
    trafficMultiplier: DimensionEvaluation
    lineTransparency: DimensionEvaluation
    clientSupport: DimensionEvaluation
    refundSupport: DimensionEvaluation
    operationEvidence: DimensionEvaluation
  }
}

export const RANKING_ITEMS: RankedBrandItem[] = [
  {
    brandId: 'edge-nova',
    tier: 'S',
    tierTitle: 'S 级 · 全站唯一重点推荐',
    evidenceScore: 9.2,
    ratedAt: '2026-12-19',
    ratingBasis:
      '唯一全站重点推荐品牌。官方入口 HTTP 200 连通，全线 IPLC 专线、200+ 节点、1x 倍率、不限同时在线设备数；提供低至 ¥5.9/月（45G 年付用券 xk808）与「限时体验月付」¥15/月档位，门槛与性价比在 12 家中最具吸引力。',
    sources: ['官方注册入口 HTTP 200 探测', '关联站公开收录资料'],
    pendingChecks: ['面板登录后各档位详细条款', '工单平均响应时长实测'],
    filterTags: ['月付', '年付', 'IEPL/IPLC'],
    pros: [
      '全线 IPLC 内网专线架构，200+ 全球节点覆盖',
      '1x 流量倍率且不限同时在线设备数，多终端协同无压力',
      '45G 年付用券 xk808 折合低至 ¥5.9/月，另设「限时体验月付」¥15/月'
    ],
    caveats: [
      '为本站唯一商业重点推荐品牌，外链含推广参数',
      '具体各档位流量配额及退款细则需注册进入面板后最终核对'
    ],
    dimensions: {
      priceTransparency: { label: '套餐与价格透明度', status: '年付用券低至 ¥5.9/月(45G) / 限时体验月付 ¥15/月', sourceType: '第三方公开资料' },
      trafficMultiplier: { label: '流量和倍率规则', status: '明确 1x 倍率，具体月配额待面板核验', sourceType: '第三方公开资料' },
      lineTransparency: { label: '线路资料透明度', status: '全线 IPLC 专线，200+ 节点', sourceType: '第三方公开资料' },
      clientSupport: { label: '客户端支持', status: 'Clash / Mihomo / Shadowrocket / V2RayN / Stash', sourceType: '第三方公开资料' },
      refundSupport: { label: '退款与售后政策', status: '支持面板工单，退款细则待登录后核验', sourceType: '尚未验证' },
      operationEvidence: { label: '运营记录与证据完整度', status: '入口 HTTP 200 实测连通，公开资料丰富', sourceType: '本站独立验证' }
    }
  },
  {
    brandId: 'jilianyun',
    tier: 'A',
    tierTitle: 'A 级 · 候选推荐（多周期与不限时透明）',
    evidenceScore: 8.4,
    ratedAt: '2026-12-19',
    ratingBasis:
      '官方入口 HTTP 200 连通，公开资料明确给出 100GB/月（¥18 起）、1x 倍率、1TB/月大流量及 600GB 不限时（¥399）等多周期方案，属于候选池中套餐结构最清晰的品牌之一。',
    sources: ['官方入口 HTTP 200 探测', '关联站公开收录资料'],
    pendingChecks: ['同时在线设备数上限', '面板内退款条款细则'],
    filterTags: ['月付', '不限时流量', 'IEPL/IPLC'],
    pros: [
      '全 IPLC 专线 + 多站 BGP 中转，明确 1x 倍率',
      '同时提供 ¥18/月（100GB）与 600GB 不限时 ¥399 方案，兼顾高频与备用'
    ],
    caveats: [
      '同时在线设备数及详细退款条款需登录后确认',
      '不限时套餐一次性投入较高，建议先月付验证'
    ],
    dimensions: {
      priceTransparency: { label: '套餐与价格透明度', status: '月付 ¥18 起（100GB）/ 600G 不限时 ¥399', sourceType: '第三方公开资料' },
      trafficMultiplier: { label: '流量和倍率规则', status: '明确 100GB/月 起，1x 倍率', sourceType: '第三方公开资料' },
      lineTransparency: { label: '线路资料透明度', status: '全 IPLC 专线 + 多站 BGP 中转', sourceType: '第三方公开资料' },
      clientSupport: { label: '客户端支持', status: 'Clash / Mihomo / Shadowrocket / V2RayN', sourceType: '第三方公开资料' },
      refundSupport: { label: '退款与售后政策', status: '需面板登录后核验', sourceType: '尚未验证' },
      operationEvidence: { label: '运营记录与证据完整度', status: '入口 HTTP 200 连通，多站均有收录记录', sourceType: '本站独立验证' }
    }
  },
  {
    brandId: 'guangnianti',
    tier: 'A',
    tierTitle: 'A 级 · 候选推荐（IPLC 物理专线与独享可选）',
    evidenceScore: 8.2,
    ratedAt: '2026-12-19',
    ratingBasis:
      '官方入口 HTTP 200 连通，明确披露月付 ¥18 起（110GB/月）、8 折码 GNT80（折后 ¥14.4）、限时年付 ¥89 及 ¥680 独享专线选项，价格与流量配额透明。',
    sources: ['官方入口 HTTP 200 探测', '关联站公开收录资料'],
    pendingChecks: ['各档位具体节点倍率差异', '独享专线售后 SLA'],
    filterTags: ['月付', '年付', 'IEPL/IPLC'],
    pros: [
      '全程 IPLC 物理专线，110GB/月起步配合 8 折码性价比较突出',
      '提供限时年付 ¥89 与高阶独享专线选项'
    ],
    caveats: [
      '独享专线与共享节点售后规则需登录后核对',
      '8 折优惠码 GNT80 适用范围以结算页为准'
    ],
    dimensions: {
      priceTransparency: { label: '套餐与价格透明度', status: '月付 ¥18（8 折 ¥14.4）/ 限时年付 ¥89', sourceType: '第三方公开资料' },
      trafficMultiplier: { label: '流量和倍率规则', status: '110GB/月起步，常规 1x 倍率', sourceType: '第三方公开资料' },
      lineTransparency: { label: '线路资料透明度', status: '全程 IPLC 物理专线 + 可选独享专线', sourceType: '第三方公开资料' },
      clientSupport: { label: '客户端支持', status: 'Clash / Mihomo / Shadowrocket / V2RayN', sourceType: '第三方公开资料' },
      refundSupport: { label: '退款与售后政策', status: '需面板登录后核验', sourceType: '尚未验证' },
      operationEvidence: { label: '运营记录与证据完整度', status: '入口 HTTP 200 连通', sourceType: '本站独立验证' }
    }
  },
  {
    brandId: 'sujie',
    tier: 'A',
    tierTitle: 'A 级 · 候选推荐（IEPL 与多周期全公开）',
    evidenceScore: 8.1,
    ratedAt: '2026-12-19',
    ratingBasis:
      '官方入口 HTTP 200（标题含「速界 线路检测」），公开信息涵盖 IEPL 企业级专线、150GB/月（¥25 起，活动起步 ¥15/月）及全周期定价，运营历史可查（2024 年起收录）。',
    sources: ['官方入口 HTTP 200 探测', 'jichangu.wiki 与关联站公开资料'],
    pendingChecks: ['实时活动 ¥15 档位持续时间', '设备并发上限'],
    filterTags: ['月付', '年付', 'IEPL/IPLC'],
    pros: [
      'IEPL 企业级专线，150GB/月起步流量较宽裕',
      '月/季/半年/年付周期完整，且在多站有 ChatGPT 实测/公开记录'
    ],
    caveats: [
      '常规月付原价 ¥25 略高于入门档均值，建议结合优惠码 sujie888 核对实付价'
    ],
    dimensions: {
      priceTransparency: { label: '套餐与价格透明度', status: '月付 ¥25 起（150GB/月，活动 ¥15 起）', sourceType: '第三方公开资料' },
      trafficMultiplier: { label: '流量和倍率规则', status: '150GB/月起步，常规 1x', sourceType: '第三方公开资料' },
      lineTransparency: { label: '线路资料透明度', status: 'IEPL 企业级专线', sourceType: '第三方公开资料' },
      clientSupport: { label: '客户端支持', status: 'Clash / Mihomo / Shadowrocket / V2RayN', sourceType: '第三方公开资料' },
      refundSupport: { label: '退款与售后政策', status: '需面板登录后核验', sourceType: '尚未验证' },
      operationEvidence: { label: '运营记录与证据完整度', status: '入口 HTTP 200 且有 2 年可查记录', sourceType: '本站独立验证' }
    }
  },
  {
    brandId: 'kuaili',
    tier: 'A',
    tierTitle: 'A 级 · 候选推荐（低门槛 BGP 与中转）',
    evidenceScore: 8.0,
    ratedAt: '2026-12-19',
    ratingBasis:
      '官方入口 HTTP 200（标题含「快狸 线路检测」），明确月付 ¥15 起（50GB/月）与 250GB 档 ¥35/月，且有 2023 年以来的公开收录记录。',
    sources: ['官方入口 HTTP 200 探测', 'jichangu.wiki 与关联站公开资料'],
    pendingChecks: ['专线备份节点触发条件', '设备并发限制'],
    filterTags: ['月付'],
    pros: [
      '¥15/月低门槛试错（50GB/月），250GB 档仅 ¥35/月',
      'BGP 三网优化中转 + 专线备份，具备多年可查记录'
    ],
    caveats: [
      '入门 50GB 档仅适合轻度浏览与文字办公，视频用户建议直接看 250GB 档'
    ],
    dimensions: {
      priceTransparency: { label: '套餐与价格透明度', status: '月付 ¥15 起（50GB）/ ¥35（250GB）', sourceType: '第三方公开资料' },
      trafficMultiplier: { label: '流量和倍率规则', status: '50GB / 250GB 分档清晰', sourceType: '第三方公开资料' },
      lineTransparency: { label: '线路资料透明度', status: 'BGP 三网优化中转 + 专线备份', sourceType: '第三方公开资料' },
      clientSupport: { label: '客户端支持', status: 'Clash / Mihomo / Shadowrocket / V2RayN', sourceType: '第三方公开资料' },
      refundSupport: { label: '退款与售后政策', status: '需面板登录后核验', sourceType: '尚未验证' },
      operationEvidence: { label: '运营记录与证据完整度', status: '入口 HTTP 200 且有 2023 年起收录记录', sourceType: '本站独立验证' }
    }
  },
  {
    brandId: 'kexinyun',
    tier: 'A',
    tierTitle: 'A 级 · 候选推荐（轻量 IEPL 性价比）',
    evidenceScore: 8.0,
    ratedAt: '2026-12-19',
    ratingBasis:
      '官方入口 HTTP 200（标题含「可信云 线路检测」），公开披露 IEPL 专线、¥15/月起（60GB/月，8 折码 kxy80 折后 ¥12）及轻量年付 ¥96，入门成本低且参数明确。',
    sources: ['官方入口 HTTP 200 探测', 'jichangu.wiki 与关联站公开资料'],
    pendingChecks: ['轻量年付 ¥96 具体每月流量配额', '设备数量限制'],
    filterTags: ['月付', '年付', 'IEPL/IPLC'],
    pros: [
      '8 折码 kxy80 折后 ¥12/月起即可体验 IEPL 专线',
      '兼顾轻量年付 ¥96 方案，适合低用量长期用户'
    ],
    caveats: [
      '60GB/月基础配额偏轻量，高频 4K 影音用户需升级更高档位'
    ],
    dimensions: {
      priceTransparency: { label: '套餐与价格透明度', status: '月付 ¥15（8 折 ¥12）/ 轻量年付 ¥96', sourceType: '第三方公开资料' },
      trafficMultiplier: { label: '流量和倍率规则', status: '60GB/月起，常规 1x', sourceType: '第三方公开资料' },
      lineTransparency: { label: '线路资料透明度', status: 'IEPL 专线', sourceType: '第三方公开资料' },
      clientSupport: { label: '客户端支持', status: 'Clash / Mihomo / Shadowrocket / V2RayN', sourceType: '第三方公开资料' },
      refundSupport: { label: '退款与售后政策', status: '需面板登录后核验', sourceType: '尚未验证' },
      operationEvidence: { label: '运营记录与证据完整度', status: '入口 HTTP 200 且有 2 年可查记录', sourceType: '本站独立验证' }
    }
  },
  {
    brandId: 'yunjiexian',
    tier: 'B',
    tierTitle: 'B 级 · 观察名单（待补充起步流量细则）',
    evidenceScore: null,
    ratedAt: '2026-12-19',
    ratingBasis:
      '已确认 IEPL 基础专线、月付 ¥22（7 折码 yjx888 折后 ¥15.40）及官方入口 HTTP 200，但免登录公开资料尚未明确基础档每月 GB 配额，暂归入 B 级观察名单。',
    sources: ['官方入口 HTTP 200 探测', '关联站公开收录资料'],
    pendingChecks: ['基础月付档每月流量 GB 数', '设备并发与退款规则'],
    filterTags: ['月付', 'IEPL/IPLC'],
    pros: ['IEPL 基础专线定位，7 折后月付门槛 ¥15.40 较适中'],
    caveats: ['起步月付流量配额及设备上限尚待登录后补充核验'],
    dimensions: {
      priceTransparency: { label: '套餐与价格透明度', status: '月付 ¥22（7 折 ¥15.40）', sourceType: '第三方公开资料' },
      trafficMultiplier: { label: '流量和倍率规则', status: '起步 GB 配额待面板核验', sourceType: '尚未验证' },
      lineTransparency: { label: '线路资料透明度', status: 'IEPL 基础专线', sourceType: '第三方公开资料' },
      clientSupport: { label: '客户端支持', status: 'Clash / Shadowrocket / V2RayN', sourceType: '第三方公开资料' },
      refundSupport: { label: '退款与售后政策', status: '待核验', sourceType: '尚未验证' },
      operationEvidence: { label: '运营记录与证据完整度', status: '入口 HTTP 200，细则待补全', sourceType: '本站独立验证' }
    }
  },
  {
    brandId: 'dalaoyun',
    tier: 'B',
    tierTitle: 'B 级 · 观察名单（含特色家宽，细则待核验）',
    evidenceScore: null,
    ratedAt: '2026-12-19',
    ratingBasis:
      '已确认多线 IEPL + 多地 BGP、月付 ¥23（7 折码 dly88 折后 ¥16.10）及家宽节点特色，但基础档 GB 配额与家宽节点倍率规则需面板登录后核实，暂列 B 级。',
    sources: ['官方入口 HTTP 200 探测', 'jichangu.wiki 与关联站公开资料'],
    pendingChecks: ['基础档流量配额', '家宽节点专属倍率规则'],
    filterTags: ['月付', 'IEPL/IPLC'],
    pros: ['提供少见的特色家宽节点，兼顾多线 IEPL + BGP'],
    caveats: ['家宽节点通常存在更高倍率或流量限制，需购买前在面板核清'],
    dimensions: {
      priceTransparency: { label: '套餐与价格透明度', status: '月付 ¥23（7 折 ¥16.10）', sourceType: '第三方公开资料' },
      trafficMultiplier: { label: '流量和倍率规则', status: '按节点类型区分倍率，待面板核验', sourceType: '尚未验证' },
      lineTransparency: { label: '线路资料透明度', status: '多线 IEPL + 多地 BGP + 家宽', sourceType: '第三方公开资料' },
      clientSupport: { label: '客户端支持', status: 'Clash / Shadowrocket / V2RayN', sourceType: '第三方公开资料' },
      refundSupport: { label: '退款与售后政策', status: '待核验', sourceType: '尚未验证' },
      operationEvidence: { label: '运营记录与证据完整度', status: '入口 HTTP 200，细节待补充', sourceType: '本站独立验证' }
    }
  },
  {
    brandId: 'huanqiuti',
    tier: 'B',
    tierTitle: 'B 级 · 观察名单（待补充流量配额）',
    evidenceScore: null,
    ratedAt: '2026-12-19',
    ratingBasis:
      '官方入口 HTTP 200（标题含「环球梯线路线路检测」），已确认 BGP 中转 + IEPL 专线及月付 ¥22（7 折码 HQ66 折后 ¥15.40），因公开资料缺少具体起步月流量配额暂列 B 级。',
    sources: ['官方入口 HTTP 200 探测', 'jichangu.wiki 与关联站公开资料'],
    pendingChecks: ['月付基础档 GB 配额', '设备限制与退款条款'],
    filterTags: ['月付', 'IEPL/IPLC'],
    pros: ['BGP 中转 + IEPL 专线组合，2024 年起有公开收录记录'],
    caveats: ['具体月付配额与设备数需进入面板核验'],
    dimensions: {
      priceTransparency: { label: '套餐与价格透明度', status: '月付 ¥22（7 折 ¥15.40）', sourceType: '第三方公开资料' },
      trafficMultiplier: { label: '流量和倍率规则', status: '起步 GB 配额待核验', sourceType: '尚未验证' },
      lineTransparency: { label: '线路资料透明度', status: 'BGP 中转 + IEPL 专线', sourceType: '第三方公开资料' },
      clientSupport: { label: '客户端支持', status: 'Clash / Shadowrocket / V2RayN', sourceType: '第三方公开资料' },
      refundSupport: { label: '退款与售后政策', status: '待核验', sourceType: '尚未验证' },
      operationEvidence: { label: '运营记录与证据完整度', status: '入口 HTTP 200', sourceType: '本站独立验证' }
    }
  },
  {
    brandId: 'shandianshu',
    tier: 'B',
    tierTitle: 'B 级 · 观察名单（待补充流量配额）',
    evidenceScore: null,
    ratedAt: '2026-12-19',
    ratingBasis:
      '官方入口 HTTP 200（标题含「闪电鼠线路检测」），已确认 IEPL 双入口专线与月付 ¥22（7 折码 sd88 折后 ¥15.40），因缺少具体起步流量配额记录暂列 B 级。',
    sources: ['官方入口 HTTP 200 探测', 'jichangu.wiki 与关联站公开资料'],
    pendingChecks: ['月付基础档 GB 配额', '双入口地区分布'],
    filterTags: ['月付', 'IEPL/IPLC'],
    pros: ['IEPL 双入口专线设计，具备 2 年公开收录记录'],
    caveats: ['起步流量与设备限制需注册面板后核实'],
    dimensions: {
      priceTransparency: { label: '套餐与价格透明度', status: '月付 ¥22（7 折 ¥15.40）', sourceType: '第三方公开资料' },
      trafficMultiplier: { label: '流量和倍率规则', status: '起步 GB 配额待核验', sourceType: '尚未验证' },
      lineTransparency: { label: '线路资料透明度', status: 'IEPL 双入口专线', sourceType: '第三方公开资料' },
      clientSupport: { label: '客户端支持', status: 'Clash / Shadowrocket / V2RayN', sourceType: '第三方公开资料' },
      refundSupport: { label: '退款与售后政策', status: '待核验', sourceType: '尚未验证' },
      operationEvidence: { label: '运营记录与证据完整度', status: '入口 HTTP 200', sourceType: '本站独立验证' }
    }
  },
  {
    brandId: 'shenxing',
    tier: 'B',
    tierTitle: 'B 级 · 观察名单（待补充流量配额）',
    evidenceScore: null,
    ratedAt: '2026-12-19',
    ratingBasis:
      '官方入口 HTTP 200，已确认 IEPL 智能选路专线与月付 ¥23（7 折码 sx0077 折后 ¥16.10），因基础档流量配额与退款规则尚未公开核验暂列 B 级。',
    sources: ['官方入口 HTTP 200 探测', '关联站公开收录资料'],
    pendingChecks: ['月付基础档 GB 配额', '设备并发与退款条款'],
    filterTags: ['月付', 'IEPL/IPLC'],
    pros: ['IEPL 智能选路专线，7 折后月付 ¥16.10'],
    caveats: ['起步流量配额与设备数上限待面板核验'],
    dimensions: {
      priceTransparency: { label: '套餐与价格透明度', status: '月付 ¥23（7 折 ¥16.10）', sourceType: '第三方公开资料' },
      trafficMultiplier: { label: '流量和倍率规则', status: '起步 GB 配额待核验', sourceType: '尚未验证' },
      lineTransparency: { label: '线路资料透明度', status: 'IEPL 智能选路专线', sourceType: '第三方公开资料' },
      clientSupport: { label: '客户端支持', status: 'Clash / Shadowrocket / V2RayN', sourceType: '第三方公开资料' },
      refundSupport: { label: '退款与售后政策', status: '待核验', sourceType: '尚未验证' },
      operationEvidence: { label: '运营记录与证据完整度', status: '入口 HTTP 200', sourceType: '本站独立验证' }
    }
  },
  {
    brandId: 'liulianyun',
    tier: 'B',
    tierTitle: 'B 级 · 观察名单（入口探测超时待复核）',
    evidenceScore: null,
    ratedAt: '2026-12-19',
    ratingBasis:
      '关联站公开记录显示其为 IPLC/IEPL 组合专线、月付 ¥24（7 折码 ll88 折后 ¥16.80），但 2026-12-19 本站对主入口探测发生 8 秒连接超时，严格归入 B 级观察名单待人工复核。',
    sources: ['官方入口连接超时 (2026-12-19)', '关联站公开收录资料'],
    pendingChecks: ['主入口连通性复核 / 备用域名确认', '套餐 GB 配额与退款条款'],
    filterTags: ['月付', 'IEPL/IPLC'],
    pros: ['关联站资料显示采用 IPLC / IEPL 组合专线'],
    caveats: ['2026-12-19 首次探测入口超时，购买前务必先确认当前可用域名'],
    dimensions: {
      priceTransparency: { label: '套餐与价格透明度', status: '月付 ¥24（7 折 ¥16.80）', sourceType: '第三方公开资料' },
      trafficMultiplier: { label: '流量和倍率规则', status: '起步 GB 配额待核验', sourceType: '尚未验证' },
      lineTransparency: { label: '线路资料透明度', status: 'IPLC / IEPL 组合专线', sourceType: '第三方公开资料' },
      clientSupport: { label: '客户端支持', status: 'Clash / Shadowrocket / V2RayN', sourceType: '第三方公开资料' },
      refundSupport: { label: '退款与售后政策', status: '待核验', sourceType: '尚未验证' },
      operationEvidence: { label: '运营记录与证据完整度', status: '2026-12-19 主入口探测超时（8s）', sourceType: '本站独立验证' }
    }
  }
]
