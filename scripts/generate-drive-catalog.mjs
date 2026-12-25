import fs from 'node:fs'
import path from 'node:path'

const inventory = JSON.parse(
  fs.readFileSync(path.resolve('scripts/drive-inventory.json'), 'utf8'),
)

const FOLDER_META = {
  'Black Fringed Poncho Sweater': {
    audience: 'women',
    category: 'hoodies',
    prefix: 'Poncho',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  'Inner Leggings': {
    audience: 'women',
    category: 'leggings',
    prefix: 'Inner Legging',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  'Kids Caps': {
    audience: 'kids',
    category: 'caps',
    prefix: 'Kids Cap',
    sizes: ['One Size'],
  },
  'Kids Gloves': {
    audience: 'kids',
    category: 'gloves',
    prefix: 'Kids Gloves',
    sizes: ['One Size'],
  },
  'Kids Jackets': {
    audience: 'kids',
    category: 'jackets',
    prefix: 'Kids Jacket',
    sizes: ['S', 'M', 'L'],
  },
  'Kids Shirts': {
    audience: 'kids',
    category: 'shirts',
    prefix: 'Kids Shirt',
    sizes: ['S', 'M', 'L'],
  },
  'Ladies Jeans': {
    audience: 'women',
    category: 'jeans',
    prefix: 'Ladies Jean',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  'Leather Men Gloves': {
    audience: 'men',
    category: 'gloves',
    prefix: 'Leather Men Glove',
    sizes: ['One Size'],
  },
  'Men Belts': {
    audience: 'men',
    category: 'belts',
    prefix: 'Men Belt',
    sizes: ['One Size'],
  },
  'Men Caps': {
    audience: 'men',
    category: 'caps',
    prefix: 'Men Cap',
    sizes: ['One Size'],
  },
  'Men Shirts': {
    audience: 'men',
    category: 'shirts',
    prefix: 'Men Shirt',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
  'Men Socks': {
    audience: 'men',
    category: 'socks',
    prefix: 'Men Socks',
    sizes: ['One Size'],
  },
  'Men Trousers': {
    audience: 'men',
    category: 'trousers',
    prefix: 'Men Trouser',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
  'Night Suits': {
    audience: 'women',
    category: 'night-suits',
    prefix: 'Night Suit',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  'Unisex Adult Gloves': {
    audience: 'men',
    category: 'gloves',
    prefix: 'Unisex Adult Glove',
    sizes: ['One Size'],
  },
}

const COLOR_WORDS = [
  ['black', 'Black', '#0a0a0a'],
  ['white', 'White', '#ffffff'],
  ['blue', 'Blue', '#1d4e89'],
  ['red', 'Red', '#b42318'],
  ['brown', 'Brown', '#7a4b2a'],
  ['grey', 'Grey', '#6b7280'],
  ['gray', 'Grey', '#6b7280'],
  ['purple', 'Purple', '#6d28d9'],
  ['burgundy', 'Burgundy', '#7f1d1d'],
  ['pink', 'Pink', '#db2777'],
  ['green', 'Green', '#166534'],
  ['navy', 'Navy', '#0b1f3a'],
  ['beige', 'Beige', '#d6c6a8'],
]

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

function titleCase(value) {
  return value
    .replace(/\.[^.]+$/, '')
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase())
}

function imageUrl(id) {
  return `https://lh3.googleusercontent.com/d/${id}=w1400`
}

function colorFromName(name) {
  const lower = name.toLowerCase()
  for (const [needle, label, hex] of COLOR_WORDS) {
    if (lower.includes(needle)) return { name: label, hex }
  }
  return { name: 'Black', hex: '#0a0a0a' }
}

function numericStem(name) {
  const m = name.match(/^(\d+)\.[^.]+$/)
  return m ? Number(m[1]) : null
}

function groupKey(folder, name, filePath) {
  const stem = name.replace(/\.[^.]+$/, '')
  const num = numericStem(name)
  if (num !== null) {
    const parent = (filePath || folder).split('/').slice(0, -1).join('/')
    return `${parent}::n-${num}`
  }

  if (folder === 'Black Fringed Poncho Sweater') {
    if (/back/i.test(stem)) return 'poncho-back'
    return stem
      .toLowerCase()
      .replace(/\s*pose\s*\d+/g, '')
      .replace(/\s*\(.*?\)\s*/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
  }

  if (folder === 'Kids Jackets') {
    if (/blue/i.test(stem)) return 'blue-jacket'
    return 'grey-jacket'
  }

  if (folder === 'Kids Caps') {
    return stem
      .toLowerCase()
      .replace(/\s*on kid/g, '')
      .replace(/\s*\d+$/g, '')
      .trim()
  }

  if (folder === 'Kids Gloves') {
    const color = colorFromName(stem).name.toLowerCase()
    return color
  }

  return stem.toLowerCase()
}

function productName(folder, key, files, meta) {
  if (key.includes('::n-')) {
    const n = String(key.split('::n-')[1]).padStart(2, '0')
    const parent = key.split('::n-')[0]
    const leaf = parent.split('/').pop() || folder
    if (leaf && leaf !== folder) return `${leaf.replace(/s$/, '')} ${n}`
    return `${meta.prefix} ${n}`
  }
  if (folder === 'Black Fringed Poncho Sweater') {
    if (key === 'poncho-back') return 'Black Fringed Poncho Sweater Back'
    return `Poncho ${titleCase(files[0].name)}`.replace(/ Pose 2$/i, '')
  }
  if (folder === 'Kids Jackets') {
    return key === 'blue-jacket' ? 'Kids Blue Jacket' : 'Kids Grey Jacket'
  }
  if (folder === 'Kids Caps' || folder === 'Kids Gloves') {
    return `${meta.prefix} ${titleCase(key)}`
  }
  return `${meta.prefix} ${titleCase(files[0].name)}`
}

const products = []
let index = 0

for (const folder of inventory.folders) {
  const meta = FOLDER_META[folder]
  const files = inventory.files.filter(
    (f) => f.folder === folder && f.kind === 'image',
  )
  const videos = inventory.files.filter(
    (f) => f.folder === folder && f.kind === 'video',
  )
  const groups = new Map()
  for (const file of files) {
    const key = groupKey(folder, file.name, file.path)
    if (!groups.has(key)) groups.set(key, [])
    groups.get(key).push(file)
  }

  const sortedKeys = [...groups.keys()].sort((a, b) => {
    const an = a.includes('::n-') ? Number(a.split('::n-')[1]) : null
    const bn = b.includes('::n-') ? Number(b.split('::n-')[1]) : null
    if (an !== null && bn !== null) {
      const folderCmp = a.split('::n-')[0].localeCompare(b.split('::n-')[0])
      return folderCmp || an - bn
    }
    return a.localeCompare(b)
  })

  for (const key of sortedKeys) {
    const groupFiles = groups.get(key)
    const name = productName(folder, key, groupFiles, meta)
    const slugBase = slugify(name)
    const slug = `${slugBase}-${String(index + 1).padStart(3, '0')}`
    const color = colorFromName(groupFiles.map((f) => f.name).join(' '))
    const images = groupFiles.map((f) => imageUrl(f.id))
    products.push({
      id: `drive-${String(index + 1).padStart(3, '0')}`,
      slug,
      name,
      description: `${name} from the Just Eight collection. Everyday piece with a clean finish, priced at £8.`,
      details: [
        `${folder} edit`,
        'Just Eight £8 wardrobe',
        'See photos for colour and finish',
      ],
      care: ['Follow the care label', 'Wash with similar colours'],
      price: 8,
      category: meta.category,
      audience: meta.audience,
      images,
      gallery: images.map((url) => ({ url, colorName: null })),
      videos: videos.map((v) => imageUrl(v.id)),
      sizes: meta.sizes,
      colors: [color],
      stock: 24,
      featured: index < 12,
      newArrival: true,
      bestSeller: index % 7 === 0,
      popularity: 90 - (index % 40),
      createdAt: '2026-12-25',
      isDemo: false,
    })
    index += 1
  }
}

const categoryImages = {}
for (const product of products) {
  if (!categoryImages[product.category]) {
    categoryImages[product.category] = product.images[0]
  }
}

const out = `/* Auto-generated from Google Drive product images. Do not edit by hand. */
import type { Product } from '../types'

export const driveProducts: Product[] = ${JSON.stringify(products, null, 2)}

export const driveImageCount = ${inventory.images}
export const driveVideoCount = ${inventory.videos}
export const driveProductCount = ${products.length}
export const driveCategoryImages: Record<string, string> = ${JSON.stringify(categoryImages, null, 2)}
`

fs.writeFileSync(path.resolve('src/data/driveProducts.ts'), out)
console.log(
  JSON.stringify(
    {
      images: inventory.images,
      videos: inventory.videos,
      products: products.length,
      sample: products.slice(0, 8).map((p) => ({
        name: p.name,
        images: p.images.length,
        price: p.price,
        audience: p.audience,
        category: p.category,
      })),
    },
    null,
    2,
  ),
)
