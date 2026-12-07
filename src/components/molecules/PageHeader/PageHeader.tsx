'use client'

import Typography from '@/components/atoms/Typography'
import { ArrowLeftIcon } from '@phosphor-icons/react'
import NavLink from '@/components/atoms/NavLink/NavLink'
import { cn } from '@/utils/styles'

interface PageHeaderProps {
  tagline: string
  title: string
  subtitle?: string
  children?: React.ReactNode
  className?: string
  getBackLink?: string
  getBackLabel?: string
}

const PageHeader = ({
  tagline,
  title,
  subtitle,
  children,
  className,
  getBackLink,
  getBackLabel,
}: PageHeaderProps) => {
  return (
    <div className={cn('flex flex-col gap-3 leading pt-2 sm:pt-4 lg:pt-7 w-full', className)}>
      {getBackLink && (
        <NavLink
          href={getBackLink}
          className="flex items-center gap-1.5 w-fit text-sm font-mono text-neutral-500 dark:text-neutral-200 hover:text-primary-500 dark:hover:text-primary-500 transition-colors group"
        >
          <ArrowLeftIcon
            size={14}
            weight="bold"
            className="group-hover:-translate-x-0.5 transition-transform"
          />
          {getBackLabel}
        </NavLink>
      )}
      <div className="w-full flex items-center justify-between">
        <Typography
          text={tagline}
          variant="label6"
          className="text-primary-600 dark:text-entra-100 uppercase dark:text-primary-600 font-tertiary text-shadow-sm text-shadow-neutral-800/40 dark:text-shadow-neutral-100/80 tracking-[0.2em]"
        />
        {children}
      </div>
      <Typography
        text={title}
        variant="label1"
        htmlTag="h1"
        className="font-primary text-neutral-100 dark:text-white leading-1 font-primary font-bold text-shadow-lg text-shadow-neutral-800/40 dark:text-shadow-neutral-100/80"
      />
      {subtitle && (
        <Typography
          text={subtitle}
          variant="label5"
          htmlTag="p"
          className="text-neutral-600 dark:text-neutral-900 font-body"
        />
      )}
    </div>
  )
}

export default PageHeader
