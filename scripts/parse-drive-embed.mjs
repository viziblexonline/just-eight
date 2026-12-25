import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

const tmp = os.tmpdir()

async function download(id, name) {
  const url = `https://drive.google.com/embeddedfolderview?id=${id}`
  const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } })
  const html = await res.text()
  const file = path.join(tmp, name)
  fs.writeFileSync(file, html)
  return html
}

function parse(html) {
  const folders = [...html.matchAll(/\/folders\/([a-zA-Z0-9_-]+)/g)].map((m) => m[1])
  const files = [...html.matchAll(/\/file\/d\/([a-zA-Z0-9_-]+)/g)].map((m) => m[1])
  const entries = [...html.matchAll(/<a href="([^"]+)"[^>]*>([^<]+)<\/a>/g)].map(
    (m) => ({ href: m[1], text: m[2] }),
  )
  return {
    folders: [...new Set(folders)],
    files: [...new Set(files)],
    entries,
  }
}

const root = await download(
  '1XysME6HAHS3M2Fv9edHexqr64RF8bq62',
  'drive-embed-root.html',
)
const poncho = await download(
  '1NZHgNAtxEuKBWALMkdY830rWHD_V9c8G',
  'drive-embed-poncho.html',
)

console.log('ROOT', JSON.stringify(parse(root), null, 2))
console.log('PONCHO', JSON.stringify(parse(poncho), null, 2))
