<script setup lang="ts">
import { ref, computed } from 'vue'
import { WIKI_TOPICS, type WikiCategory } from '../../../../src/data/wiki-topics'

type FilterCat = '全部' | WikiCategory
const categories: FilterCat[] = ['全部', '选型入门', '线路与节点', '套餐与计费', '客户端与协议', '排障与安全']
const activeCat = ref<FilterCat>('全部')
const search = ref('')

const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  return WIKI_TOPICS.filter((t) => {
    const matchCat = activeCat.value === '全部' || t.category === activeCat.value
    const matchQ = !q || t.title.toLowerCase().includes(q) || t.summary.toLowerCase().includes(q)
    return matchCat && matchQ
  })
})
</script>

<template>
  <div class="op-wiki-hub">
    <section class="op-wiki-hero">
      <div class="op-wiki-container">
        <span class="op-badge">JCTJ.CC · 机场科普百科（共 {{ WIKI_TOPICS.length }} 篇专题）</span>
        <h1 class="op-wiki-h1">机场科普百科：围绕「机场推荐」的 30 个核心原理与选型专题</h1>
        <p class="op-wiki-sub">
          系统梳理机场服务从零入门到进阶选型的 30 个关键概念，涵盖怎么选机场、IPLC/IEPL/BGP 专线原理、流量倍率、客户端内核、TUN 模式与风控避坑。
        </p>

        <div class="op-wiki-controls">
          <input
            v-model="search"
            type="search"
            placeholder="搜索科普专题：如 怎么选机场、IPLC、倍率、TUN、Reality、订阅..."
            class="op-wiki-search"
          />
          <div class="op-wiki-cats">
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
      </div>
    </section>

    <section class="op-wiki-container op-wiki-body">
      <div class="op-wiki-grid">
        <a v-for="t in filtered" :key="t.slug" :href="`/wiki/${t.slug}/`" class="op-glass-card op-wiki-card">
          <div class="op-wiki-top">
            <span class="op-wiki-num">{{ t.num }}</span>
            <span class="op-badge">{{ t.category }}</span>
          </div>
          <h2>{{ t.title }}</h2>
          <p>{{ t.summary }}</p>
          <span class="op-wiki-link">阅读科普全文 →</span>
        </a>
      </div>
    </section>
  </div>
</template>

<style scoped>
.op-wiki-hub { background: var(--op-white); padding-bottom: 64px; }
.op-wiki-container { max-width: 1140px; margin: 0 auto; padding: 0 24px; }
.op-wiki-hero {
  padding: 44px 0 28px;
  border-bottom: 1px solid var(--op-silver-mist);
  background: linear-gradient(180deg, #FFFFFF 0%, #F5F5F4 100%);
}
.op-wiki-h1 { margin: 14px 0 10px; font-size: clamp(1.65rem, 2.6vw, 2.2rem); font-weight: 800; color: var(--op-obsidian); }
.op-wiki-sub { margin: 0 0 20px; font-size: 15px; color: var(--op-graphite); max-width: 780px; }
.op-wiki-controls { display: flex; flex-direction: column; gap: 12px; }
.op-wiki-search {
  width: 100%;
  max-width: 560px;
  padding: 12px 16px;
  border-radius: 12px;
  border: 1px solid var(--op-pearl);
  background: var(--op-white);
  font-size: 14.5px;
}
.op-wiki-cats { display: flex; flex-wrap: wrap; gap: 8px; }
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

.op-wiki-body { padding-top: 30px; }
.op-wiki-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
.op-wiki-card {
  padding: 20px;
  text-decoration: none !important;
  color: inherit;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.op-wiki-top { display: flex; justify-content: space-between; align-items: center; }
.op-wiki-num { font-size: 12px; font-weight: 800; color: var(--op-silver); letter-spacing: 0.08em; }
.op-wiki-card h2 { margin: 4px 0 0; font-size: 1.05rem; font-weight: 750; color: var(--op-obsidian); line-height: 1.4; }
.op-wiki-card p { margin: 0; font-size: 13.5px; color: var(--op-graphite); line-height: 1.6; flex: 1; }
.op-wiki-link { font-size: 13px; font-weight: 600; color: var(--op-obsidian); }

@media (max-width: 960px) { .op-wiki-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 640px) { .op-wiki-grid { grid-template-columns: 1fr; } }
</style>
