<script setup lang="ts">
import { ref, computed } from 'vue'
import { AI_TOOLS, type AiCategory } from '../../../../src/data/ai-tools'

type FilterCat = '全部' | AiCategory
const categories: FilterCat[] = ['全部', 'AI 对话与大模型', 'AI 编程与开发', 'AI 图像与视频', 'AI 音频与效率']
const activeCat = ref<FilterCat>('全部')
const search = ref('')

const filteredTools = computed(() => {
  const q = search.value.trim().toLowerCase()
  return AI_TOOLS.filter((t) => {
    const matchCat = activeCat.value === '全部' || t.category === activeCat.value
    const matchQ = !q || t.name.toLowerCase().includes(q) || t.regionNote.toLowerCase().includes(q) || t.accessChannel.toLowerCase().includes(q)
    return matchCat && matchQ
  })
})
</script>

<template>
  <div class="op-ai-hub">
    <section class="op-ai-hero">
      <div class="op-ai-container">
        <span class="op-badge">JCTJ.CC · AI 工具库与网络连接专区</span>
        <h1 class="op-ai-h1">AI 工具库、真实 Logo 矩阵与 AI 下载/网络指南</h1>
        <p class="op-ai-sub">
          收录 36 款主流 AI 对话、AI 编程、图像视频与音频效率产品真实 Logo，集中解决 <strong>AI 客户端与 App 下载失败</strong>、<strong>地区限制报错</strong>、<strong>终端 CLI 代理配置</strong> 与 <strong>IP 出口风控</strong> 问题。（注：任何机场均无法保证永久解锁特定 AI 服务，本栏目仅提供客观网络配置方案。）
        </p>

        <div class="op-ai-quick-cards">
          <a href="/ai/download-guide/" class="op-glass-card op-ai-guide-pill">
            <strong>AI 下载与安装指南</strong>
            <span>解决外区 App Store / Google Play / 桌面端 / npm CLI 下载失败 →</span>
          </a>
          <a href="/ai/chatgpt-network/" class="op-glass-card op-ai-guide-pill">
            <strong>ChatGPT / Gemini / Claude</strong>
            <span>地区报错、Cloudflare 验证循环与单地区固定分流 →</span>
          </a>
          <a href="/ai/connection-failed/" class="op-glass-card op-ai-guide-pill">
            <strong>DNS 泄露与终端代理</strong>
            <span>TUN 虚拟网卡、Fake-IP 与桌面端 Connection Error 排查 →</span>
          </a>
        </div>
      </div>
    </section>

    <section class="op-ai-container op-ai-matrix-sec">
      <div class="op-ai-controls">
        <input
          v-model="search"
          type="search"
          placeholder="搜索 AI 工具：如 ChatGPT、Claude Code、Cursor、Sora、Midjourney..."
          class="op-ai-search"
        />
        <div class="op-ai-tabs">
          <button
            v-for="c in categories"
            :key="c"
            type="button"
            class="op-filter-pill"
            :class="{ 'is-active': activeCat === c }"
            @click="activeCat = c"
          >
            {{ c }}
          </button>
        </div>
      </div>

      <div class="op-ai-grid">
        <a
          v-for="tool in filteredTools"
          :key="tool.id"
          :href="tool.guideUrl"
          class="op-glass-card op-ai-card"
        >
          <div class="op-ai-card-head">
            <img :src="tool.logo" :alt="`${tool.name} Logo`" width="38" height="38" loading="lazy" class="op-ai-logo" />
            <div>
              <h2>{{ tool.name }}</h2>
              <span class="op-ai-cat">{{ tool.category }}</span>
            </div>
          </div>
          <p class="op-ai-channel"><strong>下载 / 入口：</strong>{{ tool.accessChannel }}</p>
          <p class="op-ai-note"><strong>网络要点：</strong>{{ tool.regionNote }}</p>
        </a>
      </div>
    </section>
  </div>
</template>

<style scoped>
.op-ai-hub { background: var(--op-white); padding-bottom: 64px; }
.op-ai-container { max-width: 1140px; margin: 0 auto; padding: 0 24px; }
.op-ai-hero {
  padding: 44px 0 30px;
  border-bottom: 1px solid var(--op-silver-mist);
  background: linear-gradient(180deg, #FFFFFF 0%, #F5F5F4 100%);
}
.op-ai-h1 { margin: 14px 0 12px; font-size: clamp(1.7rem, 2.7vw, 2.25rem); font-weight: 800; color: var(--op-obsidian); }
.op-ai-sub { margin: 0 0 22px; font-size: 15px; line-height: 1.75; color: var(--op-graphite); max-width: 820px; }

.op-ai-quick-cards { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
.op-ai-guide-pill {
  padding: 16px 18px;
  text-decoration: none !important;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.op-ai-guide-pill strong { font-size: 14.5px; color: var(--op-obsidian); }
.op-ai-guide-pill span { font-size: 12.5px; color: #555; line-height: 1.5; }

.op-ai-matrix-sec { padding-top: 32px; }
.op-ai-controls { display: flex; flex-direction: column; gap: 14px; margin-bottom: 24px; }
.op-ai-search {
  width: 100%;
  max-width: 560px;
  padding: 12px 16px;
  border-radius: 12px;
  border: 1px solid var(--op-pearl);
  background: var(--op-mist);
  font-size: 14.5px;
}
.op-ai-tabs { display: flex; flex-wrap: wrap; gap: 8px; }
.op-filter-pill {
  padding: 7px 15px;
  border-radius: 999px;
  border: 1px solid var(--op-pearl);
  background: var(--op-white);
  color: var(--op-obsidian);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}
.op-filter-pill.is-active { background: var(--op-obsidian); color: #FFF; border-color: var(--op-obsidian); }

.op-ai-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
.op-ai-card {
  padding: 18px;
  text-decoration: none !important;
  color: inherit;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.op-ai-card-head { display: flex; align-items: center; gap: 12px; margin-bottom: 4px; }
.op-ai-logo {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  padding: 5px;
  background: var(--op-mist);
  border: 1px solid var(--op-pearl);
  object-fit: contain;
}
.op-ai-card-head h2 { margin: 0; font-size: 1.02rem; font-weight: 750; color: var(--op-obsidian); }
.op-ai-cat { font-size: 11.5px; color: #777; }
.op-ai-channel, .op-ai-note { margin: 0; font-size: 12.8px; line-height: 1.55; color: var(--op-graphite); }

@media (max-width: 960px) {
  .op-ai-quick-cards, .op-ai-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 640px) {
  .op-ai-quick-cards, .op-ai-grid { grid-template-columns: 1fr; }
}
</style>
