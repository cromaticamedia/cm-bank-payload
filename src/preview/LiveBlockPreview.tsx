'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { useLivePreview } from '@payloadcms/live-preview-react'
import BlockSandbox, { type SandboxIssue } from '@/preview/BlockSandbox'
import type { Block } from '@/payload-types'

type LiveBlockPreviewProps = {
  initialData: Block
  locale: string
}

type Theme = 'light' | 'dark'

/** Parses the mock JSON, keeping the last valid value while the editor holds an invalid one. */
function useMockProps(mockData: string | null | undefined) {
  const lastValid = useRef<Record<string, unknown>>({})
  return useMemo(() => {
    if (!mockData?.trim()) {
      lastValid.current = {}
      return { props: lastValid.current, error: null }
    }
    try {
      const parsed = JSON.parse(mockData) as unknown
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        return { props: lastValid.current, error: 'Mock data must be a JSON object with the block props' }
      }
      lastValid.current = parsed as Record<string, unknown>
      return { props: lastValid.current, error: null }
    } catch (error) {
      return { props: lastValid.current, error: `Invalid JSON: ${(error as Error).message}` }
    }
  }, [mockData])
}

/**
 * Renders a stored block inside Payload's Live Preview iframe.
 * Payload posts the unsaved form on every change; useLivePreview merges it into `data`,
 * so edits to Component.tsx or the mock JSON show up without saving.
 */
export default function LiveBlockPreview({ initialData, locale: initialLocale }: LiveBlockPreviewProps) {
  const serverURL = window.location.origin
  const [locale, setLocale] = useState(initialLocale)
  const [theme, setTheme] = useState<Theme>(() =>
    window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
  )

  const { data } = useLivePreview<Block>({ initialData, serverURL, depth: 0 })

  // Follow the locale selected in the admin.
  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== serverURL || event.data?.type !== 'payload-live-preview') return
      if (typeof event.data.locale === 'string') setLocale(event.data.locale)
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [serverURL])

  useEffect(() => {
    document.documentElement.classList.remove('light', 'dark')
    document.documentElement.classList.add(theme)
    document.documentElement.lang = locale
  }, [theme, locale])

  const source = data?.files?.componentTsx ?? ''
  const { props: mockProps, error: mockError } = useMockProps(data?.files?.mockData)
  const props = useMemo(() => ({ locale, ...mockProps }), [locale, mockProps])
  const issues: SandboxIssue[] = mockError ? [{ kind: 'data', message: mockError }] : []

  return (
    <>
      <BlockSandbox source={source} props={props} issues={issues} />
      <button
        type="button"
        onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        title="Toggle light / dark"
        aria-label="Toggle light / dark"
        style={{
          position: 'fixed',
          top: 12,
          right: 12,
          zIndex: 2147483647,
          width: 36,
          height: 36,
          borderRadius: 999,
          border: '1px solid rgba(127,127,127,0.4)',
          background: theme === 'dark' ? '#111' : '#fff',
          color: theme === 'dark' ? '#fff' : '#111',
          cursor: 'pointer',
          fontSize: 16,
          opacity: 0.85,
        }}
      >
        {theme === 'dark' ? '☾' : '☀'}
      </button>
    </>
  )
}
