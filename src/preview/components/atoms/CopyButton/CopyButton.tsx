'use client'

import { useState } from 'react'
import Icon from '@/preview/components/atoms/Icon'
import { cn } from '@/utils/styles'

const CopyButton = ({ value, className }: { value: string; className?: string }) => {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // The Clipboard API needs a secure context. Nothing useful to show here.
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? 'Copied' : 'Copy code'}
      className={cn(
        'flex items-center gap-1.5 rounded-xs p-2',
        'font-primary font-bold text-[12px] uppercase tracking-[0.1em]',
        'bg-neutral-900/30 dark:bg-black',
        'text-neutral-200 dark:text-white',
        'cursor-pointer transition-all duration-200 ease-in-out',
        'hover:text-primary-600 dark:hover:text-extra-100',
        className,
      )}
    >
      <Icon name={copied ? 'Checks' : 'Copy'} size={18} weight="bold" />
    </button>
  )
}

export default CopyButton
