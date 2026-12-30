import * as React from 'react'
import Link from 'next/link'
import { CaretRight, DotsThree } from '@phosphor-icons/react/dist/ssr'
import { cn } from '@/utils/styles'

// ─── Types ───────────────────────────────────────────────────────────────────

type BreadcrumbItem = {
  label: string
  href?: string
}

type BreadcrumbProps = {
  items: BreadcrumbItem[]
  maxItems?: number // colapsa el medio si hay más de N items
  className?: string
  separator?: React.ReactNode
}

// ─── Sub-components ───────────────────────────────────────────────────────────

const BreadcrumbRoot = ({ className, ...props }: React.ComponentProps<'nav'>) => (
  <nav data-slot="breadcrumb" aria-label="breadcrumb" className={cn(className)} {...props} />
)

const BreadcrumbList = ({ className, ...props }: React.ComponentProps<'ol'>) => (
  <ol
    data-slot="breadcrumb-list"
    className={cn('flex flex-wrap items-center gap-1.5 text-sm ', className)}
    {...props}
  />
)

const BreadcrumbItem = ({ className, ...props }: React.ComponentProps<'li'>) => (
  <li
    data-slot="breadcrumb-item"
    className={cn('inline-flex items-center gap-1.5', className)}
    {...props}
  />
)

const BreadcrumbLink = ({
  className,
  href,
  ...props
}: React.ComponentProps<'a'> & { href: string }) => (
  <Link
    href={href}
    data-slot="breadcrumb-link"
    className={cn(
      'transition-colors hover:text-secondary-600 dark:hover:text-extra-100 hover:underline font-bold text-[16px]',
      className,
    )}
    {...props}
  />
)

const BreadcrumbPage = ({ className, ...props }: React.ComponentProps<'span'>) => (
  <span
    data-slot="breadcrumb-page"
    role="link"
    aria-current="page"
    aria-disabled="true"
    className={cn('font-medium text-neutral-600 dark:text-neutral-800 ', className)}
    {...props}
  />
)

const BreadcrumbSeparator = ({ children, className, ...props }: React.ComponentProps<'li'>) => (
  <li
    data-slot="breadcrumb-separator"
    role="presentation"
    aria-hidden="true"
    className={cn(className)}
    {...props}
  >
    {children ?? (
      <CaretRight size={14} weight="bold" className="text-neutral-400 dark:text-extra-100" />
    )}
  </li>
)

const BreadcrumbEllipsis = ({ className, ...props }: React.ComponentProps<'span'>) => (
  <span
    data-slot="breadcrumb-ellipsis"
    role="presentation"
    aria-hidden="true"
    className={cn('flex size-5 items-center justify-center', className)}
    {...props}
  >
    <DotsThree size={14} weight="bold" />
    <span className="sr-only">More pages</span>
  </span>
)

// ─── Breadcrumb ───────────────────────────────────────────────────────────────

const Breadcrumb = ({ items, maxItems = 4, className, separator }: BreadcrumbProps) => {
  const shouldCollapse = items.length > maxItems

  const renderItems = () => {
    if (!shouldCollapse) return items

    // Muestra: primero + ellipsis + últimos 2
    const first = items.slice(0, 1)
    const last = items.slice(-2)
    return [...first, { label: '...', href: undefined }, ...last]
  }

  const visibleItems = renderItems()

  return (
    <BreadcrumbRoot className={className}>
      <BreadcrumbList>
        {visibleItems.map((item, index) => {
          const isLast = index === visibleItems.length - 1
          const isEllipsis = item.label === '...'

          return (
            <React.Fragment key={`${item.label}-${index}`}>
              <BreadcrumbItem>
                {isEllipsis ? (
                  <BreadcrumbEllipsis />
                ) : isLast ? (
                  <BreadcrumbPage>{item.label}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink href={item.href ?? '#'}>{item.label}</BreadcrumbLink>
                )}
              </BreadcrumbItem>

              {!isLast && <BreadcrumbSeparator>{separator}</BreadcrumbSeparator>}
            </React.Fragment>
          )
        })}
      </BreadcrumbList>
    </BreadcrumbRoot>
  )
}

export {
  Breadcrumb,
  BreadcrumbRoot,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
}
