'use client'

import Lightbox from 'yet-another-react-lightbox'
import Thumbnails from 'yet-another-react-lightbox/plugins/thumbnails'
import Zoom from 'yet-another-react-lightbox/plugins/zoom'
import Fullscreen from 'yet-another-react-lightbox/plugins/fullscreen'
import 'yet-another-react-lightbox/styles.css'
import 'yet-another-react-lightbox/plugins/thumbnails.css'

// ─── Types ────────────────────────────────────────────────────────────────────

type ImageViewerSlide = {
  src: string
  alt?: string
  width?: number
  height?: number
  thumbnail?: string
}

type ImageViewerProps = {
  slides: ImageViewerSlide[]
  open: boolean
  index?: number
  onClose: () => void
  className?: string
}

// ─── Component ────────────────────────────────────────────────────────────────

const ImageViewer = ({ slides, open, index = 0, onClose, className }: ImageViewerProps) => {
  return (
    <Lightbox
      open={open}
      close={onClose}
      index={index}
      slides={slides}
      plugins={[Thumbnails, Zoom, Fullscreen]}
      thumbnails={{
        position: 'bottom',
        width: 80,
        height: 56,
        gap: 8,
        border: 2,
        borderRadius: 0,
        padding: 2,
      }}
      zoom={{
        maxZoomPixelRatio: 3,
        scrollToZoom: true,
      }}
      carousel={{
        finite: slides.length <= 1,
      }}
      animation={{
        fade: 250,
        swipe: 300,
      }}
      styles={{
        container: { backgroundColor: 'rgba(0, 0, 0, 0.92)' },
        thumbnail: { borderRadius: 5 },
      }}
      className={className}
    />
  )
}

export { type ImageViewerSlide, type ImageViewerProps, ImageViewer }
