import type { Media } from '@/payload-types'

export type MediaSizeKey = keyof NonNullable<Media['sizes']>

export function resolveMedia(value?: number | Media | null): Media | null {
  return value && typeof value === 'object' ? value : null
}

export function getImageSize(media: Media, size: MediaSizeKey) {
  const target = media.sizes?.[size]

  if (target?.url) {
    return {
      url: target.url,
      width: target.width ?? media.width ?? 0,
      height: target.height ?? media.height ?? 0,
    }
  }

  return {
    url: media.url ?? '',
    width: media.width ?? 0,
    height: media.height ?? 0,
  }
}

const RESPONSIVE_SIZES = ['small', 'medium', 'large', 'xlarge'] as const

export function getImageProps(media: Media, sizes: string = '100vw') {
  const srcSet = RESPONSIVE_SIZES.map((key) => {
    const variant = media.sizes?.[key]
    return variant?.url && variant?.width ? `${variant.url} ${variant.width}w` : null
  })
    .filter(Boolean)
    .join(', ')

  return {
    src: media.url ?? '',
    srcSet: srcSet || undefined,
    sizes,
    alt: media.alt ?? '',
    width: media.width ?? undefined,
    height: media.height ?? undefined,
  }
}
