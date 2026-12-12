import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import config from '@payload-config'
import PreviewClient from '@/preview/PreviewClient'
import { localeCodes, defaultLocaleCode, type LocaleCode } from '@/config/locales'

export const dynamic = 'force-dynamic'

type PageProps = {
  params: Promise<{ id: string }>
  searchParams: Promise<{ locale?: string }>
}

export default async function BlockPreviewPage({ params, searchParams }: PageProps) {
  const { id } = await params
  const { locale: requested } = await searchParams
  const locale = localeCodes.includes(requested as LocaleCode)
    ? (requested as LocaleCode)
    : defaultLocaleCode

  const payload = await getPayload({ config })
  const block = await payload
    .findByID({ collection: 'blocks', id, depth: 0, locale, disableErrors: true })
    .catch(() => null)

  if (!block) notFound()

  return <PreviewClient initialData={block} locale={locale} />
}
