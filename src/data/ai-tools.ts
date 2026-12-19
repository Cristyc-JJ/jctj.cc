export type AiCategory =
  | 'AI 对话与大模型'
  | 'AI 编程与开发'
  | 'AI 图像与视频'
  | 'AI 音频与效率'

export interface AiToolItem {
  id: string
  name: string
  category: AiCategory
  logo: string
  accessChannel: string
  regionNote: string
  guideUrl: string
}

export const AI_TOOLS: AiToolItem[] = [
  // AI 对话与大模型 (11)
  { id: 'chatgpt', name: 'ChatGPT', category: 'AI 对话与大模型', logo: '/images/ai/chatgpt.svg', accessChannel: 'Web / iOS(外区) / Android / 桌面端', regionNote: '需美/日/新/台节点（避开香港）', guideUrl: '/ai/chatgpt-network/' },
  { id: 'claude', name: 'Claude', category: 'AI 对话与大模型', logo: '/images/ai/claude.svg', accessChannel: 'Web / iOS(外区) / Android / 桌面端', regionNote: '严格风控，建议固定单地区出口', guideUrl: '/ai/claude-network/' },
  { id: 'gemini', name: 'Gemini', category: 'AI 对话与大模型', logo: '/images/ai/gemini.svg', accessChannel: 'Web / Android / Google App', regionNote: '需美/日/新/台节点（避开香港）', guideUrl: '/ai/gemini-network/' },
  { id: 'deepseek', name: 'DeepSeek', category: 'AI 对话与大模型', logo: '/images/ai/deepseek.svg', accessChannel: 'Web / iOS / Android', regionNote: '国内直连可用，API 跨境需分流', guideUrl: '/ai/connection-failed/' },
  { id: 'grok', name: 'Grok', category: 'AI 对话与大模型', logo: '/images/ai/grok.svg', accessChannel: 'Web / X App / iOS(外区)', regionNote: '需海外常规节点与 X 账号', guideUrl: '/ai/ip-exit-diagnostics/' },
  { id: 'qwen', name: 'Qwen (通义千问)', category: 'AI 对话与大模型', logo: '/images/ai/qwen.svg', accessChannel: 'Web / 客户端 / GitHub 开源权重', regionNote: '开源模型下载可走代理加速 HuggingFace', guideUrl: '/ai/download-guide/' },
  { id: 'kimi', name: 'Kimi', category: 'AI 对话与大模型', logo: '/images/ai/kimi.svg', accessChannel: 'Web / iOS / Android', regionNote: '国内直连，需在规则模式直连名单内', guideUrl: '/ai/connection-failed/' },
  { id: 'perplexity', name: 'Perplexity', category: 'AI 对话与大模型', logo: '/images/ai/perplexity.svg', accessChannel: 'Web / iOS(外区) / Android / macOS', regionNote: '需海外节点，注意防 Cloudflare 频繁验证', guideUrl: '/ai/ip-exit-diagnostics/' },
  { id: 'poe', name: 'Poe', category: 'AI 对话与大模型', logo: '/images/ai/poe.svg', accessChannel: '/ai/download-guide/', regionNote: '需海外节点，外区 App Store 下载', guideUrl: '/ai/download-guide/' },
  { id: 'manus', name: 'Manus', category: 'AI 对话与大模型', logo: '/images/ai/manus.svg', accessChannel: 'Web 端任务工作台', regionNote: '需稳定低丢包海外线路维持长连接', guideUrl: '/ai/connection-failed/' },
  { id: 'genspark', name: 'Genspark', category: 'AI 对话与大模型', logo: '/images/ai/genspark.svg', accessChannel: 'Web 端 AI 搜索与工作台', regionNote: '需海外节点访问，避免高频切换 IP', guideUrl: '/ai/ip-exit-diagnostics/' },

  // AI 编程与开发 (11)
  { id: 'claude-code', name: 'Claude Code', category: 'AI 编程与开发', logo: '/images/ai/claude-code.svg', accessChannel: 'npm CLI 安装 (@anthropic-ai/claude-code)', regionNote: '终端需配置 TUN 或 HTTP_PROXY', guideUrl: '/ai/download-guide/' },
  { id: 'openai-codex', name: 'OpenAI Codex CLI', category: 'AI 编程与开发', logo: '/images/ai/openai-codex.svg', accessChannel: 'npm CLI 安装 (@openai/codex)', regionNote: '终端需走代理且节点支持 OpenAI', guideUrl: '/ai/download-guide/' },
  { id: 'gemini-cli', name: 'Gemini CLI', category: 'AI 编程与开发', logo: '/images/ai/gemini-cli.svg', accessChannel: 'npm CLI 安装 (@google/gemini-cli)', regionNote: '需美/日/新节点与终端代理', guideUrl: '/ai/download-guide/' },
  { id: 'cursor', name: 'Cursor', category: 'AI 编程与开发', logo: '/images/ai/cursor.svg', accessChannel: 'Windows / macOS / Linux 桌面安装包', regionNote: '安装与插件更新建议开启 TUN 模式', guideUrl: '/ai/download-guide/' },
  { id: 'windsurf', name: 'Windsurf', category: 'AI 编程与开发', logo: '/images/ai/windsurf.svg', accessChannel: 'Windows / macOS / Linux 桌面安装包', regionNote: '代码补全与模型请求需稳定低延迟代理', guideUrl: '/ai/connection-failed/' },
  { id: 'github-copilot', name: 'GitHub Copilot', category: 'AI 编程与开发', logo: '/images/ai/github-copilot.svg', accessChannel: 'VS Code / JetBrains 插件市场', regionNote: '需保证 GitHub API 与 Copilot 域名走代理', guideUrl: '/ai/connection-failed/' },
  { id: 'antigravity', name: 'Antigravity', category: 'AI 编程与开发', logo: '/images/ai/antigravity.svg', accessChannel: '桌面 IDE 客户端', regionNote: '建议使用 TUN 模式确保后台进程连通', guideUrl: '/ai/download-guide/' },
  { id: 'cline', name: 'Cline', category: 'AI 编程与开发', logo: '/images/ai/cline.svg', accessChannel: 'VS Code 扩展安装', regionNote: '插件市场下载与 API 请求均依赖代理', guideUrl: '/ai/download-guide/' },
  { id: 'roo-code', name: 'Roo Code', category: 'AI 编程与开发', logo: '/images/ai/roo-code.svg', accessChannel: 'VS Code 扩展安装', regionNote: '支持自定义 API 端点与终端代理', guideUrl: '/ai/connection-failed/' },
  { id: 'opencode', name: 'OpenCode', category: 'AI 编程与开发', logo: '/images/ai/opencode.svg', accessChannel: '终端 CLI / GitHub Release', regionNote: 'GitHub 下载与模型调用需终端代理', guideUrl: '/ai/download-guide/' },
  { id: 'aider', name: 'Aider', category: 'AI 编程与开发', logo: '/images/ai/aider.svg', accessChannel: 'pip / uv Python 包安装', regionNote: '需配置 pip 代理或开启 TUN 模式', guideUrl: '/ai/download-guide/' },

  // AI 图像与视频 (9)
  { id: 'midjourney', name: 'Midjourney', category: 'AI 图像与视频', logo: '/images/ai/midjourney.svg', accessChannel: 'Web / Discord 客户端', regionNote: '需稳定海外节点加载高清大图与 Discord', guideUrl: '/ai/connection-failed/' },
  { id: 'dalle', name: 'DALL·E', category: 'AI 图像与视频', logo: '/images/ai/dalle.svg', accessChannel: '集成于 ChatGPT / OpenAI API', regionNote: '同 ChatGPT 地区与出口要求', guideUrl: '/ai/chatgpt-network/' },
  { id: 'sora', name: 'Sora', category: 'AI 图像与视频', logo: '/images/ai/sora.svg', accessChannel: 'Web / iOS(美区)', regionNote: '高清视频流下载对带宽与专线稳定性要求高', guideUrl: '/ai/chatgpt-network/' },
  { id: 'ideogram', name: 'Ideogram', category: 'AI 图像与视频', logo: '/images/ai/ideogram.svg', accessChannel: 'Web 端生成平台', regionNote: '需海外节点，注意浏览器登录态保持', guideUrl: '/ai/ip-exit-diagnostics/' },
  { id: 'krea', name: 'Krea AI', category: 'AI 图像与视频', logo: '/images/ai/krea.svg', accessChannel: 'Web 实时画布', regionNote: '实时渲染依赖 WebSocket 低延迟线路', guideUrl: '/ai/connection-failed/' },
  { id: 'runway', name: 'Runway', category: 'AI 图像与视频', logo: '/images/ai/runway.svg', accessChannel: 'Web / iOS(外区)', regionNote: '视频素材上传下载建议选用 IPLC/IEPL 专线', guideUrl: '/ai/download-guide/' },
  { id: 'kling', name: '可灵 (Kling AI)', category: 'AI 图像与视频', logo: '/images/ai/kling.svg', accessChannel: 'Web / App', regionNote: '国内版直连，国际版需海外节点', guideUrl: '/ai/connection-failed/' },
  { id: 'pika', name: 'Pika', category: 'AI 图像与视频', logo: '/images/ai/pika.svg', accessChannel: 'Web 端视频生成', regionNote: '需海外节点访问与素材下载', guideUrl: '/ai/ip-exit-diagnostics/' },
  { id: 'novelai', name: 'NovelAI', category: 'AI 图像与视频', logo: '/images/ai/novelai.svg', accessChannel: 'Web 端', regionNote: '需海外节点与稳定图片 CDN 加载', guideUrl: '/ai/connection-failed/' },

  // AI 音频与效率 (5)
  { id: 'suno', name: 'Suno', category: 'AI 音频与效率', logo: '/images/ai/suno.svg', accessChannel: 'Web / iOS(外区)', regionNote: '需海外节点，音频导出建议稳定线路', guideUrl: '/ai/download-guide/' },
  { id: 'elevenlabs', name: 'ElevenLabs', category: 'AI 音频与效率', logo: '/images/ai/elevenlabs.svg', accessChannel: 'Web / iOS / Android', regionNote: '对共享机房 IP 较敏感，避免频繁切节点', guideUrl: '/ai/ip-exit-diagnostics/' },
  { id: 'notion-ai', name: 'Notion AI', category: 'AI 音频与效率', logo: '/images/ai/notion-ai.svg', accessChannel: 'Web / Windows / macOS / 移动端', regionNote: '桌面端同步与 AI 补全建议开启代理规则', guideUrl: '/ai/download-guide/' },
  { id: 'photoroom', name: 'Photoroom', category: 'AI 音频与效率', logo: '/images/ai/photoroom.svg', accessChannel: 'Web / iOS(外区) / Android', regionNote: '移动端需外区商店下载安装包', guideUrl: '/ai/download-guide/' },
  { id: 'magnific-ai', name: 'Magnific AI', category: 'AI 音频与效率', logo: '/images/ai/magnific-ai.svg', accessChannel: 'Web 端高清放大', regionNote: '大图上传下载依赖高带宽海外出口', guideUrl: '/ai/connection-failed/' }
]
