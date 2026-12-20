---
title: 手机端短剧观看与客户端配置指南（iOS / Android）
description: 针对 iPhone 与安卓手机观看竖屏短剧、AI 漫剧的客户端配置指南，涵盖 Shadowrocket 小火箭、Stash、Clash Meta 与 v2rayNG 的分流与省电优化。
schemaType: Article
---

# 手机端短剧观看与客户端配置指南

**直接结论**：手机端看竖屏短剧（9:16）最讲究**“切集秒开、后台不断连、耗电可控”**。iOS 推荐使用 **Shadowrocket（小火箭）** 或 **Stash**，Android 推荐使用 **Clash Meta for Android** 或 **v2rayNG**，并确保日常运行在 `Rule` 规则分流模式下。

## 一、iOS（iPhone / iPad）观影配置建议

1. **客户端获取**：使用非国区 Apple ID 在 App Store 下载正版 **Shadowrocket** 或 **Stash**（切勿安装来路不明的共享描述文件）。
2. **订阅与节点选择**：导入机场订阅后，在首页「全局路由」选择 **`配置（Config）`**（即规则分流），避免国内 App 流量走代理。
3. **关闭后台高频测速省电**：在连续追剧期间不需要后台每分钟 Ping 全部节点，手动选定一条低延迟、1x 倍率的专线节点即可。

## 二、Android（安卓手机）观影配置建议

1. **客户端获取**：从 GitHub Release 下载 `arm64-v8a.apk` 安装 **Clash Meta for Android** 或 **v2rayNG**（安装包与选包说明见 [翻墙工具下载中心](/tools/)）。
2. **开启分应用代理（Per-App Proxy）**：安卓客户端独有的分应用代理功能非常实用——你可以设置仅让海外流媒体 App 与特定浏览器走代理，微信、抖音、支付宝等国内应用全部绕过代理，既省电又防止国内应用误判异常。

## 三、手机端观影防耗流小贴士

- 在移动蜂窝网络（4G/5G）下看短剧时，可在流媒体 App 设置中关闭“自动播放下一集高清预览”，防止不经意间跑完月度流量。
- 购买套餐前可用 [每 GB 成本计算器](/value/) 核对观影月度预算，或参考 [流媒体机场选购指南](/entertainment/streaming-airport-selection/)。
