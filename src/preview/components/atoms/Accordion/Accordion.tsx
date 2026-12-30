'use client'
import * as React from 'react'
import * as AccordionPrimitive from '@radix-ui/react-accordion'
import { CaretDown } from '@phosphor-icons/react'
import { cn } from '@/utils/styles'

// ─── Types ───────────────────────────────────────────────────────────────────

type AccordionItem = {
  value: string
  trigger: React.ReactNode
  content: React.ReactNode
  disabled?: boolean
}

type AccordionProps = {
  items: AccordionItem[]
  className?: string
  itemClassName?: string
  triggerClassName?: string
  contentClassName?: string
} & (
  | {
      type: 'single'
      defaultValue?: string
      collapsible?: boolean
    }
  | {
      type: 'multiple'
      defaultValue?: string[]
    }
)

// ─── Sub-components ───────────────────────────────────────────────────────────

const AccordionItem = ({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item>) => (
  <AccordionPrimitive.Item
    data-slot="accordion-item"
    className={cn('border-b last:border-b-0', className)}
    {...props}
  />
)

const AccordionTrigger = ({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger>) => (
  <AccordionPrimitive.Header className="flex cursor-pointer">
    <AccordionPrimitive.Trigger
      data-slot="accordion-trigger"
      className={cn(
        'flex flex-1 items-center justify-between gap-4 py-3 text-sm font-medium text-left',
        'transition-all outline-none cursor-pointer',
        'hover:text-black dark:hover:text-white',
        'focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring/50 rounded-sm',
        'disabled:pointer-events-none disabled:opacity-50',
        '[&[data-state=open]>svg]:rotate-180',
        className,
      )}
      {...props}
    >
      {children}
      <CaretDown
        size={22}
        className="text-black dark:text-extra-100 shrink-0 transition-transform duration-200 cursor-pointer"
      />
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>
)

const AccordionContent = ({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) => (
  <AccordionPrimitive.Content
    data-slot="accordion-content"
    className={cn(
      'overflow-hidden text-sm',
      'data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down',
      className,
    )}
    {...props}
  >
    <div className="pt-0 pb-4">{children}</div>
  </AccordionPrimitive.Content>
)

// ─── Accordion ───────────────────────────────────────────────────────────────

const Accordion = ({
  items,
  className,
  itemClassName,
  triggerClassName,
  contentClassName,
  ...props
}: AccordionProps) => (
  <AccordionPrimitive.Root
    data-slot="accordion"
    className={cn('w-full cursor-pointer', className)}
    {...(props as any)}
  >
    {items.map((item) => (
      <AccordionItem
        key={item.value}
        value={item.value}
        disabled={item.disabled}
        className={itemClassName}
      >
        <AccordionTrigger className={triggerClassName}>{item.trigger}</AccordionTrigger>
        <AccordionContent className={contentClassName}>{item.content}</AccordionContent>
      </AccordionItem>
    ))}
  </AccordionPrimitive.Root>
)

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
