import * as React from 'react'
import { cn } from '@/utils/styles'

type CardProps = React.ComponentProps<'div'>
const margins = 'px-[8px] sm:px-3 md:px-4 lg:px-5 w-full'

const Card = ({ className, children, ...props }: CardProps) => {
  return (
    <div
      data-slot="card"
      className={cn(
        'flex flex-col items-start justify-between bg-neutral-200/20 transition-colors duration-200 ease-in-out',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}

const CardHeader = ({ className, ...props }: React.ComponentProps<'div'>) => (
  <div
    data-slot="card-header"
    className={cn(margins, 'flex items-center justify-between pt-3 sm:pt-6', className)}
    {...props}
  />
)

const CardBody = ({ className, ...props }: React.ComponentProps<'div'>) => (
  <div
    data-slot="card-body"
    className={cn(margins, 'flex flex-col gap-4 py-3 ', className)}
    {...props}
  />
)

const CardFooter = ({ className, ...props }: React.ComponentProps<'div'>) => (
  <div
    data-slot="card-footer"
    className={cn(margins, 'flex items-center justify-end gap-2 pb-3 sm:pb-6', className)}
    {...props}
  />
)

export { Card, CardHeader, CardBody, CardFooter }
