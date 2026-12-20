<script setup lang="ts">
import { ref, onMounted } from 'vue'

const confirmed = ref(false)
const STORAGE_KEY = 'jctj_18plus_confirmed'

onMounted(() => {
  try {
    if (sessionStorage.getItem(STORAGE_KEY) === '1') {
      confirmed.value = true
    }
  } catch {
    // ignore storage errors
  }
})

function acceptAge() {
  confirmed.value = true
  try {
    sessionStorage.setItem(STORAGE_KEY, '1')
  } catch {
    // ignore
  }
}
</script>

<template>
  <div class="op-age-wrap">
    <div class="op-age-banner" role="note" aria-label="18+ 成人向内容提示">
      <span class="op-age-pill">18+ 成人向专题提示</span>
      <p>
        本页面仅探讨面向成年人（18 岁及以上）的剧情向短剧类型、合法分级平台与合规观看规范，不托管、不传播任何未经授权或露骨色情资源。
      </p>
    </div>

    <div v-if="!confirmed" class="op-obsidian-stage op-age-gate">
      <span class="op-age-pill-dark">18+ 年龄访问确认</span>
      <h3>确认您已年满 18 周岁</h3>
      <p>
        下方内容涉及成人向剧情短剧的题材分类、平台分级制度及隐私保护科普。如果您未满 18 周岁，请立即离开本页面。
      </p>
      <div class="op-age-actions">
        <button type="button" class="op-btn-white" @click="acceptAge">
          我已满 18 周岁，继续阅读专题
        </button>
        <a href="/entertainment/" class="op-btn-outline-silver">
          返回影视娱乐总览
        </a>
      </div>
    </div>

    <div v-else class="op-age-content">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.op-age-wrap {
  margin: 20px 0;
}
.op-age-banner {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  flex-wrap: wrap;
  padding: 14px 18px;
  border-radius: 14px;
  background: #FEF2F2;
  border: 1px solid #FECACA;
  margin-bottom: 18px;
}
.op-age-banner p {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.65;
  color: #7F1D1D;
  flex: 1;
  min-width: 240px;
}
.op-age-pill {
  padding: 3px 10px;
  border-radius: 999px;
  background: #DC2626;
  color: #FFFFFF;
  font-size: 11.5px;
  font-weight: 800;
  white-space: nowrap;
}
.op-age-gate {
  padding: 32px 28px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}
.op-age-pill-dark {
  padding: 4px 12px;
  border-radius: 999px;
  background: #DC2626;
  color: #FFFFFF;
  font-size: 12px;
  font-weight: 800;
}
.op-age-gate h3 {
  margin: 4px 0 0 !important;
  color: #FFFFFF !important;
  font-size: 1.3rem !important;
}
.op-age-gate p {
  margin: 0;
  max-width: 540px;
  font-size: 14px;
  line-height: 1.7;
  color: #D9D9D9;
}
.op-age-actions {
  margin-top: 8px;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
}
.op-btn-white {
  padding: 10px 22px;
  border-radius: 999px;
  background: #FFFFFF;
  color: #171717;
  font-size: 13.5px;
  font-weight: 700;
  border: none;
  cursor: pointer;
}
.op-btn-outline-silver {
  padding: 10px 20px;
  border-radius: 999px;
  border: 1px solid rgba(166, 166, 166, 0.55);
  color: #ECECEC !important;
  font-size: 13.5px;
  font-weight: 600;
  text-decoration: none !important;
}
</style>
