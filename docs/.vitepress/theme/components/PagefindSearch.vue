<script setup lang="ts">
import { ref, onMounted } from 'vue'

interface SearchResultItem {
  url: string
  meta?: { title?: string }
  excerpt?: string
}

const query = ref('')
const results = ref<SearchResultItem[]>([])
const loading = ref(false)
const ready = ref(false)
let pagefind: any = null

onMounted(async () => {
  try {
    const pfUrl = '/pagefind/' + 'pagefind.js'
    pagefind = await import(/* @vite-ignore */ pfUrl)
    await pagefind.init()
    ready.value = true
  } catch {
    ready.value = false
  }
})

async function onSearch() {
  if (!pagefind || !query.value.trim()) {
    results.value = []
    return
  }
  loading.value = true
  const res = await pagefind.search(query.value)
  const items = await Promise.all(res.results.slice(0, 12).map((r: any) => r.data()))
  results.value = items
  loading.value = false
}
</script>

<template>
  <div class="op-glass-card op-search-box">
    <div class="op-search-bar">
      <input
        v-model="query"
        type="search"
        placeholder="输入关键词搜索：如 边缘节点、IEPL、Clash、月付、待核验..."
        @input="onSearch"
      />
    </div>
    <p v-if="!ready" class="op-search-hint">
      站内全量静态搜索索引（Pagefind）将在生产构建后自动生效；开发模式下可直接通过顶部导航或栏目索引浏览。
    </p>
    <p v-else-if="loading" class="op-search-hint">正在检索索引...</p>
    <ul v-else-if="results.length" class="op-search-results">
      <li v-for="(item, idx) in results" :key="idx">
        <a :href="item.url" class="op-search-item">
          <strong>{{ item.meta?.title || item.url }}</strong>
          <p v-html="item.excerpt"></p>
        </a>
      </li>
    </ul>
    <p v-else-if="query.trim()" class="op-search-hint">未找到与「{{ query }}」匹配的页面。</p>
  </div>
</template>

<style scoped>
.op-search-box {
  padding: 24px;
  margin: 20px 0;
}
.op-search-bar input {
  width: 100%;
  padding: 14px 18px;
  border-radius: 12px;
  border: 1px solid var(--op-pearl);
  background: var(--op-mist);
  color: var(--op-obsidian);
  font-size: 16px;
}
.op-search-hint {
  margin-top: 14px;
  font-size: 14px;
  color: #666;
}
.op-search-results {
  list-style: none !important;
  padding: 0 !important;
  margin: 18px 0 0 !important;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.op-search-item {
  display: block;
  padding: 14px 16px;
  border-radius: 12px;
  background: var(--op-mist);
  text-decoration: none !important;
  border: 1px solid var(--op-silver-mist);
}
.op-search-item strong {
  color: var(--op-obsidian);
}
.op-search-item p {
  margin: 6px 0 0;
  font-size: 13.5px;
  color: var(--op-graphite);
}
</style>
