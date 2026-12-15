'use client'

import Image from 'next/image'
import { toast } from 'sonner'
import { useState } from 'react'
import type { LocaleCode } from '@/config/locales'
import Typography from '@/components/atoms/Typography'
import { CardHeader, CardBody, CardFooter } from '@/components/atoms/Card'
import { Button } from '@/components/atoms/Button'
import NavLink from '@/components/atoms/NavLink/NavLink'
import type { Media } from '@/payload-types'
import type { BlockCardData } from '@/queries/blocks'
import { Separator } from '@/components/atoms/Separator'
import { cn } from '@/utils/styles'
import { useTranslations } from '@/hooks/useTranslations'
import translations from './translations.json'
import { Chip, type ChipVariant } from '@/components/atoms/Chip'
import type { BlockStatus } from '@/catalogs/blocks'
import { BLOCK_CATEGORIES, BLOCK_STATUSES, STATUS_VARIANTS } from '@/catalogs/blocks'

interface BlockCardProps {
  block: BlockCardData
  locale: LocaleCode
}

export default function BlockCard({ block, locale }: BlockCardProps) {
  const t = useTranslations(translations, locale)
  const preview = block.preview as Media | null
  const installCommand = `npx cromatica-cli add block ${block.slug}`
  const [imageLoaded, setImageLoaded] = useState(false)

  const categoryLabel =
    BLOCK_CATEGORIES.find((c) => c.value === block.category)?.label[locale] ?? block.category
  const statusLabel =
    BLOCK_STATUSES.find((s) => s.value === block.status)?.label[locale] ?? block.status

  const handleCopy = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    navigator.clipboard.writeText(installCommand)
    toast.success(t.copied, { description: installCommand })
  }

  return (
    <NavLink
      href={`/${locale}/blocks/${block.slug}`}
      className="p-3 group flex flex-col justify-between gap-3 bg-neutral-1000 dark:bg-neutral-200/50 border border-neutral-800 dark:border-neutral-700/50 hover:border-primary-500/50 hover:bg-neutral-900/20 dark:hover:bg-neutral-200 transition-all duration-200 shadow-xs hover:scale-105 cursor-pointer"
    >
      {/* Header — category + status */}
      <CardHeader className="w-full px-0 py-0">
        <Chip label={categoryLabel} />
        <Chip label={statusLabel} variant={STATUS_VARIANTS[block.status as BlockStatus]} />
      </CardHeader>

      {/* Body — label + description */}
      <CardBody className="py-0 px-0 w-full gap-3">
        {preview?.url ? (
          <div className="relative w-full h-48 dark:bg-neutral-400/30 overflow-hidden">
            {!imageLoaded && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-6 h-6 border-2 border-neutral-600 border-t-primary-500 rounded-full animate-spin" />
              </div>
            )}
            <Image
              src={preview.url}
              alt={block.label as string}
              width={600}
              height={338}
              priority
              onLoad={() => setImageLoaded(true)}
              className={cn(
                'w-full h-full object-cover transition-opacity duration-300',
                imageLoaded ? 'opacity-100' : 'opacity-0',
              )}
            />
          </div>
        ) : (
          <div className="w-full aspect-video flex items-center justify-center bg-neutral-800 dark:bg-neutral-300/40 backdrop-blur-xs">
            <Typography text={t.noPreview} variant="p" className="text-neutral-600 font-mono" />
          </div>
        )}
        <Typography
          text={block.label as string}
          variant="label3"
          className="text-neutral-100 dark:text-neutral-1000 font-bold font-primary"
        />
        {block.description && (
          <Typography
            text={block.description as string}
            variant="label6"
            className="text-neutral-400 dark:text-neutral-700 line-clamp-3 leading-7"
          />
        )}
      </CardBody>
      <CardFooter className="py-0 px-0 w-full flex-col gap-3">
        <Separator />
        <div className="py-0 px-0 w-full flex justify-between">
          <Typography
            text={installCommand}
            variant="label6"
            className="text-neutral-400 dark:text-neutral-700 truncate max-w-[90%]"
          />
          <Button
            isIcon
            icon="CopyIcon"
            iconVariant="none"
            iconSize="sm"
            onClick={handleCopy}
            className="text-neutral-400 hover:text-primary-400 transition-colors shrink-0 hover:bg-neutral-300 hover:text-white rounded-sm"
          />
        </div>
      </CardFooter>
    </NavLink>
  )
}
