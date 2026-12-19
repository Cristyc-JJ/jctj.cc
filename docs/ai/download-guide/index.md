---
title: AI 客户端、App 与 CLI 工具下载安装完整指南
description: 解决 ChatGPT、Claude、Gemini、Poe、Cursor、Claude Code 等 AI 产品在 iOS App Store、Android Google Play、桌面端与终端 CLI 中的下载失败与地区限制问题。
schemaType: Article
---

# AI 客户端、App 与 CLI 工具下载安装完整指南

**直接答案**：国内网络环境下无法直接下载海外 AI 应用，核心卡点分为四类：**iOS 账号地区限制**、**Android Google Play 商店分区**、**桌面安装包（Cursor/Antigravity）CDN 断连**，以及 **npm/pip/GitHub CLI 安装未走终端代理**。对照下方对应平台方案即可逐一解决。

## 一、iOS / iPadOS（ChatGPT / Claude / Poe / Grok / Suno）

1. **必须使用非国区 Apple ID**：中国大陆区 App Store 未上架 ChatGPT、Claude、Poe 等海外 AI 应用。需在「设置 → 媒体与购买项目」退出当前账号，登录美区、日区或港区/台区 Apple ID 后再搜索下载。
2. **注意正版名称与开发者核验**：
   - **ChatGPT**：开发者为 `OpenAI`。
   - **Claude**：开发者为 `Anthropic PBC`。
   - **Poe**：开发者为 `Quora, Inc.`。
3. **下载后首次打开报错**：下载仅需外区账号，但**打开登录与对话**时仍需开启支持对应地区的机场节点（建议日本、新加坡、台湾或美国，详见 [ChatGPT 网络连接](/ai/chatgpt-network/)）。

## 二、Android（Google Play 地区锁与安装包）

- **提示「此商品在您所在的国家/地区不可用」**：说明 Google Play 账号归属地仍受限，或当前代理节点地区不被支持。请切换至**美区/日区节点**并清理 Google Play 应用缓存后重试。
- **无法使用 Google Play 时**：部分设备可先通过可靠开源/官方渠道确认框架，但切勿下载来路不明的第三方修改版 APK，以免泄露 API Key 或账号 Cookie。

## 三、桌面端（Cursor / Windsurf / Antigravity / Notion AI）

1. **官网安装包下载极慢或 `Failed - Network error`**：确保客户端已开启**系统代理**或 **TUN 模式**，并将下载域名（如 `cursor.com`、`github.com`、`objects.githubusercontent.com`）纳入代理规则。
2. **安装后登录回调卡死**：桌面 IDE 登录时常在浏览器完成 OAuth 授权后跳回本地端口（`localhost`），请确保客户端规则中 `localhost` 与 `127.0.0.1` 处于**直连（DIRECT）**状态，切勿被代理规则劫持。

## 四、终端 CLI 与开源权重下载（Claude Code / Codex / Gemini CLI / Aider）

当使用 `npm install -g @anthropic-ai/claude-code`、`npm install -g @openai/codex` 或 `pip install aider-chat` 时：
- **推荐方案**：在 Clash Verge Rev / Mihomo 中直接开启 **TUN 模式**，所有终端命令自动走分流规则。
- **备选方案（显式环境变量）**：
  - PowerShell：`$env:HTTP_PROXY="http://127.0.0.1:7890"; $env:HTTPS_PROXY="http://127.0.0.1:7890"`
  - Bash / macOS：`export http_proxy=http://127.0.0.1:7890 https_proxy=http://127.0.0.1:7890`

## 相关指南

- [返回 AI 工具库与 36 款产品 Logo 矩阵](/ai/)
- [AI 连接失败：DNS 污染与规则配置](/ai/connection-failed/)
- [客户端配置教程（Clash / Shadowrocket / V2RayN）](/clients/)
