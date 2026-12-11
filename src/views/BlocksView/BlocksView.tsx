'use client'

import Link from 'next/link'
import NavLink from '@/components/atoms/NavLink'
import { useRouter, useSearchParams } from 'next/navigation'
import LayoutContainer from '@/components/atoms/LayoutContainer'
import Typography from '@/components/atoms/Typography'
import PageHeader from '@/components/molecules/PageHeader'
import BlockCard from '@/components/molecules/BlockCard/BlockCard'
import { useLoading } from '@/hooks/useLoading'
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from '@/components/atoms/DropDown/DropDown'
import { StackPlusIcon, ArrowClockwiseIcon } from '@phosphor-icons/react'
import { Button } from '@/components/atoms/Button'
import { useTranslations } from '@/hooks/useTranslations'
import { BLOCKS_PER_PAGE } from '@/catalogs/blocks'
import type { LocaleCode } from '@/config/locales'
import type { queryBlocks } from '@/queries/blocks'
import translations from './translations.json'

type BlocksList = Awaited<ReturnType<typeof queryBlocks>>

interface BlocksViewProps {
  locale: LocaleCode
  blocks: BlocksList
  currentPage: number
}

const getTotalPages = (count: number) => Math.max(1, Math.ceil(count / BLOCKS_PER_PAGE))

const clampPage = (raw: string | null, totalPages: number) => {
  const page = Number(raw ?? 1)
  if (!Number.isInteger(page)) return 1
  return Math.min(Math.max(page, 1), totalPages)
}

/** Reads ?page= from the URL. Must be rendered inside <Suspense>. */
export const BlocksViewRouted = (props: Omit<BlocksViewProps, 'currentPage'>) => {
  const searchParams = useSearchParams()
  const currentPage = clampPage(searchParams.get('page'), getTotalPages(props.blocks.length))

  return <BlocksView {...props} currentPage={currentPage} />
}

const BlocksView = ({ locale, blocks, currentPage }: BlocksViewProps) => {
  const t = useTranslations(translations, locale)
  const router = useRouter()
  const { startLoading, stopLoading } = useLoading()

  const totalDocs = blocks.length
  const totalPages = getTotalPages(totalDocs)
  const hasPrevPage = currentPage > 1
  const hasNextPage = currentPage < totalPages

  const start = (currentPage - 1) * BLOCKS_PER_PAGE
  const visibleBlocks = blocks.slice(start, start + BLOCKS_PER_PAGE)

  const pageHref = (n: number) => (n === 1 ? `/${locale}/blocks` : `/${locale}/blocks?page=${n}`)
  const subtitle = `${totalDocs} ${totalDocs === 1 ? t.subtitle_one : t.subtitle_many}`

  return (
    <main>
      <LayoutContainer>
        {/* ── Header + Actions ─────────────────────────────────── */}
        <div className="flex items-start justify-between gap-4 ">
          <PageHeader tagline={t.eyebrow} title={t.title} subtitle={subtitle}>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button iconVariant="outlined" iconSize="sm" icon="DotsThreeVerticalIcon" isIcon />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>{t.actions}</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link
                    href="/admin/collections/blocks/create"
                    target="_blank"
                    className="flex items-center gap-2"
                  >
                    <StackPlusIcon size={14} />
                    {t.addBlock}
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => {
                    startLoading()
                    router.refresh()
                    setTimeout(() => stopLoading(), 1500)
                  }}
                  className="flex items-center gap-2"
                >
                  <ArrowClockwiseIcon size={14} />
                  {t.refresh}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </PageHeader>
        </div>

        {totalDocs === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 gap-6 text-center">
            <div className="flex items-center justify-center w-30 h-30 bg-neutral-900 dark:bg-neutral-300/50 border border-neutral-800 dark:border-neutral-700/50 text-6xl">
              📦
            </div>
            <div className="flex flex-col gap-2 items-center">
              <Typography
                text={t.emptyTitle}
                variant="label5"
                className="text-neutral-300 dark:text-neutral-900"
              />
              <Typography
                text={t.emptySubtitle}
                variant="label6"
                className="text-neutral-600 dark:text-neutral-800 w-1/2"
              />
            </div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4">
              {visibleBlocks.map((block) => (
                <BlockCard key={block.id} block={block} locale={locale} />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-3 pb-4 pt-5">
                <PaginationLink
                  href={pageHref(currentPage - 1)}
                  disabled={!hasPrevPage}
                  label={t.prevPage}
                />
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <PaginationLink
                    key={p}
                    href={pageHref(p)}
                    label={String(p)}
                    active={p === currentPage}
                  />
                ))}
                <PaginationLink
                  href={pageHref(currentPage + 1)}
                  disabled={!hasNextPage}
                  label={t.nextPage}
                />
              </div>
            )}
          </>
        )}
      </LayoutContainer>
    </main>
  )
}

function PaginationLink({
  href,
  label,
  active,
  disabled,
}: {
  href: string
  label: string
  active?: boolean
  disabled?: boolean
}) {
  if (disabled) {
    return (
      <span className="w-fit px-3 h-9 flex items-center justify-center text-sm font-mono text-neutral-700 dark:text-neutral-600 cursor-not-allowed font-tertiary">
        {label}
      </span>
    )
  }

  return (
    <NavLink
      href={href}
      className={`w-fit px-3 min-w-9 h-9 flex items-center justify-center text-sm font-mono font-tertiary transition-colors ${
        active
          ? 'bg-primary-600 text-white'
          : 'text-neutral-400 dark:text-neutral-700 hover:bg-neutral-800 dark:hover:bg-neutral-300 hover:text-neutral-100 dark:hover:text-neutral-900'
      }`}
    >
      {label}
    </NavLink>
  )
}

export default BlocksView
