import { cn } from '@/utils/styles'
import ProjectConfig from '@/preview/config'

const lineColor = 'bg-neutral-100/30 dark:bg-neutral-400'
const crossColor = 'text-neutral-300 dark:text-neutral-400'

export default function BlockSeparator() {
  return (
    <div className="relative w-full z-20" aria-hidden="true">
      <div className={cn('absolute inset-x-0 top-1/2 h-0.5', lineColor)} />
      <div
        className={cn('mx-auto flex justify-between items-center h-0.5', ProjectConfig.layoutWidth)}
      >
        <span className={cn('text-lg select-none leading-none', crossColor)}>+</span>
        <span className={cn('text-lg select-none leading-none', crossColor)}>+</span>
      </div>
    </div>
  )
}
