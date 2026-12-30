// src/components/atoms/Progress/Progress.tsx
import * as React from 'react'
import * as ProgressPrimitive from '@radix-ui/react-progress'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/utils/styles'

// ─── Variants ────────────────────────────────────────────────────────────────

const progressVariants = cva('relative overflow-hidden rounded-full bg-muted', {
  variants: {
    size: {
      xs: 'h-1',
      sm: 'h-2',
      md: 'h-3',
      lg: 'h-4',
      xl: 'h-5',
    },
  },
  defaultVariants: { size: 'sm' },
})

const indicatorVariants = cva(
  'h-full w-full flex-1 transition-all duration-500 ease-in-out rounded-full',
  {
    variants: {
      variant: {
        default: 'bg-primary',
        success: 'bg-green-500',
        warning: 'bg-yellow-500',
        danger: 'bg-destructive',
        brand: 'bg-brand-1',
        gradient: 'bg-gradient-to-r from-brand-4 to-brand-1',
      },
    },
    defaultVariants: { variant: 'default' },
  },
)

// ─── Types ───────────────────────────────────────────────────────────────────

type ProgressProps = VariantProps<typeof progressVariants> &
  VariantProps<typeof indicatorVariants> & {
    value?: number // 0-100
    max?: number
    label?: string
    showValue?: boolean
    className?: string
    indicatorClassName?: string
  }

// ─── Progress ────────────────────────────────────────────────────────────────

const Progress = ({
  value = 0,
  max = 100,
  label,
  showValue = false,
  size = 'sm',
  variant = 'default',
  className,
  indicatorClassName,
}: ProgressProps) => {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100)

  return (
    <div className="flex flex-col gap-1.5 w-full">
      {(label || showValue) && (
        <div className="flex items-center justify-between">
          {label && <span className="text-sm font-medium text-foreground">{label}</span>}
          {showValue && (
            <span className="text-xs text-muted-foreground tabular-nums">
              {Math.round(percentage)}%
            </span>
          )}
        </div>
      )}

      <ProgressPrimitive.Root
        data-slot="progress"
        value={value}
        max={max}
        className={cn(progressVariants({ size }), className)}
      >
        <ProgressPrimitive.Indicator
          data-slot="progress-indicator"
          className={cn(indicatorVariants({ variant }), indicatorClassName)}
          style={{ transform: `translateX(-${100 - percentage}%)` }}
        />
      </ProgressPrimitive.Root>
    </div>
  )
}

// ─── Progress Steps ───────────────────────────────────────────────────────────

type ProgressStep = {
  label: string
  description?: string
}

type ProgressStepsProps = {
  steps: ProgressStep[]
  currentStep: number // 0-indexed
  variant?: VariantProps<typeof indicatorVariants>['variant']
  className?: string
}

const ProgressSteps = ({
  steps,
  currentStep,
  variant = 'default',
  className,
}: ProgressStepsProps) => {
  return (
    <div className={cn('flex flex-col gap-4', className)}>
      {/* Bar */}
      <Progress value={currentStep} max={steps.length - 1} variant={variant} size="sm" />

      {/* Steps */}
      <div className="flex justify-between">
        {steps.map((step, index) => {
          const isCompleted = index < currentStep
          const isActive = index === currentStep

          return (
            <div key={index} className="flex flex-col items-center gap-1">
              <div
                className={cn(
                  'size-6 rounded-full flex items-center justify-center text-xs font-medium transition-colors',
                  isCompleted && 'bg-primary text-primary-foreground',
                  isActive && 'bg-primary text-primary-foreground ring-4 ring-primary/20',
                  !isCompleted && !isActive && 'bg-muted text-muted-foreground',
                )}
              >
                {isCompleted ? '✓' : index + 1}
              </div>
              <span
                className={cn(
                  'text-xs text-center max-w-16',
                  isActive ? 'text-foreground font-medium' : 'text-muted-foreground',
                )}
              >
                {step.label}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export { Progress, ProgressSteps }
