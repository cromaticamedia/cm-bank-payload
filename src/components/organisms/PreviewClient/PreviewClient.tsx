'use client'

import { useEffect } from 'react'
import dynamic from 'next/dynamic'
import type { Block } from '@/payload-types'
import { useLivePreview } from '@payloadcms/live-preview-react'

// El bloque se compila en el navegador, nunca en el servidor
const BlockSandbox = dynamic(() => import('@/components/organisms/BlockSandBox'), { ssr: false })

// Solo se usa dentro de efectos, así que el valor vacío del servidor nunca llega a usarse
const serverURL = typeof window === 'undefined' ? '' : window.location.origin

const PreviewClient = ({ initialData }: { initialData: Block }) => {
  const { data } = useLivePreview<Block>({ initialData, serverURL, depth: 0 })

  // Genera en el navegador las clases de Tailwind que usa el bloque guardado
  useEffect(() => {
    void import('@tailwindcss/browser')
  }, [])

  return <BlockSandbox source={data.files?.componentTsx ?? ''} mockData={data.files?.mockData} />
}

export default PreviewClient
