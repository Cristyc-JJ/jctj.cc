<script setup lang="ts">
import { ref, computed } from 'vue'
import { FAQ_ITEMS, type FaqCategory } from '../../../../src/data/faq-items'

type FilterCat = '全部' | FaqCategory

const categories: FilterCat[] = [
  '全部',
  '机场购买',
  '套餐与流量',
  '线路与节点',
  '客户端配置',
  '订阅问题',
  'AI 连接',
  '退款与售后'
]

const search = ref('')
const activeCat = ref<FilterCat>('全部')
const openIds = ref<Record<string, boolean>>({ 'buy-01': true, 'plan-01': true })

const counts = computed(() => {
  const map: Record<string, number> = { 全部: FAQ_ITEMS.length }
  for (const item of FAQ_ITEMS) {
    map[item.category] = (map[item.category] || 0) + 1
  }
  return map
})

const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  return FAQ_ITEMS.filter((item) => {
    const matchCat = activeCat.value === '全部' || item.category === activeCat.value
    const matchQ =
      !q ||
      item.q.toLowerCase().includes(q) ||
      item.a.toLowerCase().includes(q) ||
      item.category.includes(q)
    return matchCat && matchQ
  })
})

function toggle(id: string) {
  openIds.value[id] = !openIds.value[id]
}
</script>

<template>
  <div class="op-faq-hub">
    <section class="op-faq-hero">
      <div class="op-faq-container">
        <span class="op-badge">JCTJ.CC · 独立机场问题库（共 {{ FAQ_ITEMS.length }} 题）</span>
        <h1 class="op-faq-h1">机场常见问题库（150+ 题）：购买、套餐、线路、客户端与 AI 连接</h1>
        <p class="op-faq-sub">
          按 7 大高频场景分类整理 {{ FAQ_ITEMS.length }} 个真实高频问题，点击即可展开直接答案，核心专题附带深度教程直达链接。
        </p>

        <div class="op-faq-search-wrap">
          <input
            v-model="search"
            type="search"
            placeholder="搜索 150+ 问题：如 月付、倍率、不限时、TUN、订阅、ChatGPT、退款..."
          />
          <span class="op-faq-count">当前匹配：{{ filtered.length }} 题</span>
        </div>

        <div class="op-faq-cats">
          <button
            v-for="c in categories"
            :key="c"
            type="button"
            class="op-filter-pill"
            :class="{ 'is-active': activeCat === c }"
            @click="activeCat = c"
          >
            {{ c }} ({{ counts[c] || 0 }})
          </button>
        </div>
      </div>
    </section>

    <section class="op-faq-container op-faq-body">
      <div class="op-faq-list">
        <div v-for="item in filtered" :key="item.id" class="op-glass-card op-faq-row">
          <button type="button" class="op-faq-q" :aria-expanded="!!openIds[item.id]" @click="toggle(item.id)">
            <span class="op-faq-q-left">
              <span class="op-cat-mini">{{ item.category }}</span>
              <span v-if="item.isHot" class="op-hot-tag">热门</span>
              <strong>{{ item.q }}</strong>
            </span>
            <span class="op-faq-icon">{{ openIds[item.id] ? '−' : '+' }}</span>
          </button>
          <div v-show="openIds[item.id]" class="op-faq-a">
            <p>{{ item.a }}</p>
            <a v-if="item.link" :href="item.link" class="op-faq-more">阅读完整专题 →</a>
          </div>
        </div>
      </div>

      <p v-if="!filtered.length" class="op-empty">未找到匹配的问题，可前往 <a href="/search/">全站静态搜索</a> 检索。</p>
    </section>
  </div>
</template>

<style scoped>
.op-faq-hub { background: var(--op-white); padding-bottom: 64px; }
.op-faq-container { max-width: 1140px; margin: 0 auto; padding: 0 24px; }
.op-faq-hero {
  padding: 44px 0 28px;
  border-bottom: 1px solid var(--op-silver-mist);
  background: linear-gradient(180deg, #FFFFFF 0%, #F5F5F4 100%);
}
.op-faq-h1 { margin: 14px 0 10px; font-size: clamp(1.65rem, 2.6vw, 2.2rem); font-weight: 800; color: var(--op-obsidian); }
.op-faq-sub { margin: 0 0 20px; font-size: 15px; color: var(--op-graphite); max-width: 780px; }
.op-faq-search-wrap { display: flex; align-items: center; gap: 14px; flex-wrap: wrap; margin-bottom: 16px; }
.op-faq-search-wrap input {
  width: 100%;
  max-width: 580px;
  padding: 12px 16px;
  border-radius: 12px;
  border: 1px solid var(--op-pearl);
  background: var(--op-white);
  font-size: 14.5px;
}
.op-faq-count { font-size: 13px; color: #666; font-weight: 600; }
.op-faq-cats { display: flex; flex-wrap: wrap; gap: 8px; }
.op-filter-pill {
  padding: 7px 14px;
  border-radius: 999px;
  border: 1px solid var(--op-pearl);
  background: var(--op-white);
  color: var(--op-obsidian);
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
}
.op-filter-pill.is-active { background: var(--op-obsidian); color: #FFF; border-color: var(--op-obsidian); }

.op-faq-body { padding-top: 28px; }
.op-faq-list { display: flex; flex-direction: column; gap: 10px; }
.op-faq-row { overflow: hidden; }
.op-faq-q {
  width: 100%;
  background: transparent;
  border: none;
  padding: 16px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  text-align: left;
  cursor: pointer;
}
.op-faq-q-left { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; }
.op-faq-q-left strong { font-size: 15px; color: var(--op-obsidian); font-weight: 650; }
.op-cat-mini { font-size: 11px; padding: 2px 8px; border-radius: 999px; background: var(--op-mist); border: 1px solid var(--op-pearl); color: #555; }
.op-hot-tag { font-size: 11px; font-weight: 700; color: #DC2626; background: #FEE2E2; padding: 2px 8px; border-radius: 999px; }
.op-faq-icon { font-size: 18px; color: var(--op-silver); flex-shrink: 0; }
.op-faq-a { padding: 0 20px 16px; border-top: 1px solid var(--op-silver-mist); padding-top: 12px; }
.op-faq-a p { margin: 0 0 8px; font-size: 14px; line-height: 1.7; color: var(--op-graphite); }
.op-faq-more { font-size: 13px; font-weight: 600; color: var(--op-obsidian); }
.op-empty { margin-top: 24px; color: #666; }
</style>
