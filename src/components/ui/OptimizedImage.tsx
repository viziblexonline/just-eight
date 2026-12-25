import { useState, type ImgHTMLAttributes } from 'react'
import {
  imageForRole,
  imageSizes,
  imageSrcSet,
  type ImageRole,
} from '../../lib/images'

type OptimizedImageProps = Omit<
  ImgHTMLAttributes<HTMLImageElement>,
  'src' | 'srcSet' | 'sizes'
> & {
  src: string
  role?: ImageRole
  priority?: boolean
}

export function OptimizedImage({
  src,
  alt = '',
  role = 'card',
  priority = false,
  className = '',
  onLoad,
  ...rest
}: OptimizedImageProps) {
  const [loaded, setLoaded] = useState(false)

  return (
    <img
      {...rest}
      src={imageForRole(src, role)}
      srcSet={imageSrcSet(src, role)}
      sizes={imageSizes(role)}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'low'}
      referrerPolicy="no-referrer"
      onLoad={(event) => {
        setLoaded(true)
        onLoad?.(event)
      }}
      className={['img-fade', loaded ? 'is-loaded' : '', className]
        .filter(Boolean)
        .join(' ')}
    />
  )
}
