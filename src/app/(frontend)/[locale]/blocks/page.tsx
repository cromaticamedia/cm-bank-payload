import { Suspense } from 'react'
import { queryBlocks } from '@/queries/blocks'
import BlocksView, { BlocksViewRouted } from '@/views/BlocksView'
import { localeCodes, type LocaleCode } from '@/config/locales'
import type { Metadata } from 'next'

interface PageProps {
  params: Promise<{ locale: string }>
}

const basePath = '/blocks'

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params
  const isEn = locale === 'en'

  const title = isEn ? 'Bank - Blocks' : 'Bank - Bloques'
  const description = isEn
    ? 'Browse all stable reusable blocks available in the Cromatica Block Bank.'
    : 'Explora todos los bloques reutilizables estables disponibles en el Block Bank de Cromatica.'

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}${basePath}`,
      languages: Object.fromEntries(localeCodes.map((l) => [l, `/${l}${basePath}`])),
    },
  }
}

export default async function BlocksPage({ params }: PageProps) {
  const { locale } = await params
  const blocks = await queryBlocks()
  const viewProps = { locale: locale as LocaleCode, blocks }

  return (
    <Suspense fallback={<BlocksView {...viewProps} currentPage={1} />}>
      <BlocksViewRouted {...viewProps} />
    </Suspense>
  )
}
