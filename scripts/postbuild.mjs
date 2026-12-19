import fs from 'node:fs'
import path from 'node:path'
import { execSync } from 'node:child_process'

const DIST_DIR = path.resolve('docs/.vitepress/dist')
const SITE_URL = 'https://jctj.cc'

function collectHtmlFiles(dir, base = '') {
  const results = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    const rel = path.posix.join(base, entry.name)
    if (entry.isDirectory()) {
      results.push(...collectHtmlFiles(full, rel))
    } else if (entry.name.endsWith('.html') && entry.name !== '404.html') {
      results.push({ full, rel })
    }
  }
  return results
}

function toCanonicalUrl(rel) {
  if (rel === 'index.html') return `${SITE_URL}/`
  if (rel.endsWith('/index.html')) return `${SITE_URL}/${rel.slice(0, -'index.html'.length)}`
  return `${SITE_URL}/${rel.replace(/\.html$/, '')}`
}

// 1. Build Pagefind static search index
console.log('[postbuild] Generating Pagefind search index...')
const npxBin = process.platform === 'win32' ? 'npx.cmd' : 'npx'
execSync(`${npxBin} pagefind --site "${DIST_DIR}"`, { stdio: 'inherit' })

// 2. Collect URLs & metadata for RSS + IndexNow manifest
const htmlFiles = collectHtmlFiles(DIST_DIR)
const items = []
const urls = []

for (const { full, rel } of htmlFiles) {
  const html = fs.readFileSync(full, 'utf8')
  const titleMatch = html.match(/<title>([^<]+)<\/title>/i)
  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)
  const url = toCanonicalUrl(rel)
  urls.push(url)
  items.push({
    url,
    title: titleMatch ? titleMatch[1] : url,
    description: descMatch ? descMatch[1] : ''
  })
}

// 3. Write RSS 2.0 feed
const nowRfc = new Date().toUTCString()
const rssItems = items
  .slice(0, 30)
  .map(
    (item) => `    <item>
      <title><![CDATA[${item.title}]]></title>
      <link>${item.url}</link>
      <guid>${item.url}</guid>
      <description><![CDATA[${item.description}]]></description>
      <pubDate>${nowRfc}</pubDate>
    </item>`
  )
  .join('\n')

const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>JCTJ.CC｜机场推荐</title>
    <link>${SITE_URL}/</link>
    <description>中文机场推荐、品牌档案、套餐比较与网络知识平台</description>
    <language>zh-CN</language>
    <lastBuildDate>${nowRfc}</lastBuildDate>
${rssItems}
  </channel>
</rss>
`
fs.writeFileSync(path.join(DIST_DIR, 'rss.xml'), rssXml, 'utf8')

// 4. Write IndexNow URL list to reports/indexnow-urls.txt (not auto-submitted)
fs.mkdirSync(path.resolve('reports'), { recursive: true })
fs.writeFileSync(path.resolve('reports/indexnow-urls.txt'), urls.join('\n') + '\n', 'utf8')

console.log(`[postbuild] Done. Indexed ${urls.length} pages, wrote rss.xml & reports/indexnow-urls.txt`)
