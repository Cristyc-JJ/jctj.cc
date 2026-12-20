export type WikiCategory = '选型入门' | '线路与节点' | '套餐与计费' | '客户端与协议' | '排障与安全'

export interface WikiTopic {
  num: string
  slug: string
  title: string
  category: WikiCategory
  summary: string
}

export const WIKI_TOPICS: WikiTopic[] = [
  { num: '01', slug: 'how-to-choose-airport', title: '怎么选机场：新手挑选机场的 5 个核心维度', category: '选型入门', summary: '从线路架构、明盘月付、1x 倍率、设备数到客户端兼容性的完整决策模型。' },
  { num: '02', slug: 'what-is-airport', title: '什么是“机场”：代理节点订阅服务科普', category: '选型入门', summary: '解释“机场”俗称的由来、SS/SSR/V2Ray 订阅机制与工作流程。' },
  { num: '03', slug: 'airport-vs-vpn', title: '机场和传统 VPN 有什么区别？', category: '选型入门', summary: '对比规则分流与全局隧道在速度、延迟、流媒体与成本上的差异。' },
  { num: '04', slug: 'airport-metrics', title: '看懂机场推荐指标：如何分辨综合实力与广告宣传', category: '选型入门', summary: '拆解运营年限、入口连通性、明盘定价与倍率透明度四大硬指标。' },
  { num: '05', slug: 'monthly-vs-annual', title: '月付还是年付：不同使用阶段的计费周期策略', category: '套餐与计费', summary: '量化对比首月试错成本与长周期预付费锁定风险。' },
  { num: '06', slug: 'what-is-iplc', title: '什么是 IPLC 国际私有租用专线？', category: '线路与节点', summary: '解析运营商级内网点对点专线为何能规避公网国际出口拥堵。' },
  { num: '07', slug: 'what-is-iepl', title: '什么是 IEPL 国际以太网专线？与 IPLC 有何异同', category: '线路与节点', summary: '对比二层以太网专线与传统 IPLC 在延迟、带宽弹性与成本上的差异。' },
  { num: '08', slug: 'what-is-bgp-transit', title: '什么是 BGP 三网优化中转线路？', category: '线路与节点', summary: '解释电信、联通、移动跨网路由痛点及 BGP 多线机房如何改善第一跳。' },
  { num: '09', slug: 'what-is-direct-line', title: '什么是公网直连线路？为什么晚高峰容易卡顿', category: '线路与节点', summary: '剖析 20:00–23:30 国际出口拥堵与丢包重传的物理成因。' },
  { num: '10', slug: 'traffic-multiplier', title: '什么是机场流量倍率（0.5x / 1x / 2x）？', category: '套餐与计费', summary: '说明面板计费倍率如何直接影响实际可用 GB 数与每 GB 单价。' },
  { num: '11', slug: 'unlimited-time-plan', title: '什么是不限时流量包？适合哪些低频用户', category: '套餐与计费', summary: '分析按量不限时套餐的适用场景、清零规则与长期风险边界。' },
  { num: '12', slug: 'landing-exit-ip', title: '什么是落地节点与出口 IP？', category: '线路与节点', summary: '区分国内入口机、跨境专线与海外落地出口在传输链路中的分工。' },
  { num: '13', slug: 'native-vs-broadcast-ip', title: '什么是原生 IP 与广播 IP？如何影响流媒体与 AI', category: '线路与节点', summary: '科普 ASN 注册地、IP 广播机制及平台风控识别逻辑。' },
  { num: '14', slug: 'residential-ip-nodes', title: '什么是家宽节点？为什么价格更高但风控更低', category: '线路与节点', summary: '对比住宅 ISP 宽带与机房 IDC IP 的带宽特性与适用业务。' },
  { num: '15', slug: 'streaming-dns-unlock', title: '什么是流媒体 DNS 解锁原理？', category: '线路与节点', summary: '解释机场如何通过落地侧 DNS 劫持与转发解锁 Netflix/Disney+。' },
  { num: '16', slug: 'clash-mihomo-core', title: '什么是 Clash 与 Mihomo（Clash Meta）内核？', category: '客户端与协议', summary: '梳理 Clash 停更后的生态演进与 Clash Verge Rev/Mihomo Party 选型。' },
  { num: '17', slug: 'shadowrocket-guide', title: '什么是 Shadowrocket（小火箭）？iOS 核心特性科普', category: '客户端与协议', summary: '介绍 iOS 端小火箭的协议兼容性、外区下载与规则分流能力。' },
  { num: '18', slug: 'v2rayn-overview', title: '什么是 V2RayN？Windows 轻量多内核客户端科普', category: '客户端与协议', summary: '对比 V2RayN 与 Clash 系在订阅格式（Base64 vs YAML）上的差异。' },
  { num: '19', slug: 'sing-box-platform', title: '什么是 sing-box？新一代通用代理平台解析', category: '客户端与协议', summary: '了解 sing-box 在低内存占用、二进制规则集与全协议支持上的优势。' },
  { num: '20', slug: 'tun-mode-explained', title: '什么是 TUN 模式？与系统代理有何区别', category: '客户端与协议', summary: '解释虚拟网卡如何接管终端 CLI、桌面应用与非 HTTP 协议流量。' },
  { num: '21', slug: 'rule-routing-basics', title: '什么是规则分流（Rule vs Global）？', category: '客户端与协议', summary: '说明 GeoSite/GeoIP 分流如何兼顾国内直连速度与海外流量节省。' },
  { num: '22', slug: 'fake-ip-dns', title: '什么是 Fake-IP 与 DNS 防泄露？', category: '客户端与协议', summary: '科普 Fake-IP 虚拟地址池如何消除本地 DNS 等待并避免解析污染。' },
  { num: '23', slug: 'vless-reality-hysteria2', title: '什么是 VLESS Reality 与 Hysteria2 现代协议？', category: '客户端与协议', summary: '对比无证书伪装协议 Reality 与基于 QUIC 的 Hysteria2 抗丢包特性。' },
  { num: '24', slug: 'subscription-url-security', title: '什么是订阅链接与 Token 安全？', category: '排障与安全', summary: '解释订阅 URL 的凭证属性、泄露后果以及如何在面板重置订阅。' },
  { num: '25', slug: 'subscription-fetch-failed', title: '为什么机场订阅更新失败？五大常见根因', category: '排障与安全', summary: '排查旧代理拦截、域名屏蔽、DNS 污染、UA 拦截与套餐到期问题。' },
  { num: '26', slug: 'tls-time-sync', title: '为什么系统时间偏差会导致节点全部超时？', category: '排障与安全', summary: '说明 TLS/VMess/Trojan 协议对 60 秒时间戳窗口的严格校验机制。' },
  { num: '27', slug: 'device-concurrency-limit', title: '什么是同时在线设备数与 IP 数限制？', category: '套餐与计费', summary: '区分个人多终端并发与多人共享合租的风控边界。' },
  { num: '28', slug: 'promo-code-rules', title: '机场优惠码怎么用？首单折扣与循环折扣区别', category: '套餐与计费', summary: '拆解一次性首单码与续费循环折扣在长期成本上的差异。' },
  { num: '29', slug: 'backup-airport-strategy', title: '什么是“主备双机场”冗余配置策略？', category: '排障与安全', summary: '讲解主力专线 + 低成本按量备用如何消除单点服务维护风险。' },
  { num: '30', slug: 'airport-and-ai-access', title: '机场与 AI 工具访问：为什么地区与出口固定如此重要', category: '排障与安全', summary: '总结 ChatGPT、Gemini、Claude 对地区节点与稳定出口 IP 的核心要求。' }
]
