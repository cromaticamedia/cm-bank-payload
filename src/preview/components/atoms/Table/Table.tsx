// src/components/atoms/Table/Table.tsx
import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { ArrowUp, ArrowDown, ArrowsDownUp } from '@phosphor-icons/react/dist/ssr'
import { cn } from '@/utils/styles'

// ─── Types ───────────────────────────────────────────────────────────────────

type SortDirection = 'asc' | 'desc' | null

type Column<T> = {
  key: keyof T | string
  label: string
  sortable?: boolean
  align?: 'left' | 'center' | 'right'
  className?: string
  render?: (value: unknown, row: T) => React.ReactNode
}

type TableProps<T> = {
  columns: Column<T>[]
  data: T[]
  keyExtractor: (row: T) => string | number
  sortKey?: string
  sortDirection?: SortDirection
  onSort?: (key: string) => void
  onRowClick?: (row: T) => void
  isLoading?: boolean
  emptyMessage?: string
  caption?: string
  className?: string
  variant?: 'default' | 'bordered' | 'striped'
  stickyHeader?: boolean
}

// ─── Variants ────────────────────────────────────────────────────────────────

const tableVariants = cva('w-full text-sm', {
  variants: {
    variant: {
      default: '',
      bordered: '[&_td]:border [&_th]:border',
      striped: '[&_tbody_tr:nth-child(even)]:bg-muted/50',
    },
  },
  defaultVariants: { variant: 'default' },
})

// ─── Sub-components ───────────────────────────────────────────────────────────

const TableRoot = ({ className, ...props }: React.ComponentProps<'table'>) => (
  <table data-slot="table" className={cn('w-full caption-bottom text-sm', className)} {...props} />
)

const TableHeader = ({ className, ...props }: React.ComponentProps<'thead'>) => (
  <thead data-slot="table-header" className={cn('[&_tr]:border-b', className)} {...props} />
)

const TableBody = ({ className, ...props }: React.ComponentProps<'tbody'>) => (
  <tbody
    data-slot="table-body"
    className={cn('[&_tr:last-child]:border-0', className)}
    {...props}
  />
)

const TableFooter = ({ className, ...props }: React.ComponentProps<'tfoot'>) => (
  <tfoot
    data-slot="table-footer"
    className={cn('border-t bg-muted/50 font-medium [&>tr]:last:border-b-0', className)}
    {...props}
  />
)

const TableRow = ({ className, ...props }: React.ComponentProps<'tr'>) => (
  <tr
    data-slot="table-row"
    className={cn(
      'border-b transition-colors',
      'hover:bg-muted/50',
      'data-[state=selected]:bg-muted',
      className,
    )}
    {...props}
  />
)

const TableHead = ({ className, ...props }: React.ComponentProps<'th'>) => (
  <th
    data-slot="table-head"
    className={cn(
      'h-10 px-4 text-left align-middle font-medium text-muted-foreground',
      '[&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]',
      className,
    )}
    {...props}
  />
)

const TableCell = ({ className, ...props }: React.ComponentProps<'td'>) => (
  <td
    data-slot="table-cell"
    className={cn(
      'px-4 py-3 align-middle',
      '[&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]',
      className,
    )}
    {...props}
  />
)

const TableCaption = ({ className, ...props }: React.ComponentProps<'caption'>) => (
  <caption
    data-slot="table-caption"
    className={cn('mt-4 text-sm text-muted-foreground', className)}
    {...props}
  />
)

// ─── Sort Icon ────────────────────────────────────────────────────────────────

const SortIcon = ({ direction }: { direction: SortDirection }) => {
  if (direction === 'asc') return <ArrowUp size={12} className="shrink-0" />
  if (direction === 'desc') return <ArrowDown size={12} className="shrink-0" />
  return <ArrowsDownUp size={12} className="shrink-0 opacity-40" />
}

// ─── Empty State ─────────────────────────────────────────────────────────────

const TableEmpty = ({ message = 'No data available.' }: { message?: string }) => (
  <TableRow>
    <TableCell colSpan={999} className="h-24 text-center text-muted-foreground">
      {message}
    </TableCell>
  </TableRow>
)

// ─── Loading State ────────────────────────────────────────────────────────────

const TableLoading = ({ columns }: { columns: number }) => (
  <>
    {Array.from({ length: 5 }).map((_, i) => (
      <TableRow key={i}>
        {Array.from({ length: columns }).map((_, j) => (
          <TableCell key={j}>
            <div className="h-4 rounded-md bg-muted animate-pulse" />
          </TableCell>
        ))}
      </TableRow>
    ))}
  </>
)

// ─── Table ────────────────────────────────────────────────────────────────────

const Table = <T,>({
  columns,
  data,
  keyExtractor,
  sortKey,
  sortDirection,
  onSort,
  onRowClick,
  isLoading,
  emptyMessage,
  caption,
  className,
  variant = 'default',
  stickyHeader = false,
}: TableProps<T>) => {
  const alignClass = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
  }

  return (
    <div className="w-full overflow-auto rounded-xl border">
      <TableRoot className={cn(tableVariants({ variant }), className)}>
        {caption && <TableCaption>{caption}</TableCaption>}

        <TableHeader className={cn(stickyHeader && 'sticky top-0 bg-card z-10')}>
          <TableRow className="hover:bg-transparent">
            {columns.map((col) => (
              <TableHead
                key={String(col.key)}
                className={cn(
                  col.align && alignClass[col.align],
                  col.sortable && 'cursor-pointer select-none',
                  col.className,
                )}
                onClick={() => col.sortable && onSort?.(String(col.key))}
              >
                <div
                  className={cn(
                    'flex items-center gap-1.5',
                    col.align === 'center' && 'justify-center',
                    col.align === 'right' && 'justify-end',
                  )}
                >
                  {col.label}
                  {col.sortable && (
                    <SortIcon
                      direction={sortKey === String(col.key) ? (sortDirection ?? null) : null}
                    />
                  )}
                </div>
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>

        <TableBody>
          {isLoading ? (
            <TableLoading columns={columns.length} />
          ) : data.length === 0 ? (
            <TableEmpty message={emptyMessage} />
          ) : (
            data.map((row) => (
              <TableRow
                key={keyExtractor(row)}
                onClick={() => onRowClick?.(row)}
                className={cn(onRowClick && 'cursor-pointer')}
              >
                {columns.map((col) => (
                  <TableCell
                    key={String(col.key)}
                    className={cn(col.align && alignClass[col.align], col.className)}
                  >
                    {col.render
                      ? col.render(row[col.key as keyof T], row)
                      : String(row[col.key as keyof T] ?? '')}
                  </TableCell>
                ))}
              </TableRow>
            ))
          )}
        </TableBody>
      </TableRoot>
    </div>
  )
}

export {
  Table,
  TableRoot,
  TableHeader,
  TableBody,
  TableFooter,
  TableRow,
  TableHead,
  TableCell,
  TableCaption,
}
