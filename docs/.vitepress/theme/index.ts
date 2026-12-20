import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import './styles/obsidian-pearl.css'

import HomeLayout from './components/HomeLayout.vue'
import ObsidianHero4D from './components/ObsidianHero4D.vue'
import BrandProfileCard from './components/BrandProfileCard.vue'
import PlanMatrixCard from './components/PlanMatrixCard.vue'
import CostCalculator from './components/CostCalculator.vue'
import BrandCompareTable from './components/BrandCompareTable.vue'
import LineArchitectureDiagram from './components/LineArchitectureDiagram.vue'
import KeyTakeawayCard from './components/KeyTakeawayCard.vue'
import PagefindSearch from './components/PagefindSearch.vue'
import RankingPage from './components/RankingPage.vue'
import FaqHub from './components/FaqHub.vue'
import AiToolsHub from './components/AiToolsHub.vue'
import EmbeddedRankingBoard from './components/EmbeddedRankingBoard.vue'
import WikiHub from './components/WikiHub.vue'
import ToolsHub from './components/ToolsHub.vue'
import EdgeNovaPromoCard from './components/EdgeNovaPromoCard.vue'
import AgeNoticeGate from './components/AgeNoticeGate.vue'
import EntertainmentHub from './components/EntertainmentHub.vue'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('HomeLayout', HomeLayout)
    app.component('ObsidianHero4D', ObsidianHero4D)
    app.component('BrandProfileCard', BrandProfileCard)
    app.component('PlanMatrixCard', PlanMatrixCard)
    app.component('CostCalculator', CostCalculator)
    app.component('BrandCompareTable', BrandCompareTable)
    app.component('LineArchitectureDiagram', LineArchitectureDiagram)
    app.component('KeyTakeawayCard', KeyTakeawayCard)
    app.component('PagefindSearch', PagefindSearch)
    app.component('RankingPage', RankingPage)
    app.component('FaqHub', FaqHub)
    app.component('AiToolsHub', AiToolsHub)
    app.component('EmbeddedRankingBoard', EmbeddedRankingBoard)
    app.component('WikiHub', WikiHub)
    app.component('ToolsHub', ToolsHub)
    app.component('EdgeNovaPromoCard', EdgeNovaPromoCard)
    app.component('AgeNoticeGate', AgeNoticeGate)
    app.component('EntertainmentHub', EntertainmentHub)
  }
} satisfies Theme
