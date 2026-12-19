# JCTJ.CC V2.0 可用技能与免费工具盘点

## 1. 已发现并实际调用的 Antigravity Skills
| 技能名称 | 路径 | 本次用途 |
| :--- | :--- | :--- |
| `bing-blog-seo` | `~/.gemini/config/skills/bing-blog-seo/SKILL.md` | 运行 `overlap.mjs`（重复率）与 `check.mjs`（静态抓取与 Sitemap 校验） |
| `seo-audit` | `~/.gemini/config/skills/seo-audit/SKILL.md` | Technical SEO、On-Page 与防关键词内耗核查 |
| `schema` | `~/.gemini/config/skills/schema/SKILL.md` | 规范 JSON-LD（`Article`、`ItemList`、`FAQPage`、`HowTo`、`BreadcrumbList`） |
| `playwright` | `~/.agents/skills/playwright/SKILL.md` | 多视口响应式与 DOM 渲染脚本验证 |

## 2. 本地已安装 / 可用开源工具与 MCP
- **Pagefind (`pagefind@1.6.0`)**：已安装，用于全站静态中文全文搜索索引。
- **Chrome DevTools MCP (`chrome-devtools`)**：已连接，用于真实浏览器渲染、控制台错误排查与响应式视口检查。
- **自研审计脚本**：`scripts/seo-audit.mjs`（Title/Desc/H1/Canonical 检查）与 `scripts/postbuild.mjs`（Pagefind + RSS + IndexNow URL 清单）。
- **外部免费在线工具（上线后人工复查用）**：Google Rich Results Test、Schema Markup Validator、Bing Webmaster Tools、Google Search Console、PageSpeed Insights（本地未付费订阅任何商业 SEO API）。
