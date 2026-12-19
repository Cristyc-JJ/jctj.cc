export type ClientPlatform = 'Windows' | 'macOS' | 'Android' | 'iOS' | 'Linux'

export interface ClientTool {
  id: string
  name: string
  badge: string
  logo: string
  platforms: ClientPlatform[]
  kernel: string
  summary: string
  downloadTip: string
  officialUrl: string
}

export const CLIENT_TOOLS: ClientTool[] = [
  {
    id: 'clash-verge-rev',
    name: 'Clash Verge Rev',
    badge: '桌面端首选',
    logo: '/images/clients/verge.png',
    platforms: ['Windows', 'macOS', 'Linux'],
    kernel: 'Mihomo (Clash Meta)',
    summary: '目前 Windows 与 macOS 上最活跃的开源 Clash 桌面客户端，内置 Mihomo 内核，支持 TUN 模式、规则覆写与自动更新订阅。',
    downloadTip: 'Windows 选 x64-setup.exe；Apple Silicon Mac 选 aarch64.dmg，Intel Mac 选 x64.dmg。',
    officialUrl: 'https://github.com/clash-verge-rev/clash-verge-rev/releases'
  },
  {
    id: 'shadowrocket',
    name: 'Shadowrocket（小火箭）',
    badge: 'iOS 必备',
    logo: '/images/clients/shadowrocket.jpg',
    platforms: ['iOS'],
    kernel: '独立全协议引擎',
    summary: 'iPhone 与 iPad 上普及度最高、协议兼容性最强的代理客户端，支持 Clash 与通用订阅导入，省电且规则分流稳定。',
    downloadTip: '国区 App Store 已下架，需登录美区、港区或台区 Apple ID 购买下载（$2.99）。',
    officialUrl: 'https://apps.apple.com/us/app/shadowrocket/id932747118'
  },
  {
    id: 'v2rayn',
    name: 'v2rayN',
    badge: 'Windows 经典',
    logo: '/images/clients/v2rayn.png',
    platforms: ['Windows', 'macOS', 'Linux'],
    kernel: 'Xray / Mihomo / sing-box',
    summary: '老牌开源多内核桌面客户端，界面直观轻量，同时兼容 Base64 通用订阅与 Clash/sing-box 配置。',
    downloadTip: 'Windows 新手建议下载包含内核的 v2rayN-windows-64-desktop.zip 解压即用。',
    officialUrl: 'https://github.com/2dust/v2rayN/releases'
  },
  {
    id: 'v2rayng',
    name: 'v2rayNG',
    badge: 'Android 轻量',
    logo: '/images/clients/v2rayng.png',
    platforms: ['Android'],
    kernel: 'Xray-core',
    summary: '安卓端最经典稳定的开源客户端之一，安装包小巧，适合配合通用订阅使用并支持分应用代理。',
    downloadTip: '主流安卓手机在 GitHub Release 下载 arm64-v8a.apk；不确定架构可选 universal.apk。',
    officialUrl: 'https://github.com/2dust/v2rayNG/releases'
  },
  {
    id: 'clash-meta-android',
    name: 'Clash Meta for Android',
    badge: 'Android Clash 首选',
    logo: '/images/clients/meta.png',
    platforms: ['Android'],
    kernel: 'Mihomo (Clash Meta)',
    summary: '专为安卓打造的 Mihomo 内核客户端，完整支持 Clash YAML 规则集、Reality 与 Hysteria2 现代协议。',
    downloadTip: 'GitHub Release 下载 meta-arm64-v8a-release.apk。',
    officialUrl: 'https://github.com/MetaCubeX/ClashMetaForAndroid/releases'
  },
  {
    id: 'flclash',
    name: 'FlClash',
    badge: '多端统一界面',
    logo: '/images/clients/flclash.webp',
    platforms: ['Windows', 'macOS', 'Android', 'Linux'],
    kernel: 'Mihomo (Clash Meta)',
    summary: '基于 Flutter 构建的跨平台 Mihomo 客户端，桌面端与移动端 UI 风格高度一致，上手门槛低。',
    downloadTip: '按对应系统下载 setup.exe / .dmg / arm64-v8a.apk。',
    officialUrl: 'https://github.com/chen08209/FlClash/releases'
  },
  {
    id: 'karing',
    name: 'Karing',
    badge: '全平台 sing-box',
    logo: '/images/clients/karing.jpg',
    platforms: ['Windows', 'macOS', 'Android', 'iOS'],
    kernel: 'sing-box',
    summary: '基于 sing-box 内核的全平台客户端，支持 Clash 与通用订阅导入，适合需要统一跨设备体验的用户。',
    downloadTip: 'iOS 需外区 App Store 下载；桌面与安卓可在 GitHub Release 获取安装包。',
    officialUrl: 'https://github.com/KaringX/karing/releases'
  },
  {
    id: 'hiddify',
    name: 'Hiddify',
    badge: '开源全平台',
    logo: '/images/clients/hiddify.jpg',
    platforms: ['Windows', 'macOS', 'Android', 'iOS', 'Linux'],
    kernel: 'sing-box',
    summary: '全平台开源客户端，界面简洁且对 VLESS Reality、Hysteria2 等新协议支持完善。',
    downloadTip: 'Windows 选 Hiddify-Windows-Setup-x64.exe；安卓选 arm64.apk。',
    officialUrl: 'https://github.com/hiddify/hiddify-app/releases'
  },
  {
    id: 'sing-box-sfa',
    name: 'sing-box (SFA / SFI)',
    badge: '原生态低内存',
    logo: '/images/clients/sfa.png',
    platforms: ['Android', 'iOS', 'macOS'],
    kernel: 'sing-box',
    summary: 'sing-box 官方原生态客户端，内存占用极低，适合高阶用户搭配二进制 SRS 规则集使用。',
    downloadTip: 'Android 端对应 SFA (sing-box for Android)，iOS/macOS 需外区商店下载。',
    officialUrl: 'https://github.com/SagerNet/sing-box/releases'
  },
  {
    id: 'clashmi',
    name: 'ClashMi',
    badge: '极简多端',
    logo: '/images/clients/clashmi.jpg',
    platforms: ['Windows', 'macOS', 'Android', 'iOS'],
    kernel: 'Mihomo (Clash Meta)',
    summary: '轻量级 Mihomo 跨平台客户端，界面直观，适合希望快速导入订阅即开即用的新手用户。',
    downloadTip: '桌面与安卓在 GitHub Release 下载对应平台包；iOS 需外区 App Store。',
    officialUrl: 'https://github.com/KaringX/clashmi/releases'
  }
]
