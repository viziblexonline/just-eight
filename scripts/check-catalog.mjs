import fs from 'node:fs'

const env = Object.fromEntries(
  fs
    .readFileSync('.env', 'utf8')
    .split(/\r?\n/)
    .filter((line) => line && !line.startsWith('#'))
    .map((line) => {
      const i = line.indexOf('=')
      return [line.slice(0, i), line.slice(i + 1)]
    }),
)

const url = env.VITE_SUPABASE_URL
const key = env.VITE_SUPABASE_ANON_KEY
const headers = {
  apikey: key,
  Authorization: `Bearer ${key}`,
}

async function get(path) {
  const res = await fetch(`${url}/rest/v1/${path}`, { headers })
  const text = await res.text()
  return { status: res.status, text: text.slice(0, 1500) }
}

const products = await get('products?select=id,slug,name,price,category_id&limit=5')
const countRes = await fetch(`${url}/rest/v1/products?select=id`, {
  headers: { ...headers, Prefer: 'count=exact', Range: '0-0' },
})
const categories = await get('categories?select=id,name')
console.log(
  JSON.stringify(
    {
      productStatus: products.status,
      productSample: products.text,
      productCountHeader: countRes.headers.get('content-range'),
      categoriesStatus: categories.status,
      categories: categories.text,
    },
    null,
    2,
  ),
)
