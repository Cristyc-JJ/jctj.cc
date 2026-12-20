export interface KeywordMapEntry {
  keyword: string
  category: '核心词' | '扩展词' | '长尾问题'
  targetUrl: string
  searchIntent: string
  contentType: string
  section: string
  primaryLinks: string[]
}

export const KEYWORD_MAP: KeywordMapEntry[] = [
  { keyword: '机场推荐', category: '核心词', targetUrl: '/', searchIntent: '综合导航与品牌总览', contentType: '编辑式首页', section: '首页', primaryLinks: ['/ranking/', '/tizi/', '/2026/', '/2027/', '/brands/'] },
  { keyword: '梯子推荐', category: '核心词', targetUrl: '/tizi/', searchIntent: '梯子选型标准、梯子与机场区别及品牌对比', contentType: '独立梯子专题', section: '梯子推荐', primaryLinks: ['/', '/ranking/', '/tools/', '/brands/edge-nova/'] },
  { keyword: '2026梯子推荐', category: '扩展词', targetUrl: '/tizi/', searchIntent: '2026 现行梯子方案与套餐比较', contentType: '独立梯子专题', section: '梯子推荐', primaryLinks: ['/2026/', '/ranking/', '/value/'] },
  { keyword: '2027梯子推荐', category: '扩展词', targetUrl: '/tizi/', searchIntent: '2027 梯子客户端生态与前瞻选型', contentType: '独立梯子专题', section: '梯子推荐', primaryLinks: ['/2027/', '/tools/', '/ai/'] },
  { keyword: '梯子怎么选', category: '长尾问题', targetUrl: '/tizi/', searchIntent: '梯子选购标准与避坑清单', contentType: '独立梯子专题', section: '梯子推荐', primaryLinks: ['/guide/', '/wiki/how-to-choose-airport/'] },
  { keyword: '梯子推荐哪个比较好', category: '长尾问题', targetUrl: '/tizi/', searchIntent: '12 家梯子品牌横向比较', contentType: '独立梯子专题', section: '梯子推荐', primaryLinks: ['/brands/edge-nova/', '/ranking/'] },
  { keyword: '梯子客户端怎么使用', category: '长尾问题', targetUrl: '/tools/', searchIntent: 'Clash/小火箭/v2rayN 下载与导入', contentType: '翻墙工具中心', section: '科普与工具', primaryLinks: ['/clients/', '/troubleshooting/'] },
  { keyword: '机场推荐榜', category: '扩展词', targetUrl: '/ranking/', searchIntent: 'S/A/B 分级榜单筛选', contentType: '独立排行榜', section: '机场排行榜', primaryLinks: ['/brands/edge-nova/', '/compare/', '/value/'] },
  { keyword: '机场排行榜', category: '扩展词', targetUrl: '/ranking/', searchIntent: '12 家品牌评分与横向排名', contentType: '独立排行榜', section: '机场排行榜', primaryLinks: ['/price/', '/brands/'] },
  { keyword: '2026机场推荐', category: '扩展词', targetUrl: '/2026/', searchIntent: '2026 现行协议与套餐选型', contentType: '年度深度专题', section: '机场推荐', primaryLinks: ['/ranking/', '/brands/edge-nova/', '/clients/'] },
  { keyword: '2027机场推荐', category: '扩展词', targetUrl: '/2027/', searchIntent: '2027 前瞻规划与风控策略', contentType: '前瞻风控专题', section: '机场推荐', primaryLinks: ['/2026/', '/guide/', '/ai/'] },
  { keyword: '好用的机场', category: '扩展词', targetUrl: '/guide/', searchIntent: '新手判断好用标准与选购', contentType: '新手完整指南', section: '选购指南', primaryLinks: ['/ranking/', '/network/', '/clients/'] },
  { keyword: '高速机场推荐', category: '扩展词', targetUrl: '/network/', searchIntent: '高速专线架构原理与选型', contentType: '技术百科', section: '线路百科', primaryLinks: ['/ranking/', '/brands/edge-nova/'] },
  { keyword: '稳定机场推荐', category: '扩展词', targetUrl: '/articles/stable-airport-criteria/', searchIntent: '如何判断机场长期稳定性', contentType: '深度评测指南', section: '深度文章', primaryLinks: ['/network/', '/ranking/', '/troubleshooting/'] },
  { keyword: '便宜机场推荐', category: '扩展词', targetUrl: '/price/', searchIntent: '低门槛月付价格排行', contentType: '价格榜单', section: '机场排行榜', primaryLinks: ['/value/', '/brands/kexinyun/', '/brands/kuaili/'] },
  { keyword: '性价比机场', category: '扩展词', targetUrl: '/value/', searchIntent: '每 GB 真实流量单价测算', contentType: '计算器与分析', section: '机场排行榜', primaryLinks: ['/articles/traffic-multiplier-explained/', '/price/'] },
  { keyword: '机场月付推荐', category: '扩展词', targetUrl: '/price/', searchIntent: '按月付试错筛选', contentType: '价格榜单', section: '机场排行榜', primaryLinks: ['/faq/monthly-vs-annual/', '/guide/'] },
  { keyword: '机场年付推荐', category: '扩展词', targetUrl: '/faq/monthly-vs-annual/', searchIntent: '月付 vs 年付风险对比', contentType: '问题详情页', section: '机场问题库', primaryLinks: ['/price/', '/2027/'] },
  { keyword: '机场节点推荐', category: '扩展词', targetUrl: '/nodes/', searchIntent: '节点地区与出口 IP 知识', contentType: '技术百科', section: '线路百科', primaryLinks: ['/ai/ip-exit-diagnostics/', '/network/'] },
  { keyword: '机场套餐比较', category: '扩展词', targetUrl: '/compare/', searchIntent: '双品牌套餐参数对比', contentType: '交互式对比', section: '机场对比', primaryLinks: ['/ranking/', '/value/'] },
  { keyword: '机场线路比较', category: '扩展词', targetUrl: '/network/', searchIntent: 'IEPL/IPLC/BGP 区别', contentType: '技术百科', section: '线路百科', primaryLinks: ['/nodes/', '/ranking/'] },
  { keyword: '机场评测', category: '扩展词', targetUrl: '/brands/', searchIntent: '12 家品牌独立档案检索', contentType: '品牌资料库', section: '品牌评测', primaryLinks: ['/brands/edge-nova/', '/ranking/'] },
  { keyword: '机场对比', category: '扩展词', targetUrl: '/compare/', searchIntent: '双品牌横向参数对照', contentType: '交互式对比', section: '机场对比', primaryLinks: ['/brands/', '/ranking/'] },
  { keyword: '机场怎么选', category: '长尾问题', targetUrl: '/faq/how-to-choose/', searchIntent: '新手快速决策回答', contentType: 'FAQ 详情', section: '机场问题库', primaryLinks: ['/guide/', '/ranking/'] },
  { keyword: '机场推荐哪个比较好', category: '长尾问题', targetUrl: '/ranking/', searchIntent: '直接看 S/A/B 分级结论', contentType: '独立排行榜', section: '机场排行榜', primaryLinks: ['/brands/edge-nova/', '/2026/'] },
  { keyword: '机场月付和年付有什么区别', category: '长尾问题', targetUrl: '/faq/monthly-vs-annual/', searchIntent: '计费周期与风控对比', contentType: 'FAQ 详情', section: '机场问题库', primaryLinks: ['/price/', '/guide/'] },
  { keyword: '机场流量倍率怎么算', category: '长尾问题', targetUrl: '/articles/traffic-multiplier-explained/', searchIntent: '倍率计算公式与案例', contentType: '深度文章', section: '深度文章', primaryLinks: ['/value/', '/faq/multiplier-explained/'] },
  { keyword: '机场线路怎么判断', category: '长尾问题', targetUrl: '/network/', searchIntent: '分辨专线、BGP 与直连', contentType: '技术百科', section: '线路百科', primaryLinks: ['/articles/stable-airport-criteria/'] },
  { keyword: '机场节点是什么意思', category: '长尾问题', targetUrl: '/nodes/', searchIntent: '节点地区、落地与出口 IP 概念', contentType: '技术百科', section: '线路百科', primaryLinks: ['/clients/', '/ai/'] },
  { keyword: '机场不限时流量靠谱吗', category: '长尾问题', targetUrl: '/faq/unlimited-time-traffic/', searchIntent: '不限时流量包适用场景与风险', contentType: 'FAQ 详情', section: '机场问题库', primaryLinks: ['/brands/jilianyun/', '/guide/'] },
  { keyword: '机场订阅怎么导入', category: '长尾问题', targetUrl: '/clients/', searchIntent: 'Clash/Shadowrocket 导入步骤', contentType: '操作教程', section: '客户端教程', primaryLinks: ['/faq/import-subscription/', '/troubleshooting/'] },
  { keyword: '机场节点连接失败怎么办', category: '长尾问题', targetUrl: '/troubleshooting/', searchIntent: '节点超时与订阅拉取排障', contentType: '排障手册', section: '客户端教程', primaryLinks: ['/faq/node-timeout/', '/ai/connection-failed/'] }
]
