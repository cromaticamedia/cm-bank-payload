import type { Metadata } from 'next'
import { cn } from '@/utils/styles'
import previewStyles from '@/preview/styles'
import { PreviewBody, PreviewPrimary, PreviewSecondary } from '@/collections/Blocks/fonts'

export const metadata: Metadata = {
  title: 'Block preview',
  robots: { index: false, follow: false },
}

const SHADES = [100, 200, 300, 400, 500, 600, 700, 800, 900, 1000]

const neutralPalette = Object.fromEntries(
  ['primary', 'secondary', 'tertiary'].flatMap((color) =>
    SHADES.map((shade) => [`--project-${color}-${shade}`, `var(--project-neutral-${shade})`]),
  ),
)

const previewVariables = {
  ...neutralPalette,
  '--project-font-primary': 'var(--preview-font-primary)',
  '--project-font-secondary': 'var(--preview-font-secondary)',
  '--project-font-body': 'var(--preview-font-body)',
} as React.CSSProperties

export default function PreviewLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={cn(PreviewPrimary.variable, PreviewSecondary.variable, PreviewBody.variable)}
      style={previewVariables}
      suppressHydrationWarning
    >
      <head>
        <style type="text/tailwindcss" dangerouslySetInnerHTML={{ __html: previewStyles }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
