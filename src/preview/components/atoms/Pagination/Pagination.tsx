// src/components/atoms/Pagination/Pagination.tsx
import * as React from 'react'
import Link from 'next/link'
import { CaretLeft, CaretRight, DotsThree } from '@phosphor-icons/react/dist/ssr'
import { cn } from '@/utils/styles'

// ─── Types ───────────────────────────────────────────────────────────────────

type PaginationMode = 'link' | 'controlled'

type PaginationProps = {
  totalPages: number
  currentPage: number
  siblings?: number // páginas a cada lado del actual
  boundaries?: number // páginas al inicio y final
  className?: string
} & (
  | {
      mode: 'link'
      buildHref: (page: number) => string
      onChange?: never
    }
  | {
      mode: 'controlled'
      onChange: (page: number) => void
      buildHref?: never
    }
)

// ─── Helpers ─────────────────────────────────────────────────────────────────

const range = (start: number, end: number) =>
  Array.from({ length: end - start + 1 }, (_, i) => start + i)

const buildPages = (
  currentPage: number,
  totalPages: number,
  siblings: number,
  boundaries: number,
): (number | 'ellipsis')[] => {
  const totalNumbers = siblings * 2 + 3 + boundaries * 2
  const totalBlocks = totalNumbers + 2

  if (totalPages <= totalBlocks) return range(1, totalPages)

  const leftSiblingIndex = Math.max(currentPage - siblings, boundaries + 1)
  const rightSiblingIndex = Math.min(currentPage + siblings, totalPages - boundaries)

  const showLeftEllipsis = leftSiblingIndex > boundaries + 2
  const showRightEllipsis = rightSiblingIndex < totalPages - boundaries - 1

  const leftPages = range(1, boundaries)
  const rightPages = range(totalPages - boundaries + 1, totalPages)

  if (!showLeftEllipsis && showRightEllipsis) {
    const leftRange = range(1, rightSiblingIndex)
    return [...leftRange, 'ellipsis', ...rightPages]
  }

  if (showLeftEllipsis && !showRightEllipsis) {
    const rightRange = range(leftSiblingIndex, totalPages)
    return [...leftPages, 'ellipsis', ...rightRange]
  }

  const middleRange = range(leftSiblingIndex, rightSiblingIndex)
  return [...leftPages, 'ellipsis', ...middleRange, 'ellipsis', ...rightPages]
}

// ─── Sub-components ───────────────────────────────────────────────────────────

const PaginationRoot = ({ className, ...props }: React.ComponentProps<'nav'>) => (
  <nav
    data-slot="pagination"
    role="navigation"
    aria-label="pagination"
    className={cn('mx-auto flex w-full justify-center', className)}
    {...props}
  />
)

const PaginationContent = ({ className, ...props }: React.ComponentProps<'ul'>) => (
  <ul
    data-slot="pagination-content"
    className={cn('flex flex-row items-center gap-1', className)}
    {...props}
  />
)

const PaginationItem = ({ className, ...props }: React.ComponentProps<'li'>) => (
  <li data-slot="pagination-item" className={cn('', className)} {...props} />
)

type PageButtonProps = {
  isActive?: boolean
  disabled?: boolean
  className?: string
  children: React.ReactNode
} & ({ href: string; onClick?: never } | { onClick: () => void; href?: never })

const PageButton = ({
  isActive,
  disabled,
  className,
  children,
  href,
  onClick,
}: PageButtonProps) => {
  const baseClass = cn(
    'inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors',
    'h-9 min-w-9 px-2',
    'outline-none focus-visible:ring-1 focus-visible:ring-ring',
    isActive
      ? 'bg-primary text-primary-foreground pointer-events-none'
      : 'hover:bg-muted text-foreground',
    disabled && 'pointer-events-none opacity-50',
    className,
  )

  if (href) {
    return (
      <Link href={href} className={baseClass} aria-current={isActive ? 'page' : undefined}>
        {children}
      </Link>
    )
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={baseClass}
      aria-current={isActive ? 'page' : undefined}
    >
      {children}
    </button>
  )
}

const PaginationEllipsis = ({ className }: { className?: string }) => (
  <span
    data-slot="pagination-ellipsis"
    aria-hidden
    className={cn('flex h-9 w-9 items-center justify-center text-muted-foreground', className)}
  >
    <DotsThree size={16} weight="bold" />
  </span>
)

// ─── Pagination ───────────────────────────────────────────────────────────────

const Pagination = ({
  totalPages,
  currentPage,
  siblings = 1,
  boundaries = 1,
  className,
  ...props
}: PaginationProps) => {
  if (totalPages <= 1) return null

  const pages = buildPages(currentPage, totalPages, siblings, boundaries)

  const getPrev = () => Math.max(1, currentPage - 1)
  const getNext = () => Math.min(totalPages, currentPage + 1)

  const getProps = (page: number) =>
    props.mode === 'link'
      ? { href: props.buildHref(page) }
      : { onClick: () => props.onChange(page) }

  return (
    <PaginationRoot className={className}>
      <PaginationContent>
        {/* Previous */}
        <PaginationItem>
          <PageButton
            disabled={currentPage === 1}
            {...getProps(getPrev())}
            className="gap-1 pl-2.5"
          >
            <CaretLeft size={14} />
            <span className="hidden sm:block text-sm">Prev</span>
          </PageButton>
        </PaginationItem>

        {/* Pages */}
        {pages.map((page, index) => (
          <PaginationItem key={`${page}-${index}`}>
            {page === 'ellipsis' ? (
              <PaginationEllipsis />
            ) : (
              <PageButton isActive={page === currentPage} {...getProps(page)}>
                {page}
              </PageButton>
            )}
          </PaginationItem>
        ))}

        {/* Next */}
        <PaginationItem>
          <PageButton
            disabled={currentPage === totalPages}
            {...getProps(getNext())}
            className="gap-1 pr-2.5"
          >
            <span className="hidden sm:block text-sm">Next</span>
            <CaretRight size={14} />
          </PageButton>
        </PaginationItem>
      </PaginationContent>
    </PaginationRoot>
  )
}

export { Pagination, PaginationRoot, PaginationContent, PaginationItem, PaginationEllipsis }
