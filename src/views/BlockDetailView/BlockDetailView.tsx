'use client'

import Image from 'next/image'
import { useState } from 'react'
import { toast } from 'sonner'
import { cn } from '@/utils/styles'
import { ImageBrokenIcon } from '@phosphor-icons/react'
import { useTranslations } from '@/hooks/useTranslations'
import LayoutContainer from '@/components/atoms/LayoutContainer'
import Typography from '@/components/atoms/Typography'
import { Button } from '@/components/atoms/Button'
import CodeViewer from '@/components/molecules/CodeViewer'
import PageHeader from '@/components/molecules/PageHeader'
import type { LocaleCode } from '@/config/locales'
import type { Media, User } from '@/payload-types'
import type { queryBlockBySlug } from '@/queries/blocks'
import translations from './translations.json'
import { BLOCK_CATEGORIES, BLOCK_STATUSES, BlockStatus, STATUS_VARIANTS } from '@/catalogs/blocks'
import { Chip } from '@/components/atoms/Chip'

type Block = NonNullable<Awaited<ReturnType<typeof queryBlockBySlug>>>

interface BlockDetailViewProps {
  block: Block
  locale: LocaleCode
}

const TABS = ['component', 'schema', 'mock'] as const
type Tab = (typeof TABS)[number]

export default function BlockDetailView({ block, locale }: BlockDetailViewProps) {
  const t = useTranslations(translations, locale)
  const [activeTab, setActiveTab] = useState<Tab>('component')
  const [copiedInstall, setCopiedInstall] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)
  const [copiedTab, setCopiedTab] = useState(false)

  const preview = block.preview as Media | null
  const installCommand = `npx cromatica-cli add block ${block.slug}`

  const authorName =
    block.authorType === 'registered'
      ? `${(block.author as User)?.firstName} ${(block.author as User)?.lastName}` || '-'
      : (block.authorName ?? '—')

  const createdAt = new Date(block.createdAt).toLocaleDateString(
    locale === 'es' ? 'es-PE' : 'en-US',
    {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    },
  )

  const categoryLabel =
    BLOCK_CATEGORIES.find((c) => c.value === block.category)?.label[locale] ?? block.category
  const statusLabel =
    BLOCK_STATUSES.find((s) => s.value === block.status)?.label[locale] ?? block.status

  const tabContent: Record<Tab, { code: string; filename: string }> = {
    component: {
      code: (block.files?.componentTsx as string) ?? '',
      filename: 'src/components/blocks/[block-name]/[block-name].tsx',
    },
    schema: {
      code: (block.files?.blockTs as string) ?? '',
      filename: 'src/blocks/[block-name]/[block-name].block.ts',
    },
    mock: {
      code: (block.files?.mockData as string) ?? '',
      filename: 'example-data.json',
    },
  }

  const handleCopyInstall = async () => {
    await navigator.clipboard.writeText(installCommand)
    setCopiedInstall(true)
    toast.success(t.copied, { description: installCommand })
    setTimeout(() => setCopiedInstall(false), 2000)
  }

  const handleCopyTab = async () => {
    await navigator.clipboard.writeText(tabContent[activeTab].code)
    setCopiedTab(true)
    toast.success(t.copied, { description: tabContent[activeTab].code.slice(0, 50) + '...' })
    setTimeout(() => setCopiedTab(false), 2000)
  }

  return (
    <main>
      <LayoutContainer>
        <PageHeader
          tagline={t.tagline}
          getBackLink={`/${locale}/blocks`}
          getBackLabel={t.backToBlocks}
          title={block.label as string}
          subtitle={block.description as string}
        >
          <div className="flex items-center gap-2">
            <Chip label={categoryLabel} />
            <Chip label={statusLabel} variant={STATUS_VARIANTS[block.status as BlockStatus]} />
          </div>
        </PageHeader>
        <div className="w-full flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <Typography
              text={t.createdBy}
              className="text-neutral-400 dark:text-neutral-900 text-[13px]"
            />
            <Typography
              text={authorName}
              className="text-neutral-200 dark:text-neutral-1000 text-[14px] font-bold"
            />
          </div>
          <div className="flex items-center gap-2">
            <Typography
              text={t.createdOn}
              className="text-neutral-400 dark:text-neutral-900 text-[13px]"
            />
            <Typography
              text={createdAt}
              className="text-neutral-200 dark:text-neutral-1000 text-[14px] font-bold"
            />
          </div>
        </div>

        {/* ── Preview ──────────────────────────────────────────────── */}
        {preview?.url ? (
          <div
            className={cn(
              'relative w-full overflow-hidden flex items-center justify-center',
              !imageLoaded && 'min-h-56',
            )}
          >
            {!imageLoaded && (
              <div className="absolute inset-0 flex items-center justify-center bg-white border-[1.5px] border-neutral-900 dark:bg-neutral-100/5 dark:backdrop-blur-xs">
                <div className="w-6 h-6 border-2 border-neutral-600 border-t-primary-500 rounded-full animate-spin" />
              </div>
            )}
            <Image
              src={preview.url}
              alt={block.label as string}
              width={700}
              height={400}
              priority
              onLoad={() => setImageLoaded(true)}
              className={cn(
                'w-fit max-w-[700px] transition-opacity duration-300',
                imageLoaded ? 'opacity-100' : 'opacity-0',
              )}
            />
          </div>
        ) : (
          <div className="w-full min-h-56 flex flex-col items-center justify-center gap-3 px-6 text-center bg-white border-[1.5px] border-neutral-900 dark:bg-neutral-100/5 dark:backdrop-blur-xs">
            <ImageBrokenIcon size={36} className="text-neutral-600 dark:text-neutral-700" />
            <div className="flex flex-col gap-1 items-center">
              <Typography
                text={t.noPreview}
                variant="label5"
                className="text-neutral-300 dark:text-neutral-900"
              />
              <Typography
                text={t.noPreviewHint}
                variant="label6"
                className="text-neutral-600 dark:text-neutral-800"
              />
            </div>
          </div>
        )}

        {/* ── Install Command ──────────────────────── */}
        <div className="flex items-center justify-between gap-4 p-4 border border-neutral-200 dark:border-white bg-none dark:bg-neutral-200/50">
          <Typography
            text={installCommand}
            variant="p"
            htmlTag="span"
            className="font-mono text-neutral-200 dark:text-white truncate max-w-[90%]"
          />
          <Button
            isIcon
            icon={copiedInstall ? 'CheckIcon' : 'CopyIcon'}
            iconVariant="none"
            iconSize="sm"
            onClick={handleCopyInstall}
            className="text-neutral-200 dark:text-white hover:text-primary-400 dark:hover:text-primary-500 transition-colors shrink-0"
          />
        </div>

        {/* ── Dependencies + Tags ───────────────────────────────────── */}
        <div className="flex flex-col md:flex-row gap-5 lg:gap-8">
          <div className="flex flex-col gap-2">
            <Typography
              text={t.dependencies}
              variant="p"
              className="font-secondary uppercase tracking-widest text-neutral-500 dark:text-white"
            />
            <div className="flex flex-wrap gap-2">
              {block.dependencies && (block.dependencies as string[]).length > 0 ? (
                (block.dependencies as string[]).map((dep) => (
                  <Chip key={dep} label={dep} variant="outlined" className="font-mono text-xs" />
                ))
              ) : (
                <Typography
                  text={t.noDependencies}
                  variant="p"
                  className="font-tertiary text-neutral-600 dark:text-neutral-700"
                />
              )}
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <Typography
              text={t.tags}
              variant="p"
              className="font-secondary uppercase tracking-widest text-neutral-500 dark:text-white"
            />
            <div className="flex flex-wrap gap-2">
              {block.tags && (block.tags as string[]).length > 0 ? (
                (block.tags as string[]).map((tag) => (
                  <Chip key={tag} label={tag} variant="outlined" />
                ))
              ) : (
                <Typography
                  text={t.noTags}
                  variant="p"
                  className="font-tertiary text-neutral-600 dark:text-neutral-700"
                />
              )}
            </div>
          </div>
        </div>

        {/* ── Code tabs ────────────────────────────────────────────── */}
        <div className="flex flex-col gap-4 pt-3">
          <div className="flex items-end justify-between">
            <div className="flex flex-col sm:flex-row items-start gap-3">
              {TABS.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    'px-1 sm:px-3 lg:px-4 py-2 text-xs font-bold font-tertiary transition-colors cursor-pointer border-b-2 -mb-px',
                    activeTab === tab
                      ? 'border-primary-500 text-primary-500'
                      : 'border-transparent text-neutral-500 dark:text-neutral-600 hover:text-neutral-100 dark:hover:text-neutral-900',
                  )}
                >
                  {t.tabs[tab]}
                </button>
              ))}
            </div>
            <Button
              onClick={handleCopyTab}
              size="sm"
              icon="CopyIcon"
              variant="outlined"
              className="ring-1"
            >
              {copiedTab ? t.copied : t.copy}
            </Button>
          </div>
          <CodeViewer
            code={tabContent[activeTab].code}
            codeHeader={tabContent[activeTab].filename}
          />
        </div>
      </LayoutContainer>
    </main>
  )
}
