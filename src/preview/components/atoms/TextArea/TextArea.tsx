// src/components/atoms/Textarea/Textarea.tsx
import * as React from 'react'
import { useFormContext, type RegisterOptions } from 'react-hook-form'
import { cn } from '@/utils/styles'

type TextareaProps = React.ComponentProps<'textarea'> & {
  label?: string
  description?: string
  name: string
  rules?: RegisterOptions
}

const TextArea = ({ className, label, description, name, rules, id, ...props }: TextareaProps) => {
  const textareaId = id ?? name

  const formContext = useFormContext()
  const isInForm = !!formContext

  const registration = isInForm ? formContext.register(name, rules) : {}
  const error = isInForm ? formContext.formState.errors[name] : undefined

  return (
    <div className="flex flex-col gap-4">
      {label && (
        <label
          htmlFor={textareaId}
          className="text-size-2 md:text-size-3 lg:text-size-4 font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 font-secondary tracking-[0.04em]"
        >
          {label}
        </label>
      )}
      <textarea
        id={textareaId}
        data-slot="textarea"
        aria-invalid={!!error}
        className={cn(
          'border-input bg-white dark:bg-neutral-200/20 text-black dark:text-white placeholder:text-neutral-800',
          'flex min-h-[80px] w-full border px-3 py-2 text-md',
          'transition-colors outline-none resize-y',
          'focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring/50',
          'disabled:cursor-not-allowed disabled:opacity-50',
          'aria-invalid:border-destructive aria-invalid:ring-1 aria-invalid:ring-destructive/20',
          className,
        )}
        {...registration}
        {...props}
      />
      {description && !error && <p className="text-muted-foreground text-xs">{description}</p>}
      {error && <p className="text-destructive text-xs">{error.message as string}</p>}
    </div>
  )
}

export default TextArea
