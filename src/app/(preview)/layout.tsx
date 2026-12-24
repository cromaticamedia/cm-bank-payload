import type { Metadata } from 'next'
import { cn } from '@/utils/styles'
import { PreviewBody, PreviewPrimary, PreviewSecondary } from '@/collections/Blocks/fonts'

export const metadata: Metadata = {
  title: 'Block preview',
  robots: { index: false, follow: false },
}

const fontVariables = {
  '--project-font-primary': 'var(--preview-font-primary)',
  '--project-font-secondary': 'var(--preview-font-secondary)',
  '--project-font-body': 'var(--preview-font-body)',
} as React.CSSProperties

export default function PreviewLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={cn(PreviewPrimary.variable, PreviewSecondary.variable, PreviewBody.variable)}
      style={fontVariables}
      suppressHydrationWarning
    >
      <body>{children}</body>
    </html>
  )
}
