import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { cache } from 'react'

const PUBLIC_STATUSES = ['stable', 'draft', 'deprecated']
export const BLOCKS_PER_PAGE = 8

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

const publicWhere = { status: { in: PUBLIC_STATUSES } }

export const queryBlocks = cache(async () => {
  const payload = await getPayload({ config: configPromise })
  const result = await payload.find({
    collection: 'blocks',
    limit: 100,
    pagination: false,
    where: publicWhere,
    select: cardSelect,
  })
  return result.docs
})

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
    limit: 100,
    pagination: false,
    where: { ...publicWhere, category: { equals: category } },
    select: cardSelect,
  })
  return result.docs
})

export const queryBlocksPaginated = cache(async (page: number = 1) => {
  const payload = await getPayload({ config: configPromise })
  const result = await payload.find({
    collection: 'blocks',
    limit: BLOCKS_PER_PAGE,
    page,
    pagination: true,
    where: publicWhere,
    select: cardSelect,
  })
  return {
    docs: result.docs,
    totalPages: result.totalPages,
    totalDocs: result.totalDocs,
    page: result.page ?? 1,
    hasPrevPage: result.hasPrevPage,
    hasNextPage: result.hasNextPage,
  }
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

export const queryBlocksTotalPages = cache(async () => {
  const payload = await getPayload({ config: configPromise })
  const { totalDocs } = await payload.count({ collection: 'blocks', where: publicWhere })
  return Math.max(1, Math.ceil(totalDocs / BLOCKS_PER_PAGE))
})
