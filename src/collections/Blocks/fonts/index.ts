import localFont from 'next/font/local'

export const PreviewPrimary = localFont({
  src: './SpaceGrotesk.ttf',
  weight: '300 700',
  variable: '--preview-font-primary',
})

export const PreviewSecondary = localFont({
  src: './Outfit.ttf',
  weight: '100 900',
  variable: '--preview-font-secondary',
})

export const PreviewBody = localFont({
  src: [
    { path: './Inter.ttf', weight: '100 900', style: 'normal' },
    { path: './Inter-Italic.ttf', weight: '100 900', style: 'italic' },
  ],
  variable: '--preview-font-body',
})
