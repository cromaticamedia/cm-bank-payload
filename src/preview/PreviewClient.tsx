'use client'

import dynamic from 'next/dynamic'
import { useEffect } from 'react'

/** The sandbox evaluates code and reads `window`, so it only runs in the browser. */
const LiveBlockPreview = dynamic(() => import('@/preview/LiveBlockPreview'), { ssr: false })

type PreviewClientProps = React.ComponentProps<typeof LiveBlockPreview>

export default function PreviewClient(props: PreviewClientProps) {
  // Tailwind compiled in the browser: the stored TSX uses classes the bank build never saw.
  useEffect(() => {
    void import('@tailwindcss/browser')
  }, [])

  return <LiveBlockPreview {...props} />
}
