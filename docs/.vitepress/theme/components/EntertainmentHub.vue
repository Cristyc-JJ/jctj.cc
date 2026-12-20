<script setup lang="ts">
const sections = [
  {
    tag: 'AI 漫剧 · 技术与观看',
    title: 'AI 漫剧是什么？制作技术与观看方式',
    desc: '拆解 AI 漫剧从脚本分镜、角色一致性生图、动态视频生成到配音剪辑的制作链路与合规观看渠道。',
    url: '/entertainment/ai-comics/'
  },
  {
    tag: 'AI 漫剧 · 2026 趋势',
    title: '2026 AI 漫剧发展与内容趋势',
    desc: '分析竖屏节奏化、互动叙事与多模态配音如何推动 AI 短剧成为流媒体平台的新增长点。',
    url: '/entertainment/ai-comics-trends/'
  },
  {
    tag: '精品短剧 · 体验对比',
    title: '竖屏短剧与传统影视的观看体验区别',
    desc: '从镜头语言、单集时长、移动端单手交互与带宽加载特性，对比竖屏短剧与传统横屏长剧的差异。',
    url: '/entertainment/short-dramas/'
  },
  {
    tag: '18+ 成人向专题',
    title: '成人向剧情短剧的类型与合法平台选择 (18+)',
    desc: '面向 18 岁及以上成年人，客观梳理海外持牌分级平台上的成人向剧情短剧类型与合规边界。',
    url: '/entertainment/mature-dramas/',
    isMature: true
  },
  {
    tag: '海外流媒体 · 网络要求',
    title: '海外影音平台的网络连接要求',
    desc: '解析 1080P/4K 流媒体自适应码率、CDN 节点延迟、丢包率与带宽吞吐对观影流畅度的影响。',
    url: '/entertainment/streaming-guide/'
  },
  {
    tag: '流媒体 × 机场选购',
    title: '如何选择适合流媒体观看的机场服务',
    desc: '结合 IPLC/IEPL 专线架构、1x 流量倍率与多设备支持，挑选高画质观影不卡顿的机场方案。',
    url: '/entertainment/streaming-airport-selection/'
  },
  {
    tag: '观影排障 · 画质优化',
    title: '短剧加载缓慢、画质下降的排查方法',
    desc: '逐步定位晚高峰卡顿、客户端规则误走直连、DNS 污染与码率自动降级等常见播放故障。',
    url: '/entertainment/viewing-experience/'
  },
  {
    tag: '移动端 · 竖屏配置',
    title: '手机端短剧观看与客户端配置指南',
    desc: '针对 iOS（Shadowrocket / Stash）与 Android（Clash Meta / v2rayNG）优化竖屏短剧播放与省电策略。',
    url: '/entertainment/mobile-setup/'
  },
  {
    tag: '影音隐私与安全',
    title: '观看影音内容时如何保护个人隐私',
    desc: '从浏览器指纹、DNS 防泄露、无痕会话隔离与订阅凭证安全四个维度守护个人观影隐私。',
    url: '/entertainment/privacy-security/'
  },
  {
    tag: '地区限制与合规',
    title: '流媒体服务的地区限制与合法使用注意事项',
    desc: '科普版权分区机制、平台服务条款（ToS）边界以及合规使用海外正版流媒体平台的注意事项。',
    url: '/entertainment/legal-compliance/'
  }
]
</script>

<template>
  <div class="op-ent-hub">
    <section class="op-ent-hero">
      <div class="op-ent-container">
        <div class="op-obsidian-stage op-ent-banner">
          <div class="op-ent-banner-copy">
            <span class="op-badge op-badge-obsidian">机场推荐中心 · 影视娱乐延伸专栏</span>
            <h1 class="op-ent-h1">AI 漫剧、精品短剧与海外流媒体观看指南</h1>
            <p class="op-ent-sub">
              围绕 <strong>AI 漫剧</strong>、<strong>竖屏短剧</strong>、<strong>成人向剧情短剧（18+）</strong> 与 <strong>海外流媒体网络优化</strong> 建立的独立专题。本栏目作为机场推荐与梯子选购的延伸指南，帮助观影用户在合规前提下获得更流畅、更私密的影音体验。
            </p>
            <div class="op-ent-actions">
              <a href="/entertainment/ai-comics/" class="op-btn-white">探索 AI 漫剧专题</a>
              <a href="/entertainment/streaming-airport-selection/" class="op-btn-outline-silver">流媒体机场选购指南</a>
            </div>
          </div>
          <div class="op-ent-cinema-card">
            <span class="op-cinema-label">STREAMING & PRIVACY</span>
            <strong>六大核心板块</strong>
            <ul>
              <li>AI 漫剧技术与趋势</li>
              <li>精品竖屏短剧体验</li>
              <li>成人向剧情短剧 (18+)</li>
              <li>海外流媒体网络要求</li>
              <li>短剧缓冲与画质排查</li>
              <li>影音隐私与合规指南</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section class="op-ent-container op-ent-grid-sec">
      <div class="op-ent-grid">
        <a
          v-for="sec in sections"
          :key="sec.url"
          :href="sec.url"
          class="op-glass-card op-ent-card"
        >
          <div class="op-ent-card-top">
            <span class="op-badge">{{ sec.tag }}</span>
            <span v-if="sec.isMature" class="op-mature-tag">18+</span>
          </div>
          <h2>{{ sec.title }}</h2>
          <p>{{ sec.desc }}</p>
          <span class="op-ent-more">阅读专题全文 →</span>
        </a>
      </div>
    </section>
  </div>
</template>

<style scoped>
.op-ent-hub { background: var(--op-white); padding-bottom: 64px; }
.op-ent-container { max-width: 1140px; margin: 0 auto; padding: 0 24px; }
.op-ent-hero { padding: 36px 0 28px; }
.op-ent-banner {
  padding: 34px 32px;
  display: grid;
  grid-template-columns: 1.35fr 0.65fr;
  gap: 28px;
  align-items: center;
}
.op-ent-h1 {
  margin: 14px 0 12px;
  font-size: clamp(1.7rem, 2.7vw, 2.3rem);
  font-weight: 800;
  color: #FFFFFF;
  line-height: 1.25;
}
.op-ent-sub {
  margin: 0 0 22px;
  font-size: 14.5px;
  line-height: 1.75;
  color: #D9D9D9;
}
.op-ent-actions { display: flex; flex-wrap: wrap; gap: 10px; }
.op-btn-white {
  display: inline-flex; align-items: center; padding: 10px 20px; border-radius: 999px;
  background: #FFF; color: #171717 !important; font-weight: 700; font-size: 13.5px; text-decoration: none !important;
}
.op-btn-outline-silver {
  display: inline-flex; align-items: center; padding: 10px 20px; border-radius: 999px;
  border: 1px solid rgba(166,166,166,0.5); color: #ECECEC !important; font-weight: 600; font-size: 13.5px; text-decoration: none !important;
}
.op-ent-cinema-card {
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 16px;
  padding: 20px;
}
.op-cinema-label { display: block; font-size: 11px; letter-spacing: 0.12em; color: #A6A6A6; margin-bottom: 6px; }
.op-ent-cinema-card strong { display: block; font-size: 1.05rem; color: #FFF; margin-bottom: 10px; }
.op-ent-cinema-card ul { margin: 0; padding-left: 18px; font-size: 13.5px; line-height: 1.85; color: #D9D9D9; }

.op-ent-grid-sec { padding-top: 12px; }
.op-ent-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; }
.op-ent-card {
  padding: 22px;
  text-decoration: none !important;
  color: inherit;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.op-ent-card-top { display: flex; justify-content: space-between; align-items: center; }
.op-mature-tag { padding: 2px 9px; border-radius: 999px; background: #DC2626; color: #FFF; font-size: 11px; font-weight: 800; }
.op-ent-card h2 { margin: 4px 0 0; font-size: 1.12rem; font-weight: 750; color: var(--op-obsidian); line-height: 1.4; }
.op-ent-card p { margin: 0; font-size: 14px; line-height: 1.68; color: var(--op-graphite); flex: 1; }
.op-ent-more { font-size: 13.5px; font-weight: 600; color: var(--op-obsidian); }

@media (max-width: 860px) {
  .op-ent-banner { grid-template-columns: 1fr; padding: 24px 20px; }
  .op-ent-grid { grid-template-columns: 1fr; }
}
</style>
