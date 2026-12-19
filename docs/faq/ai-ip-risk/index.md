---
title: 为什么使用机场后 ChatGPT / Gemini 仍提示地区不可用？
description: 解答使用代理节点后依然遇到 ChatGPT 或 Gemini 地区限制报错的技术原因，以及如何通过客户端分流规则解决。
---

# 为什么使用机场后 ChatGPT / Gemini 仍提示地区不可用？

**直接答案**：最常见的原因是**客户端默认规则把流量分配到了香港节点**（OpenAI 与 Google Gemini 均不支持香港地区），或者当前出口 IP 已被目标平台列入共享数据中心风控名单。

## 解决步骤

1. 将 AI 策略组手动切换至 **日本、新加坡、台湾或美国** 节点，并关闭自动测速切换。
2. 确认客户端规则已包含 `openai.com`、`chatgpt.com`、`gemini.google.com` 等域名。
3. 若网页正常但桌面 App 报错，请开启客户端 **TUN 模式**。

深入排查请看：[ChatGPT 网络连接](/ai/chatgpt-network/) · [Gemini 网络连接](/ai/gemini-network/) · [IP 出口与风控诊断](/ai/ip-exit-diagnostics/)
