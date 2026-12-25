import fs from 'node:fs'
import path from 'node:path'

const ROOT = '1XysME6HAHS3M2Fv9edHexqr64RF8bq62'

async function embed(id) {
  const res = await fetch(`https://drive.google.com/embeddedfolderview?id=${id}`, {
    headers: { 'User-Agent': 'Mozilla/5.0' },
  })
  if (!res.ok) throw new Error(`${res.status} for ${id}`)
  return res.text()
}

function decode(text) {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
}

function parseEntries(html) {
  const entries = []
  const re =
    /<div class="flip-entry" id="entry-([^"]+)"[\s\S]*?<a href="([^"]+)"[\s\S]*?<div class="flip-entry-title">([^<]*)<\/div>/g
  let m
  while ((m = re.exec(html))) {
    const href = m[2].replace(/&amp;/g, '&')
    entries.push({
      id: m[1],
      href,
      name: decode(m[3].trim()),
      isFolder: href.includes('/folders/'),
    })
  }
  return entries
}

function kindFromName(name, href) {
  const lower = name.toLowerCase()
  if (/\.(png|jpe?g|webp|gif|bmp|avif)$/.test(lower)) return 'image'
  if (/\.(mp4|mov|webm|m4v|avi|mkv)$/.test(lower)) return 'video'
  if (href.includes('/file/d/')) return 'other'
  return 'other'
}

async function walk(folderId, folderName, prefix) {
  const html = await embed(folderId)
  const entries = parseEntries(html)
  const out = []
  for (const entry of entries) {
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name
    if (entry.isFolder) {
      out.push(...(await walk(entry.id, folderName, rel)))
    } else {
      out.push({
        id: entry.id,
        name: entry.name,
        folder: folderName,
        path: rel,
        kind: kindFromName(entry.name, entry.href),
      })
    }
  }
  return out
}

const rootHtml = await embed(ROOT)
const folders = parseEntries(rootHtml).filter((e) => e.isFolder)
const files = []
for (const folder of folders) {
  const listed = await walk(folder.id, folder.name, folder.name)
  files.push(...listed)
  console.error(`listed ${folder.name}: ${listed.length}`)
}

const images = files.filter((f) => f.kind === 'image')
const videos = files.filter((f) => f.kind === 'video')
const other = files.filter((f) => f.kind === 'other')

const summary = {
  folderCount: folders.length,
  folders: folders.map((f) => f.name),
  totalFiles: files.length,
  images: images.length,
  videos: videos.length,
  other: other.length,
  byFolder: Object.fromEntries(
    folders.map((folder) => [
      folder.name,
      {
        images: files.filter((f) => f.folder === folder.name && f.kind === 'image')
          .length,
        videos: files.filter((f) => f.folder === folder.name && f.kind === 'video')
          .length,
        names: files.filter((f) => f.folder === folder.name).map((f) => f.name),
      },
    ]),
  ),
  files,
}

const outPath = path.resolve('scripts/drive-inventory.json')
fs.writeFileSync(outPath, JSON.stringify(summary, null, 2))
console.log(
  JSON.stringify(
    {
      folderCount: summary.folderCount,
      folders: summary.folders,
      totalFiles: summary.totalFiles,
      images: summary.images,
      videos: summary.videos,
      other: summary.other,
      byFolder: Object.fromEntries(
        Object.entries(summary.byFolder).map(([k, v]) => [
          k,
          { images: v.images, videos: v.videos, sample: v.names.slice(0, 8) },
        ]),
      ),
      outPath,
    },
    null,
    2,
  ),
)
