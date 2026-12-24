import { clsx, type ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-size': [
        'text-size-1',
        'text-size-2',
        'text-size-3',
        'text-size-4',
        'text-size-5',
        'text-size-6',
        'text-size-7',
        'text-size-8',
        'text-size-9',
        'text-size-10',
        'text-size-11',
        'text-size-12',
      ],
      leading: [
        'leading-2',
        'leading-3',
        'leading-4',
        'leading-5',
        'leading-6',
        'leading-7',
        'leading-8',
        'leading-9',
        'leading-10',
        'leading-12',
        'leading-14',
        'leading-16',
      ],
    },
  },
})

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs))
