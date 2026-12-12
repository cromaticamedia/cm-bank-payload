import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { cache } from 'react'
import { PUBLIC_BLOCK_STATUSES } from '@/catalogs/blocks'

const cardSelect = {
  slug: true,
  label: true,
  description: true,
  category: true,
  status: true,
  preview: true,
  tags: true,
  dependencies: true,
  authorName: true,
} as const

const publicWhere = { status: { in: PUBLIC_BLOCK_STATUSES } }

export const queryBlocks = cache(async () => {
  const payload = await getPayload({ config: configPromise })
  const result = await payload.find({
    collection: 'blocks',
    limit: 1000,
    pagination: false,
    where: publicWhere,
    select: cardSelect,
  })
  return result.docs
})

export type BlockCardData = Awaited<ReturnType<typeof queryBlocks>>[number]

export const queryBlockBySlug = cache(async (slug: string) => {
  const payload = await getPayload({ config: configPromise })
  const result = await payload.find({
    collection: 'blocks',
    limit: 1,
    pagination: false,
    where: { slug: { equals: slug }, ...publicWhere },
    depth: 2,
  })
  return result.docs[0] ?? null
})

export const queryBlocksByCategory = cache(async (category: string) => {
  const payload = await getPayload({ config: configPromise })
  const result = await payload.find({
    collection: 'blocks',
    limit: 1000,
    pagination: false,
    where: { ...publicWhere, category: { equals: category } },
    select: cardSelect,
  })
  return result.docs
})

// --- Para generateStaticParams ---

export const queryBlockSlugs = cache(async () => {
  const payload = await getPayload({ config: configPromise })
  const result = await payload.find({
    collection: 'blocks',
    limit: 1000,
    pagination: false,
    where: publicWhere,
    select: { slug: true },
  })
  return result.docs.map((d) => d.slug).filter(Boolean) as string[]
})
