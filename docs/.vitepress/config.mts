import { defineConfig } from 'vitepress'

const SITE_URL = 'https://jctj.cc'

export default defineConfig({
  lang: 'zh-CN',
  title: '机场推荐中心',
  titleTemplate: ':title｜机场推荐中心',
  description: '机场推荐中心（jctj.cc）是以机场推荐为核心、同时覆盖梯子推荐、机场排行榜、品牌评测、套餐对比与技术科普的中文专业平台。',
  appearance: false,
  cleanUrls: true,
  lastUpdated: true,

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['link', { rel: 'apple-touch-icon', href: '/apple-touch-icon.svg' }],
    ['link', { rel: 'alternate', type: 'application/rss+xml', title: 'JCTJ.CC 机场推荐 RSS', href: '/rss.xml' }],
    ['meta', { name: 'theme-color', content: '#FFFFFF' }],
    ['meta', { property: 'og:site_name', content: '机场推荐｜JCTJ.CC' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }]
  ],

  sitemap: {
    hostname: SITE_URL
  },

  transformPageData(pageData) {
    const relPath = pageData.relativePath
      .replace(/(^|\/)index\.md$/, '$1')
      .replace(/\.md$/, '')
    const canonicalPath = relPath ? `/${relPath}${relPath.endsWith('/') ? '' : '/'}` : '/'
    const canonicalUrl = `${SITE_URL}${canonicalPath === '//' ? '/' : canonicalPath}`

    pageData.frontmatter.head ??= []
    const pageTitle = pageData.title || '机场推荐｜JCTJ.CC'
    const pageDesc = pageData.description || '中文机场推荐、品牌档案、套餐比较与网络知识平台。'

    const jsonLdGraph: Record<string, unknown>[] = [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: '机场推荐中心',
        url: SITE_URL,
        logo: `${SITE_URL}/logo-dark.svg`
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: '机场推荐中心',
        publisher: { '@id': `${SITE_URL}/#organization` },
        inLanguage: 'zh-CN'
      },
      {
        '@type': pageData.frontmatter.schemaType === 'Article' ? 'Article' : 'WebPage',
        url: canonicalUrl,
        name: pageTitle,
        headline: pageTitle,
        description: pageDesc,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        inLanguage: 'zh-CN'
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: '首页', item: `${SITE_URL}/` },
          ...(canonicalUrl !== `${SITE_URL}/`
            ? [{ '@type': 'ListItem', position: 2, name: pageTitle, item: canonicalUrl }]
            : [])
        ]
      }
    ]

    if (canonicalUrl === `${SITE_URL}/ranking/`) {
      jsonLdGraph.push({
        '@type': 'ItemList',
        name: '2026—2027 机场推荐排行榜（12 家）',
        numberOfItems: 12,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: '边缘节点 EdgeNova (S级)', url: `${SITE_URL}/brands/edge-nova/` },
          { '@type': 'ListItem', position: 2, name: '极连云 JiLianYun (A级)', url: `${SITE_URL}/brands/jilianyun/` },
          { '@type': 'ListItem', position: 3, name: '光年梯 Lightyear (A级)', url: `${SITE_URL}/brands/guangnianti/` },
          { '@type': 'ListItem', position: 4, name: '速界 SpeedWorld (A级)', url: `${SITE_URL}/brands/sujie/` },
          { '@type': 'ListItem', position: 5, name: '快狸 KuaiLi (A级)', url: `${SITE_URL}/brands/kuaili/` },
          { '@type': 'ListItem', position: 6, name: '可信云 Kosing Cloud (A级)', url: `${SITE_URL}/brands/kexinyun/` },
          { '@type': 'ListItem', position: 7, name: '云界线 YunJieXian (B级)', url: `${SITE_URL}/brands/yunjiexian/` },
          { '@type': 'ListItem', position: 8, name: '大佬云 DaLaoYun (B级)', url: `${SITE_URL}/brands/dalaoyun/` },
          { '@type': 'ListItem', position: 9, name: '环球梯 HuanQiuTi (B级)', url: `${SITE_URL}/brands/huanqiuti/` },
          { '@type': 'ListItem', position: 10, name: '闪电鼠 ShanDianShu (B级)', url: `${SITE_URL}/brands/shandianshu/` },
          { '@type': 'ListItem', position: 11, name: '神行加速 ShenXing (B级)', url: `${SITE_URL}/brands/shenxing/` },
          { '@type': 'ListItem', position: 12, name: '榴莲云 LiuLianYun (B级)', url: `${SITE_URL}/brands/liulianyun/` }
        ]
      })
    }

    if (canonicalUrl === `${SITE_URL}/clients/`) {
      jsonLdGraph.push({
        '@type': 'HowTo',
        name: '机场订阅导入与客户端配置步骤',
        step: [
          { '@type': 'HowToStep', position: 1, name: '复制标准订阅链接', text: '在机场面板仪表盘复制 Clash 或通用 V2Ray 订阅 URL。' },
          { '@type': 'HowToStep', position: 2, name: '导入配置文件', text: '将订阅链接粘贴到 Clash Verge Rev、Shadowrocket 或 V2RayN 并更新订阅。' },
          { '@type': 'HowToStep', position: 3, name: '选择规则分流模式', text: '日常推荐开启 Rule 规则模式，确保国内直连、海外走代理。' },
          { '@type': 'HowToStep', position: 4, name: '开启系统代理或 TUN 模式', text: '桌面浏览器开启系统代理；终端或原生应用开启 TUN 模式。' }
        ]
      })
    }

    if (canonicalUrl === `${SITE_URL}/tizi/`) {
      jsonLdGraph.push({
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: '梯子推荐哪个比较好？新手第一单买哪家？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '如果希望兼顾全线 IPLC 专线、1x 倍率、不限设备与低试错成本，优先看 S 级唯一重点推荐边缘节点（支持 ¥15 限时体验月付及 ¥5.9/月 45G 年付用券档）；如需对比其他月付透明方案，可参考 A 级候选的极连云、光年梯与可信云。'
            }
          },
          {
            '@type': 'Question',
            name: '电脑和手机买一个梯子账号能共用吗？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '可以。同一条订阅链接可同时导入电脑和手机客户端，只需注意套餐对同时在线设备数的限制即可。'
            }
          },
          {
            '@type': 'Question',
            name: '为什么买完梯子后，开启了却打不开海外网站？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '90% 源于本地系统时间误差超过 60 秒（需开启自动同步网络时间），或客户端未开启系统代理 / TUN 模式。'
            }
          }
        ]
      })
    }

    if (canonicalUrl.startsWith(`${SITE_URL}/faq/`) && canonicalUrl !== `${SITE_URL}/faq/`) {
      jsonLdGraph.push({
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: pageTitle,
            acceptedAnswer: {
              '@type': 'Answer',
              text: pageDesc
            }
          }
        ]
      })
    }

    pageData.frontmatter.head.push(
      ['link', { rel: 'canonical', href: canonicalUrl }],
      ['meta', { property: 'og:url', content: canonicalUrl }],
      ['meta', { property: 'og:title', content: pageTitle }],
      ['meta', { property: 'og:description', content: pageDesc }],
      ['script', { type: 'application/ld+json' }, JSON.stringify({ '@context': 'https://schema.org', '@graph': jsonLdGraph })]
    )
  },

  themeConfig: {
    logo: { light: '/logo-dark.svg', dark: '/logo-dark.svg', alt: '机场推荐中心' },
    siteTitle: '机场推荐中心',
    outline: {
      level: [2, 3],
      label: '本页目录'
    },
    docFooter: {
      prev: '上一篇',
      next: '下一篇'
    },
    lastUpdated: {
      text: '核验与更新于'
    },
    nav: [
      { text: '首页', link: '/' },
      {
        text: '机场推荐 <span class="nav-hot-badge">HOT</span>',
        items: [
          { text: '机场推荐总览', link: '/' },
          { text: '机场推荐排行榜 (S/A/B)', link: '/ranking/' },
          { text: '2026 年度机场推荐总结', link: '/2026/' },
          { text: '2027 新年选购前瞻', link: '/2027/' },
          { text: '每 GB 性价比排行', link: '/value/' },
          { text: '双品牌横向对比', link: '/compare/' }
        ]
      },
      { text: '梯子推荐', link: '/tizi/' },
      { text: '品牌评测', link: '/brands/' },
      {
        text: '科普与工具',
        items: [
          { text: '机场科普百科 (30篇)', link: '/wiki/' },
          { text: '翻墙工具与客户端下载', link: '/tools/' },
          { text: '线路架构 (IEPL/IPLC/BGP)', link: '/network/' },
          { text: '节点与出口 IP 知识', link: '/nodes/' },
          { text: '新手选购指南', link: '/guide/' },
          { text: '客户端配置教程', link: '/clients/' },
          { text: '网络故障排查', link: '/troubleshooting/' }
        ]
      },
      { text: 'AI 指南', link: '/ai/' },
      {
        text: '影视娱乐',
        items: [
          { text: '影视娱乐总览', link: '/entertainment/' },
          { text: 'AI 漫剧', link: '/entertainment/ai-comics/' },
          { text: '精品短剧', link: '/entertainment/short-dramas/' },
          { text: '成人向剧情短剧 (18+)', link: '/entertainment/mature-dramas/' },
          { text: '海外流媒体指南', link: '/entertainment/streaming-guide/' },
          { text: '短剧观看体验', link: '/entertainment/viewing-experience/' },
          { text: '影音隐私与安全', link: '/entertainment/privacy-security/' }
        ]
      },
      { text: '问题库', link: '/faq/' },
      { text: '搜索', link: '/search/' }
    ],

    sidebar: {
      '/brands/': [
        {
          text: '机场品牌数据库 (12 家)',
          items: [
            { text: '品牌库总览', link: '/brands/' },
            { text: '边缘节点 (重点推荐)', link: '/brands/edge-nova/' },
            { text: '极连云', link: '/brands/jilianyun/' },
            { text: '光年梯', link: '/brands/guangnianti/' },
            { text: '速界', link: '/brands/sujie/' },
            { text: '快狸', link: '/brands/kuaili/' },
            { text: '可信云', link: '/brands/kexinyun/' },
            { text: '云界线', link: '/brands/yunjiexian/' },
            { text: '大佬云', link: '/brands/dalaoyun/' },
            { text: '环球梯', link: '/brands/huanqiuti/' },
            { text: '闪电鼠', link: '/brands/shandianshu/' },
            { text: '榴莲云', link: '/brands/liulianyun/' },
            { text: '神行加速', link: '/brands/shenxing/' }
          ]
        }
      ],
      '/tizi/': [
        {
          text: '梯子推荐与选型',
          items: [
            { text: '2026-2027 梯子推荐指南', link: '/tizi/' },
            { text: 'S/A/B 机场排行榜', link: '/ranking/' },
            { text: '梯子客户端下载中心', link: '/tools/' },
            { text: '机场与梯子区别科普', link: '/wiki/what-is-airport/' }
          ]
        }
      ],
      '/ranking/': [
        {
          text: '榜单与价格分析',
          items: [
            { text: '综合排行榜 (S/A/B)', link: '/ranking/' },
            { text: '每 GB 性价比排行', link: '/value/' },
            { text: '品牌横向对比', link: '/compare/' }
          ]
        }
      ],
      '/2026/': [
        {
          text: '年度推荐与选购',
          items: [
            { text: '2026 机场推荐', link: '/2026/' },
            { text: '2027 机场推荐', link: '/2027/' },
            { text: '新手选购指南', link: '/guide/' }
          ]
        }
      ],
      '/2027/': [
        {
          text: '年度推荐与选购',
          items: [
            { text: '2026 机场推荐', link: '/2026/' },
            { text: '2027 机场推荐', link: '/2027/' },
            { text: '新手选购指南', link: '/guide/' }
          ]
        }
      ],
      '/network/': [
        {
          text: '线路与节点百科',
          items: [
            { text: '线路架构 (IEPL/IPLC/BGP)', link: '/network/' },
            { text: '节点、倍率与出口 IP', link: '/nodes/' }
          ]
        }
      ],
      '/nodes/': [
        {
          text: '线路与节点百科',
          items: [
            { text: '线路架构 (IEPL/IPLC/BGP)', link: '/network/' },
            { text: '节点、倍率与出口 IP', link: '/nodes/' }
          ]
        }
      ],
      '/clients/': [
        {
          text: '客户端与排障手册',
          items: [
            { text: '客户端配置指南', link: '/clients/' },
            { text: '网络故障排查', link: '/troubleshooting/' }
          ]
        }
      ],
      '/troubleshooting/': [
        {
          text: '客户端与排障手册',
          items: [
            { text: '客户端配置指南', link: '/clients/' },
            { text: '网络故障排查', link: '/troubleshooting/' }
          ]
        }
      ],
      '/ai/': [
        {
          text: 'AI 使用指南',
          items: [
            { text: 'AI 工具库与 Logo 矩阵', link: '/ai/' },
            { text: 'AI 下载与安装指南', link: '/ai/download-guide/' },
            { text: 'ChatGPT 网络连接', link: '/ai/chatgpt-network/' },
            { text: 'Gemini 网络连接', link: '/ai/gemini-network/' },
            { text: 'Claude 网络连接', link: '/ai/claude-network/' },
            { text: 'AI 连接失败与 DNS 规则', link: '/ai/connection-failed/' },
            { text: 'IP 出口与风控诊断', link: '/ai/ip-exit-diagnostics/' }
          ]
        }
      ],
      '/faq/': [
        {
          text: '机场问题库 (FAQ)',
          items: [
            { text: '问题库总览与搜索', link: '/faq/' },
            { text: '机场怎么选（新手决策）', link: '/faq/how-to-choose/' },
            { text: '月付和年付有什么区别', link: '/faq/monthly-vs-annual/' },
            { text: '流量倍率怎么算', link: '/faq/multiplier-explained/' },
            { text: '不限时流量靠谱吗', link: '/faq/unlimited-time-traffic/' },
            { text: '机场订阅怎么导入', link: '/faq/import-subscription/' },
            { text: '节点连接失败怎么办', link: '/faq/node-timeout/' },
            { text: 'AI 服务为什么提示地区不可用', link: '/faq/ai-ip-risk/' }
          ]
        }
      ],
      '/articles/': [
        {
          text: '深度专题文章',
          items: [
            { text: '稳定机场如何判断', link: '/articles/stable-airport-criteria/' },
            { text: '机场套餐流量倍率完整解释', link: '/articles/traffic-multiplier-explained/' },
            { text: '12 家品牌套餐与服务资料对比', link: '/articles/12-brands-comparison/' },
            { text: '购买前需要核实的关键问题', link: '/articles/pre-purchase-checklist/' }
          ]
        }
      ],
      '/entertainment/': [
        {
          text: 'AI 漫剧与短剧娱乐',
          items: [
            { text: '影视娱乐总览', link: '/entertainment/' },
            { text: 'AI 漫剧：技术与观看', link: '/entertainment/ai-comics/' },
            { text: '2026 AI 漫剧趋势', link: '/entertainment/ai-comics-trends/' },
            { text: '精品竖屏短剧体验', link: '/entertainment/short-dramas/' },
            { text: '成人向剧情短剧 (18+)', link: '/entertainment/mature-dramas/' },
            { text: '海外流媒体网络要求', link: '/entertainment/streaming-guide/' },
            { text: '流媒体机场选购指南', link: '/entertainment/streaming-airport-selection/' },
            { text: '短剧卡顿与画质排查', link: '/entertainment/viewing-experience/' },
            { text: '手机端短剧客户端配置', link: '/entertainment/mobile-setup/' },
            { text: '影音隐私与安全保护', link: '/entertainment/privacy-security/' },
            { text: '地区限制与合规注意事项', link: '/entertainment/legal-compliance/' }
          ]
        }
      ]
    },

    footer: {
      message: '机场推荐中心 · 2026-2027 机场推荐、梯子推荐与线路选购指南',
      copyright: 'Copyright © 2026-2027 机场推荐中心'
    }
  }
})
