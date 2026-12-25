const DRIVE_HOST = 'lh3.googleusercontent.com'
const UNSPLASH_HOST = 'images.unsplash.com'

export type ImageRole = 'thumb' | 'card' | 'hero' | 'detail' | 'zoom'

const ROLE_WIDTH: Record<ImageRole, number> = {
  thumb: 160,
  card: 480,
  hero: 1400,
  detail: 1200,
  zoom: 1600,
}

const ROLE_WIDTHS: Record<ImageRole, number[]> = {
  thumb: [120, 160, 240],
  card: [320, 480, 640],
  hero: [800, 1200, 1600],
  detail: [800, 1200, 1600],
  zoom: [1200, 1600, 2000],
}

function driveBase(url: string) {
  const match = url.match(
    /^(https:\/\/lh3\.googleusercontent\.com\/d\/[^?=&#]+)/i,
  )
  return match?.[1] ?? null
}

export function sizedImage(url: string, width: number): string {
  if (!url) return url

  const drive = driveBase(url)
  if (drive) return `${drive}=w${width}`

  try {
    const parsed = new URL(url)
    if (parsed.hostname === UNSPLASH_HOST) {
      parsed.searchParams.set('auto', 'format')
      parsed.searchParams.set('fit', 'crop')
      parsed.searchParams.set('w', String(width))
      parsed.searchParams.set('q', width <= 480 ? '68' : '74')
      return parsed.toString()
    }
  } catch {
    return url
  }

  return url
}

export function imageForRole(url: string, role: ImageRole): string {
  return sizedImage(url, ROLE_WIDTH[role])
}

export function imageSrcSet(url: string, role: ImageRole): string | undefined {
  if (!url) return undefined
  const drive = driveBase(url)
  const isRemote =
    Boolean(drive) ||
    url.includes(UNSPLASH_HOST) ||
    url.includes(DRIVE_HOST)
  if (!isRemote) return undefined
  return ROLE_WIDTHS[role]
    .map((width) => `${sizedImage(url, width)} ${width}w`)
    .join(', ')
}

export function imageSizes(role: ImageRole): string {
  switch (role) {
    case 'thumb':
      return '72px'
    case 'card':
      return '(min-width: 1024px) 22vw, (min-width: 768px) 30vw, 46vw'
    case 'hero':
      return '100vw'
    case 'detail':
    case 'zoom':
      return '(min-width: 1024px) 46vw, 100vw'
  }
}

export function preloadImage(url: string, role: ImageRole = 'detail') {
  if (typeof window === 'undefined' || !url) return
  const img = new Image()
  img.decoding = 'async'
  img.referrerPolicy = 'no-referrer'
  img.src = imageForRole(url, role)
}
