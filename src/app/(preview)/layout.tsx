import type { Metadata } from 'next'
import { cn } from '@/utils/styles'
import { MiChroma, Microgramma, SpaceGrotesk, StackSansNotch } from '@/fonts'
import templateStyles from '@/preview/kit/styles'
import 'leaflet/dist/leaflet.css'

export const metadata: Metadata = {
  title: 'Block preview',
  robots: { index: false, follow: false },
}

/**
 * Root layout for the block live preview. It is separate from the bank frontend on purpose:
 * blocks are styled with cm-template-website's tokens, not with the bank's styles.css.
 */
export default function PreviewLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={cn(
        MiChroma.variable,
        Microgramma.variable,
        SpaceGrotesk.variable,
        StackSansNotch.variable,
      )}
      suppressHydrationWarning
    >
      <head>
        <style
          type="text/tailwindcss"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: templateStyles }}
        />
      </head>
      <body className="min-h-screen h-full w-full flex flex-col items-stretch bg-gradient-light dark:bg-gradient-dark">
        {children}
      </body>
    </html>
  )
}
