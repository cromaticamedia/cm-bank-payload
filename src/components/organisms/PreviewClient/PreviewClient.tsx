'use client'

import type { Block } from '@/payload-types'
import { useLivePreview } from '@payloadcms/live-preview-react'

// Solo se usa dentro de efectos, así que el valor vacío del servidor nunca llega a usarse
const serverURL = typeof window === 'undefined' ? '' : window.location.origin

const formatMock = (mock?: string | null): string => {
  if (!mock) return 'Este bloque no tiene mock data'
  try {
    return JSON.stringify(JSON.parse(mock), null, 2)
  } catch (error) {
    return `JSON inválido: ${(error as Error).message}`
  }
}

const PreviewClient = ({ initialData }: { initialData: Block }) => {
  const { data } = useLivePreview<Block>({ initialData, serverURL, depth: 0 })

  return <pre>{formatMock(data.files?.mockData)}</pre>
}

export default PreviewClient
