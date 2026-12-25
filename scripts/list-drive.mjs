const ROOT = '1XysME6HAHS3M2Fv9edHexqr64RF8bq62'

async function fetchText(url) {
  const res = await fetch(url, {
    headers: { 'User-Agent': 'Mozilla/5.0' },
    redirect: 'follow',
  })
  if (!res.ok) throw new Error(`${res.status} ${url}`)
  return res.text()
}

function extractKey(html) {
  const m =
    html.match(/"AIza[0-9A-Za-z_-]{20,}"/) ||
    html.match(/AIza[0-9A-Za-z_-]{20,}/)
  return m ? m[0].replaceAll('"', '') : null
}

async function listFolder(folderId, apiKey) {
  const items = []
  let pageToken = ''
  do {
    const q = encodeURIComponent(`'${folderId}' in parents and trashed = false`)
    const fields = encodeURIComponent(
      'nextPageToken, files(id, name, mimeType, size)',
    )
    let url = `https://www.googleapis.com/drive/v3/files?q=${q}&fields=${fields}&pageSize=1000&supportsAllDrives=true&includeItemsFromAllDrives=true&key=${apiKey}`
    if (pageToken) url += `&pageToken=${encodeURIComponent(pageToken)}`
    const res = await fetch(url)
    const json = await res.json()
    if (!res.ok) {
      throw new Error(JSON.stringify(json))
    }
    items.push(...(json.files ?? []))
    pageToken = json.nextPageToken ?? ''
  } while (pageToken)
  return items
}

async function walk(folderId, apiKey, prefix = '') {
  const entries = await listFolder(folderId, apiKey)
  const out = []
  for (const item of entries) {
    const path = prefix ? `${prefix}/${item.name}` : item.name
    if (item.mimeType === 'application/vnd.google-apps.folder') {
      out.push(...(await walk(item.id, apiKey, path)))
    } else {
      out.push({
        id: item.id,
        name: item.name,
        mimeType: item.mimeType,
        size: Number(item.size || 0),
        path,
      })
    }
  }
  return out
}

const html = await fetchText(
  `https://drive.google.com/drive/folders/${ROOT}?usp=sharing`,
)
const apiKey = extractKey(html)
if (!apiKey) {
  console.error('No API key found in Drive HTML')
  process.exit(1)
}

try {
  const files = await walk(ROOT, apiKey)
  const images = files.filter((f) => f.mimeType.startsWith('image/'))
  const videos = files.filter((f) => f.mimeType.startsWith('video/'))
  const other = files.filter(
    (f) => !f.mimeType.startsWith('image/') && !f.mimeType.startsWith('video/'),
  )
  console.log(
    JSON.stringify(
      {
        total: files.length,
        images: images.length,
        videos: videos.length,
        other: other.length,
        files,
      },
      null,
      2,
    ),
  )
} catch (err) {
  console.error('Drive API list failed:', err.message)
  process.exit(2)
}
