# JCTJ.CC V2.0 技术 SEO 审计基线

## 1. 已具备项（V1.0）
- 静态 HTML 完整输出（VitePress SSG），无客户端空壳。
- 26/26 页面具备独立 `<title>`、`<meta name="description">`、唯一 `<h1>` 与 `<link rel="canonical">`（`npm.cmd run seo:check` 0 异常）。
- `robots.txt`、`sitemap.xml`、`rss.xml`、Pagefind 与随机生成的 IndexNow 密钥文件均已就位。

## 2. V2.0 技术 SEO 升级项
1. **顶部导航与信息架构**：引入 `机场推荐 🔴 HOT` 导航组及 `AI 使用指南`、`机场问题库` 入口，确保所有新增栏目均可从首页与导航栏通过普通 `<a>` 链接直达。
2. **结构化数据精准分级**：
   - `/ranking/` 增加 `ItemList`（对应真实 12 家 S/A/B 榜单）。
   - `/clients/`、`/troubleshooting/` 等实操教程页增加 `HowTo`。
   - `/faq/` 独立问题页按规范配置 `FAQPage`，不向无真实 FAQ 的页面滥用 `FAQPage`。
3. **关键词映射台账**：建立 `src/data/keyword-map.ts` 登记全部主词与长尾词的目标 URL、搜索意图与防内耗规则。
