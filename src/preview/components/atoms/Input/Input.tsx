import * as React from 'react'
import { useFormContext, type RegisterOptions } from 'react-hook-form'
import { cn } from '@/utils/styles'
import type { Icon as PhosphorIconType } from '@phosphor-icons/react'
import Icon from '@/preview/components/atoms/Icon'

type InputProps = React.ComponentProps<'input'> & {
  label?: string
  description?: string
  iconClassName?: string
  name: string
  rules?: RegisterOptions
  icon?: PhosphorIconType['name']
}

const Input = ({
  className,
  label,
  description,
  name,
  rules,
  id,
  icon,
  iconClassName,
  ...props
}: InputProps) => {
  const inputId = id ?? name

  const formContext = useFormContext()
  const isInForm = !!formContext

  const registration = isInForm ? formContext.register(name, rules) : {}
  const error = isInForm ? formContext.formState.errors[name] : undefined
  return (
    <div className="flex flex-col gap-3">
      {label && (
        <label
          htmlFor={inputId}
          className="text-size-2 md:text-size-3 lg:text-size-4 font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 font-secondary tracking-[0.04em]"
        >
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {icon && (
          <Icon
            name={icon}
            size={16}
            className={cn(
              'absolute left-3 text-neutral-500 dark:text-neutral-800 pointer-events-none shrink-0 z-20',
              iconClassName,
            )}
          />
        )}
        <input
          id={inputId}
          data-slot="input"
          aria-invalid={!!error}
          className={cn(
            'border-neutral-900/80 dark:border-neutral-500 bg-white/5 dark:bg-neutral-200/5 text-black dark:text-white placeholder:text-neutral-500 text-size-3 pshadow-xs dark:placeholder:text-neutral-800',
            'flex h-11 w-full border px-4 py-1 text-md',
            'transition-colors outline-none',
            'focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring/50 dark:focus-visible:ring-white',
            'disabled:cursor-not-allowed disabled:opacity-50',
            'aria-invalid:border-destructive aria-invalid:ring-1 aria-invalid:ring-destructive/20',
            icon && 'pl-9',
            className,
          )}
          {...registration}
          {...props}
        />
      </div>
      {description && !error && <p className="text-muted-foreground text-xs">{description}</p>}
      {error && <p className="text-destructive text-xs">{error.message as string}</p>}
    </div>
  )
}

export default Input
