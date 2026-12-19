export interface RankingHistoryEntry {
  date: string
  brandId: string
  previousTier: 'S' | 'A' | 'B' | '未评级'
  newTier: 'S' | 'A' | 'B'
  reason: string
}

export const RANKING_HISTORY: RankingHistoryEntry[] = [
  {
    date: '2026-12-19',
    brandId: 'edge-nova',
    previousTier: '未评级',
    newTier: 'S',
    reason: 'V2.0 确立为唯一 S 级重点推荐品牌：IPLC 全线、200+ 节点、1x 倍率、不限设备且官方入口连通正常。'
  },
  {
    date: '2026-12-19',
    brandId: 'jilianyun / guangnianti / sujie / kuaili / kexinyun',
    previousTier: '未评级',
    newTier: 'A',
    reason: '具备明确月付起步价、公开 GB 流量配额、优惠码及 HTTP 200 官方入口连通性，评定为 A 级候选推荐。'
  },
  {
    date: '2026-12-19',
    brandId: 'yunjiexian / dalaoyun / huanqiuti / shandianshu / shenxing / liulianyun',
    previousTier: '未评级',
    newTier: 'B',
    reason: '尚缺起步月流量 GB 细则（或主域探测超时如榴莲云），按证据完整度原则划入 B 级观察名单。'
  }
]
