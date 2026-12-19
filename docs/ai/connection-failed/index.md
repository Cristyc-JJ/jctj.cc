---
title: AI 工具连接失败排查：DNS 污染与代理规则配置
description: 系统排查 AI 桌面端、CLI 工具及浏览器插件无法连接的根因，涵盖 Fake-IP DNS 配置、TUN 模式与环境变量代理设置。
schemaType: Article
---

# AI 工具连接失败排查：DNS 与代理规则配置

**直接答案**：当网页端正常但桌面端 App、终端 CLI（如 Python SDK / Node 调用）或 IDE 插件报 `Connection Error` / `ETIMEDOUT` 时，通常是因为**应用未读取系统代理**或 **DNS 解析返回了污染地址**。

## 四步标准排查流程

1. **开启 TUN 模式**：Clash Verge Rev / Mihomo / Stash 开启 TUN 虚拟网卡后，可接管不遵循 HTTP 系统代理的桌面应用与终端请求。
2. **检查 DNS 模式（Fake-IP vs Redir-Host）**：在 Mihomo 内核中开启 `fake-ip` 模式并配置海外 DoH 上游（如 `https://1.1.1.1/dns-query` 走代理），防止本地先解析出错误 IP。
3. **终端显式配置代理环境变量**：若暂不开 TUN 模式，可在终端临时设置 `HTTP_PROXY` / `HTTPS_PROXY` 指向客户端本地端口（通常为 `7890` 或 `7897`）。
4. **核对系统时间**：时间偏差超过 60 秒会导致 TLS 握手直接失败。

更多基础故障排查请见 [网络故障排查手册](/troubleshooting/)。
