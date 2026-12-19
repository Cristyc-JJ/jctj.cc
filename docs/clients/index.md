---
title: 客户端与使用教程：Windows / macOS / iOS / Android 完整手册
description: 2026–2027 主流机场客户端配置手册：涵盖 Clash Verge Rev、Mihomo、V2RayN、Shadowrocket 与 Stash 的订阅导入、规则分流与 TUN 模式配置。
schemaType: Article
---

# 客户端与使用教程：全平台订阅配置手册

**直接结论**：购买机场服务后，只需在面板复制**订阅链接（Subscription URL）**并导入对应平台的现代客户端即可使用。2026—2027 年请务必选用基于 **Mihomo (Clash Meta)** 或 **sing-box** 内核的活跃维护客户端，切勿继续使用已停更的旧版 Clash for Windows。

## 一、全平台主流客户端选型矩阵

| 操作系统 | 推荐主流客户端 | 内核 / 协议兼容性 | 核心优势与适用人群 |
| :--- | :--- | :--- | :--- |
| **Windows** | Clash Verge Rev / Mihomo Party / V2RayN | Mihomo / Xray / sing-box | 支持 Reality / Hysteria2、TUN 虚拟网卡与丰富规则集 {#windows} |
| **macOS** | Clash Verge Rev / Stash / Mihomo Party | Mihomo / Clash 生态 | 完美适配 Apple Silicon，Stash 具备原生 macOS 交互 {#macos} |
| **iOS / iPadOS** | Shadowrocket（小火箭）/ Stash | 全协议支持 / Clash 规则兼容 | 需外区 Apple ID 下载，轻量省电 {#ios} |
| **Android** | Clash Meta for Android / v2rayNG | Mihomo / Xray / Hysteria2 | 开源免费，支持分应用代理（Per-App Proxy） {#android} |

## 二、标准四步配置操作流程

### 第一步：获取并区分订阅格式
登录你选购的机场面板（例如 S 级推荐的[边缘节点](/brands/edge-nova/)或[品牌库](/brands/)中的其他品牌），在仪表盘找到「复制订阅链接」。
- 使用 Clash Verge Rev / Mihomo / Stash 时，复制 **Clash 订阅**（返回 YAML 格式）。
- 使用 V2RayN / v2rayNG 时，复制 **通用订阅**（返回 Base64 节点列表）。
- 使用 iOS Shadowrocket 时，两种格式通常均可直接识别。

### 第二步：导入配置文件并设置自动更新
- **Clash Verge Rev / Mihomo Party**：打开左侧「订阅（Profiles）」→ 顶部粘贴订阅链接 → 点击「导入」→ 右键该订阅设置 `Update Interval` 为 `1440` 分钟（每天自动同步最新节点）。
- **Shadowrocket（iOS）**：点击右上角 `+` → 类型选择 `Subscribe` → 粘贴 URL 点击「完成」。
- **V2RayN（Windows）**：进入「订阅分组」→「订阅分组设置」→ 添加链接后点击「更新全部订阅」。

### 第三步：选择规则分流模式（Rule vs Global）
- **规则模式（Rule，日常 99% 场景推荐）**：基于 GeoSite/GeoIP 自动分流，国内网站直连（不耗机场流量），海外网站走代理。
- **全局模式（Global）**：所有流量强制经过代理节点，仅用于临时排查规则遗漏，日常切忌长期开启。

### 第四步：开启系统代理或 TUN 模式
- **浏览器日常上网**：打开客户端「系统代理（System Proxy）」开关即可。
- **终端 CLI（npm/pip/git）、桌面 AI 客户端（Cursor/ChatGPT App）或游戏**：这些程序不读取系统 HTTP 代理，必须开启客户端的 **TUN 模式（虚拟网卡）**（Windows 下需先点击安装 Service Mode 服务模式）。

## 三、兼容主流客户端的 12 家机场推荐参照

<EmbeddedRankingBoard mode="table" title="支持 Clash / Mihomo / Shadowrocket 的 12 家机场对照" subtitle="全部 12 家收录品牌均支持主流 Clash 与 Shadowrocket 标准订阅导入。" />

## 四、常见问题与排障直达

- 订阅链接无法拉取或节点全部超时？请阅读 [网络故障排查手册](/troubleshooting/)。
- 需要解决 iOS 外区下载 ChatGPT / Claude 或终端 CLI 代理？请查看 [AI 下载与安装指南](/ai/download-guide/)。
- 更多客户端细节问答：[客户端配置 FAQ（22 题）](/faq/) · [机场科普百科](/wiki/)
