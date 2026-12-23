<script setup lang="ts">
import { ref, computed } from 'vue'
import brandsData from '../../../../src/data/brands.json'
import { randomizeLinkTarget } from '../../../../src/utils/brand-link'

const brandASlug = ref('edge-nova')
const brandBSlug = ref('jilianyun')

const brandA = computed(() => brandsData.find((b) => b.slug === brandASlug.value) || brandsData[0])
const brandB = computed(() => brandsData.find((b) => b.slug === brandBSlug.value) || brandsData[1])
</script>

<template>
  <div class="op-glass-card op-compare-box">
    <div class="op-compare-selectors">
      <label class="op-sel-group">
        <span>对比品牌 A</span>
        <select v-model="brandASlug">
          <option v-for="b in brandsData" :key="b.slug" :value="b.slug">
            {{ b.nameZh }}{{ b.isFeatured ? '（重点推荐）' : '' }}
          </option>
        </select>
      </label>
      <label class="op-sel-group">
        <span>对比品牌 B</span>
        <select v-model="brandBSlug">
          <option v-for="b in brandsData" :key="b.slug" :value="b.slug">
            {{ b.nameZh }}{{ b.isFeatured ? '（重点推荐）' : '' }}
          </option>
        </select>
      </label>
    </div>

    <table class="op-compare-table">
      <thead>
        <tr>
          <th>对比维度</th>
          <th>{{ brandA.nameZh }}</th>
          <th>{{ brandB.nameZh }}</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>站内定位</td>
          <td>{{ brandA.tierLabel }}</td>
          <td>{{ brandB.tierLabel }}</td>
        </tr>
        <tr>
          <td>核验状态</td>
          <td>{{ brandA.verificationStatus }}</td>
          <td>{{ brandB.verificationStatus }}</td>
        </tr>
        <tr>
          <td>线路类型</td>
          <td>{{ brandA.lineType }}</td>
          <td>{{ brandB.lineType }}</td>
        </tr>
        <tr>
          <td>节点规模</td>
          <td>{{ brandA.nodeCount }}</td>
          <td>{{ brandB.nodeCount }}</td>
        </tr>
        <tr>
          <td>流量倍率</td>
          <td>{{ brandA.multiplier }}</td>
          <td>{{ brandB.multiplier }}</td>
        </tr>
        <tr>
          <td>设备数量限制</td>
          <td>{{ brandA.deviceLimit }}</td>
          <td>{{ brandB.deviceLimit }}</td>
        </tr>
        <tr>
          <td>参考起步月付</td>
          <td>¥{{ brandA.startingMonthlyPriceCny }}/月起<template v-if="brandA.discountedMonthlyPriceCny">（折后 ¥{{ brandA.discountedMonthlyPriceCny }}）</template></td>
          <td>¥{{ brandB.startingMonthlyPriceCny }}/月起<template v-if="brandB.discountedMonthlyPriceCny">（折后 ¥{{ brandB.discountedMonthlyPriceCny }}）</template></td>
        </tr>
        <tr>
          <td>专属优惠码</td>
          <td><code>{{ brandA.couponCode }}</code></td>
          <td><code>{{ brandB.couponCode }}</code></td>
        </tr>
        <tr>
          <td>起步流量参考</td>
          <td>{{ brandA.startingQuota }}</td>
          <td>{{ brandB.startingQuota }}</td>
        </tr>
        <tr>
          <td>官方入口</td>
          <td><a :href="brandA.registerUrl" target="_blank" :rel="brandA.relAttribute" @click="randomizeLinkTarget(brandA, $event)" @auxclick="randomizeLinkTarget(brandA, $event)">前往核验 ↗</a></td>
          <td><a :href="brandB.registerUrl" target="_blank" :rel="brandB.relAttribute" @click="randomizeLinkTarget(brandB, $event)" @auxclick="randomizeLinkTarget(brandB, $event)">前往核验 ↗</a></td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.op-compare-box {
  padding: 24px;
  margin: 24px 0;
}
.op-compare-selectors {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  margin-bottom: 18px;
}
.op-sel-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 13px;
  font-weight: 600;
}
.op-sel-group select {
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid var(--op-pearl);
  background: var(--op-mist);
  color: var(--op-obsidian);
  font-size: 14px;
}
@media (max-width: 640px) {
  .op-compare-selectors {
    grid-template-columns: 1fr;
  }
}
</style>
