'use client'
import type { Media } from '@/payload-types'
import { useState } from 'react'
import ProjectConfig from '@/preview/config'
import { cn } from '@/utils/styles'
import Spinner from '@/preview/components/atoms/Spinner'

interface BackgroundData {
  light?: number | Media | null
  dark?: number | Media | null
}

interface BackgroundProps {
  data: BackgroundData
  className?: string
  priority?: boolean
  showLoader?: boolean
  /**
   * 'cover' fills the whole area with an opaque skeleton — right for a block
   * whose background is the content. 'corner' floats a small chip instead, for
   * a hero where the text has to stay readable while the image arrives.
   */
  loaderVariant?: 'cover' | 'corner'
}

interface BgImgProps {
  media: Media
  priority: boolean
  className?: string
  onLoaded?: () => void
}

const buildSrcSet = (media: Media) => {
  const seen = new Set<number>()
  const entries: string[] = []

  const push = (url?: string | null, width?: number | null) => {
    if (!url || !width || seen.has(width)) return
    seen.add(width)
    entries.push(`${url} ${width}w`)
  }

  const sizes = media.sizes

  push(sizes?.small?.url, sizes?.small?.width)
  push(sizes?.medium?.url, sizes?.medium?.width)
  push(sizes?.large?.url, sizes?.large?.width)
  push(sizes?.xlarge?.url, sizes?.xlarge?.width)
  push(sizes?.xxlarge?.url, sizes?.xxlarge?.width)
  push(media.url, media.width)

  return entries.length > 0 ? entries.join(', ') : undefined
}

const BgSkeleton = () => (
  <div className="absolute inset-0 z-10 flex items-center justify-center bg-neutral-600 dark:bg-neutral-200">
    <Spinner size={48} />
  </div>
)

/**
 * Lives OUTSIDE the `z-0` wrapper on purpose: that z-index opens a stacking
 * context, so anything nested inside it is painted below the hero's own
 * `z-10` gradient no matter what z-index it carries.
 */
const BgCornerLoader = ({ loaded }: { loaded: boolean }) => (
  <span
    aria-hidden="true"
    className={cn(
      'pointer-events-none absolute bottom-16 right-6 z-20 md:bottom-18 md:right-4 lg:bottom-20 lg:right-6',
      'flex items-center justify-center rounded-full p-3',
      'transition-opacity duration-500',
      loaded ? 'opacity-0' : 'opacity-100',
    )}
  >
    <Spinner size={28} />
  </span>
)

const BgImg = ({ media, priority, className, onLoaded }: BgImgProps) => {
  const [loaded, setLoaded] = useState(priority)

  const handleLoad = () => {
    setLoaded(true)
    onLoaded?.()
  }

  return (
    <img
      ref={(el) => {
        if (el?.complete) handleLoad()
      }}
      src={media.sizes?.large?.url ?? media.url ?? ''}
      srcSet={buildSrcSet(media)}
      sizes="100vw"
      alt=""
      aria-hidden="true"
      loading="lazy"
      fetchPriority={priority ? 'high' : 'auto'}
      decoding={priority ? 'sync' : 'async'}
      onLoad={handleLoad}
      style={
        priority ? undefined : { opacity: loaded ? 1 : 0, transition: 'opacity 0.5s ease-out' }
      }
      className={cn('absolute w-full h-full min-h-full object-cover object-center z-0', className)}
    />
  )
}

export default function Background({
  data,
  className,
  priority = false,
  showLoader = false,
  loaderVariant = 'cover',
}: BackgroundProps) {
  const lightMedia = typeof data.light === 'object' && data.light !== null ? data.light : null
  const darkMedia = typeof data.dark === 'object' && data.dark !== null ? data.dark : null

  const [imgLoaded, setImgLoaded] = useState(false)

  // With no media at all nothing will ever call onLoaded, so a loader here
  // would spin forever on a block that simply has no background configured.
  const canLoad = Boolean(lightMedia || darkMedia)
  const wantsLoader = showLoader && canLoad

  return (
    <>
      <div className="absolute inset-0 z-0">
        {wantsLoader && loaderVariant === 'cover' && !imgLoaded && <BgSkeleton />}

        {lightMedia && (
          <div className={cn('absolute inset-0 dark:hidden')}>
            <BgImg
              media={lightMedia}
              priority={priority}
              className={className}
              onLoaded={() => setImgLoaded(true)}
            />
          </div>
        )}

        {darkMedia && ProjectConfig.allowDarkMode && (
          <div className={cn('absolute inset-0 hidden dark:block')}>
            <BgImg
              media={darkMedia}
              priority={priority}
              className={className}
              onLoaded={() => setImgLoaded(true)}
            />
          </div>
        )}
      </div>
      {wantsLoader && loaderVariant === 'corner' && <BgCornerLoader loaded={imgLoaded} />}
    </>
  )
}
