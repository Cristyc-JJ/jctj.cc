<script setup lang="ts">
import { ref, computed } from 'vue'
import { CLIENT_TOOLS, type ClientPlatform } from '../../../../src/data/clients'
import EmbeddedRankingBoard from './EmbeddedRankingBoard.vue'

type FilterPlat = '全部' | ClientPlatform
const platforms: FilterPlat[] = ['全部', 'Windows', 'macOS', 'Android', 'iOS', 'Linux']
const activePlat = ref<FilterPlat>('全部')

const filteredClients = computed(() => {
  if (activePlat.value === '全部') return CLIENT_TOOLS
  return CLIENT_TOOLS.filter((c) => c.platforms.includes(activePlat.value as ClientPlatform))
})
</script>

<template>
  <div class="op-tools-page">
    <!-- 顶部导语 -->
    <section class="op-tools-hero">
      <div class="op-tools-container">
        <span class="op-badge">JCTJ.CC · 2026—2027 翻墙工具与客户端中心</span>
        <h1 class="op-tools-h1">2026 翻墙工具推荐及下载（机场推荐 + Clash、小火箭、v2rayN、v2rayNG）</h1>
        <p class="op-tools-sub">
          科学上网由两部分组成：<strong>1）稳定可靠的机场订阅服务</strong>；<strong>2）适配当前系统的客户端软件</strong>。客户端本身只是免费壳工具，必须配合机场订阅才能连接使用。
        </p>
      </div>
    </section>

    <div class="op-tools-container op-tools-body">
      <!-- 第一部分：机场推荐（先选机场订阅） -->
      <section class="op-tools-sec">
        <div class="op-sec-label">STEP 01 · 先选机场订阅</div>
        <h2 class="op-tools-h2">第一部分：2026—2027 机场推荐排行榜</h2>
        <p class="op-tools-lead">
          尚未购买订阅的用户，建议优先从 S 级唯一主推 <strong>边缘节点（EdgeNova）</strong> 或 A 级候选品牌中选择月付方案，获取订阅链接后再配置下方客户端。
        </p>
        <EmbeddedRankingBoard
          mode="tier-split"
          title="翻墙工具配套：12 家机场推荐榜（S/A/B 分级）"
          subtitle="全部 12 家均原生兼容 Clash Verge Rev、Shadowrocket（小火箭）、v2rayN 与 v2rayNG。"
        />
      </section>

      <!-- 第二部分：客户端推荐（按设备选工具 + 真实 Logo） -->
      <section class="op-tools-sec">
        <div class="op-sec-label">STEP 02 · 按设备装客户端</div>
        <h2 class="op-tools-h2">第二部分：电脑和手机客户端推荐及官方下载（真实 Logo 矩阵）</h2>
        <p class="op-tools-lead">
          按设备快速推荐：<strong>Windows/macOS</strong> 首选 Clash Verge Rev 或 v2rayN；<strong>iOS (iPhone/iPad)</strong> 必备 Shadowrocket（小火箭）；<strong>Android</strong> 首选 Clash Meta for Android 或 v2rayNG。
        </p>

        <div class="op-plat-tabs" role="tablist">
          <button
            v-for="p in platforms"
            :key="p"
            type="button"
            class="op-filter-pill"
            :class="{ 'is-active': activePlat === p }"
            @click="activePlat = p"
          >
            {{ p }}
          </button>
        </div>

        <div class="op-client-grid">
          <article v-for="c in filteredClients" :key="c.id" class="op-glass-card op-c-card">
            <div class="op-c-head">
              <img :src="c.logo" :alt="`${c.name} Logo`" width="48" height="48" loading="lazy" class="op-c-logo" />
              <div>
                <div class="op-c-title-row">
                  <h3>{{ c.name }}</h3>
                  <span class="op-badge">{{ c.badge }}</span>
                </div>
                <span class="op-c-kernel">内核：{{ c.kernel }} · 支持：{{ c.platforms.join(' / ') }}</span>
              </div>
            </div>
            <p class="op-c-summary">{{ c.summary }}</p>
            <div class="op-c-tip">
              <strong>下载选包提示：</strong>{{ c.downloadTip }}
            </div>
            <div class="op-c-actions">
              <a :href="c.officialUrl" target="_blank" rel="noopener noreferrer" class="op-btn-obsidian-sm">
                官方下载页 ↗
              </a>
              <a href="/clients/" class="op-btn-pearl-sm">导入配置教程</a>
            </div>
          </article>
        </div>
      </section>

      <!-- 第三部分：下载与上手必看常见问题 -->
      <section class="op-tools-sec">
        <div class="op-sec-label">STEP 03 · 常见上手疑问</div>
        <h2 class="op-tools-h2">下载与配置高频问题解答</h2>
        <div class="op-qa-grid">
          <div class="op-glass-card op-qa-card">
            <h3>1. GitHub 下载页那么多文件，到底点哪个？</h3>
            <p>Windows 64 位电脑认准 <code>x64-setup.exe</code> 或 <code>windows-64</code>；苹果 M1/M2/M3/M4 芯片 Mac 选 <code>arm64.dmg</code> / <code>aarch64.dmg</code>（Intel 老 Mac 选 <code>x64.dmg</code>）；安卓手机选 <code>arm64-v8a.apk</code>。</p>
          </div>
          <div class="op-glass-card op-qa-card">
            <h3>2. 电脑和手机能用同一条订阅链接吗？</h3>
            <p>可以。同一机场账号的订阅链接可同时导入电脑和手机客户端，只需注意套餐规定的“同时在线设备数”限制（例如 S 级推荐的边缘节点不限设备数）。</p>
          </div>
          <div class="op-glass-card op-qa-card">
            <h3>3. 小火箭（Shadowrocket）在哪儿填订阅？</h3>
            <p>打开小火箭点击右上角 <code>+</code> 号 → 类型选择 <code>Subscribe</code> → 在 URL 栏粘贴机场订阅链接并保存，回到首页打开连接开关即可。</p>
          </div>
          <div class="op-glass-card op-qa-card">
            <h3>4. 节点测速有延迟数字，网页还是打不开？</h3>
            <p>先检查电脑/手机系统时间是否误差超过 60 秒（开启自动同步时间），其次确认是否开启了系统代理或 TUN 模式。详细排查见 <a href="/troubleshooting/">故障排查手册</a>。</p>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.op-tools-page { background: var(--op-white); padding-bottom: 64px; }
.op-tools-container { max-width: 1140px; margin: 0 auto; padding: 0 24px; }
.op-tools-hero {
  padding: 44px 0 28px;
  border-bottom: 1px solid var(--op-silver-mist);
  background: linear-gradient(180deg, #FFFFFF 0%, #F5F5F4 100%);
}
.op-tools-h1 { margin: 14px 0 10px; font-size: clamp(1.65rem, 2.6vw, 2.2rem); font-weight: 800; color: var(--op-obsidian); line-height: 1.25; }
.op-tools-sub { margin: 0; font-size: 15px; line-height: 1.75; color: var(--op-graphite); max-width: 820px; }

.op-tools-body { padding-top: 36px; display: flex; flex-direction: column; gap: 48px; }
.op-sec-label { font-size: 12px; font-weight: 800; letter-spacing: 0.1em; color: var(--op-silver); margin-bottom: 4px; }
.op-tools-h2 { margin: 0 0 8px; font-size: 1.45rem; font-weight: 750; color: var(--op-obsidian); }
.op-tools-lead { margin: 0 0 18px; font-size: 14.5px; color: var(--op-graphite); line-height: 1.7; }

.op-plat-tabs { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 20px; }
.op-filter-pill {
  padding: 7px 16px;
  border-radius: 999px;
  border: 1px solid var(--op-pearl);
  background: var(--op-white);
  color: var(--op-obsidian);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}
.op-filter-pill.is-active { background: var(--op-obsidian); color: #FFF; border-color: var(--op-obsidian); }

.op-client-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; }
.op-c-card { padding: 20px; display: flex; flex-direction: column; gap: 12px; }
.op-c-head { display: flex; align-items: center; gap: 14px; }
.op-c-logo { width: 48px; height: 48px; border-radius: 12px; object-fit: cover; border: 1px solid var(--op-pearl); background: #FFF; flex-shrink: 0; }
.op-c-title-row { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; }
.op-c-title-row h3 { margin: 0; font-size: 1.08rem; font-weight: 750; color: var(--op-obsidian); }
.op-c-kernel { display: block; margin-top: 3px; font-size: 12px; color: #666; }
.op-c-summary { margin: 0; font-size: 13.8px; line-height: 1.65; color: var(--op-graphite); }
.op-c-tip { background: var(--op-mist); border: 1px solid var(--op-silver-mist); border-radius: 10px; padding: 10px 12px; font-size: 12.5px; line-height: 1.55; color: #444; }
.op-c-actions { margin-top: auto; display: flex; gap: 10px; }
.op-btn-obsidian-sm { display: inline-flex; align-items: center; padding: 8px 16px; border-radius: 999px; background: var(--op-obsidian); color: #FFF !important; font-size: 13px; font-weight: 600; text-decoration: none !important; }
.op-btn-pearl-sm { display: inline-flex; align-items: center; padding: 8px 16px; border-radius: 999px; background: var(--op-white); border: 1px solid var(--op-pearl); color: var(--op-obsidian) !important; font-size: 13px; font-weight: 600; text-decoration: none !important; }

.op-qa-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
.op-qa-card { padding: 20px; }
.op-qa-card h3 { margin: 0 0 8px; font-size: 1rem; color: var(--op-obsidian); }
.op-qa-card p { margin: 0; font-size: 13.8px; line-height: 1.65; color: var(--op-graphite); }

@media (max-width: 768px) {
  .op-client-grid, .op-qa-grid { grid-template-columns: 1fr; }
}
</style>
