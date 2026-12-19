import fs from 'node:fs'
import path from 'node:path'

const DIST_DIR = path.resolve('docs/.vitepress/dist')

function collectHtml(dir, base = '') {
  const out = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    const rel = path.posix.join(base, entry.name)
    if (entry.isDirectory()) out.push(...collectHtml(full, rel))
    else if (entry.name.endsWith('.html') && entry.name !== '404.html') out.push({ full, rel })
  }
  return out
}

const files = collectHtml(DIST_DIR)
const titles = new Map()
const descs = new Map()
const issues = []

for (const { full, rel } of files) {
  const html = fs.readFileSync(full, 'utf8')
  const title = html.match(/<title>([^<]+)<\/title>/i)?.[1]?.trim() || ''
  const desc = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)?.[1]?.trim() || ''
  const canonical = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i)?.[1]?.trim() || ''
  const h1Count = (html.match(/<h1[\s>]/gi) || []).length

  if (!title) issues.push(`[MISSING_TITLE] ${rel}`)
  if (!desc) issues.push(`[MISSING_DESC] ${rel}`)
  if (!canonical) issues.push(`[MISSING_CANONICAL] ${rel}`)
  if (h1Count !== 1) issues.push(`[H1_COUNT=${h1Count}] ${rel}`)

  if (title) {
    if (titles.has(title)) issues.push(`[DUP_TITLE] ${rel} == ${titles.get(title)} (${title})`)
    else titles.set(title, rel)
  }
  if (desc) {
    if (descs.has(desc)) issues.push(`[DUP_DESC] ${rel} == ${descs.get(desc)}`)
    else descs.set(desc, rel)
  }
}

console.log(JSON.stringify({
  totalHtmlPages: files.length,
  uniqueTitles: titles.size,
  uniqueDescriptions: descs.size,
  issues
}, null, 2))

if (issues.length > 0) process.exitCode = 1
