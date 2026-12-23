import fs from 'node:fs'
import path from 'node:path'

const HOST = 'jctj.cc'
const KEY = '1f12d15619d748dfb2fe8ff7bd3fe184'
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`
const URL_LIST_FILE = path.resolve('reports/indexnow-urls.txt')

const isSubmit = process.argv.includes('--submit')

if (!fs.existsSync(URL_LIST_FILE)) {
  console.error('Missing reports/indexnow-urls.txt. Run npm run build first.')
  process.exit(1)
}

const urlList = fs
  .readFileSync(URL_LIST_FILE, 'utf8')
  .split(/\r?\n/)
  .map((u) => u.trim())
  .filter(Boolean)

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList
}

if (!isSubmit) {
  console.log('[IndexNow DRY-RUN] Payload ready (not pushed; pass --submit after live deployment):')
  console.log(JSON.stringify({ ...payload, urlCount: urlList.length, sampleUrls: urlList.slice(0, 5) }, null, 2))
  process.exit(0)
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload)
})

console.log(`[IndexNow] HTTP ${res.status} ${res.statusText}`)
const body = await res.text()
if (body) console.log(body)
