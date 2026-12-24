import { getPayload } from 'payload'
import config from '@payload-config'
import { notFound } from 'next/navigation'
import PreviewClient from '@/components/organisms/PreviewClient'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ id: string }> }

export default async function BlockPreviewPage({ params }: Props) {
  const { id } = await params
  if (!/^\d+$/.test(id)) notFound()

  const payload = await getPayload({ config })
  const block = await payload.findByID({
    collection: 'blocks',
    id: Number(id),
    depth: 0,
    disableErrors: true,
  })

  if (!block) notFound()

  return <PreviewClient initialData={block} />
}
