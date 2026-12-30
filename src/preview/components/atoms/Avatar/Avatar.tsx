import * as AvatarPrimitive from '@radix-ui/react-avatar'
import { cva, type VariantProps } from 'class-variance-authority'
import { User } from '@phosphor-icons/react/dist/ssr'
import { cn } from '@/utils/styles'

// ─── Variants ────────────────────────────────────────────────────────────────

const avatarVariants = cva('relative flex shrink-0 overflow-hidden', {
  variants: {
    size: {
      xs: 'size-6',
      sm: 'size-8',
      md: 'size-10',
      lg: 'size-14',
      xl: 'size-20',
      '2xl': 'size-28',
    },
    shape: {
      circle: 'rounded-full',
      square: 'rounded-md',
    },
  },
  defaultVariants: {
    size: 'md',
    shape: 'circle',
  },
})

const fallbackVariants = cva(
  'flex h-full w-full items-center justify-center bg-muted text-muted-foreground font-medium',
  {
    variants: {
      size: {
        xs: 'text-xs',
        sm: 'text-xs',
        md: 'text-sm',
        lg: 'text-base',
        xl: 'text-xl',
        '2xl': 'text-3xl',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
)

// ─── Types ───────────────────────────────────────────────────────────────────

type AvatarProps = VariantProps<typeof avatarVariants> & {
  src?: string | null
  alt?: string
  fallback?: string // initials e.g. "LR"
  className?: string
  status?: 'online' | 'offline' | 'busy' | 'away'
}

// ─── Status dot ──────────────────────────────────────────────────────────────

const statusColors = {
  online: 'bg-green-500',
  offline: 'bg-muted-foreground',
  busy: 'bg-destructive',
  away: 'bg-yellow-500',
}

const statusSizes = {
  xs: 'size-1.5',
  sm: 'size-2',
  md: 'size-2.5',
  lg: 'size-3',
  xl: 'size-3.5',
  '2xl': 'size-4',
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

const getInitials = (name?: string): string => {
  if (!name) return ''
  return name
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0])
    .join('')
    .toUpperCase()
}

// ─── Avatar ──────────────────────────────────────────────────────────────────

const Avatar = ({
  src,
  alt,
  fallback,
  size = 'md',
  shape = 'circle',
  status,
  className,
}: AvatarProps) => {
  const initials = fallback ? getInitials(fallback) : ''

  return (
    <div className="relative inline-flex">
      <AvatarPrimitive.Root
        data-slot="avatar"
        className={cn(avatarVariants({ size, shape }), className)}
      >
        {/* Image */}
        <AvatarPrimitive.Image
          src={src ?? undefined}
          alt={alt ?? fallback ?? ''}
          className="aspect-square h-full w-full object-cover"
        />

        {/* Fallback — initials or icon */}
        <AvatarPrimitive.Fallback className={cn(fallbackVariants({ size }))} delayMs={300}>
          {initials || <User weight="fill" />}
        </AvatarPrimitive.Fallback>
      </AvatarPrimitive.Root>

      {/* Status dot */}
      {status && (
        <span
          className={cn(
            'absolute right-0 bottom-0 rounded-full ring-2 ring-background',
            statusColors[status],
            statusSizes[size ?? 'md'],
          )}
        />
      )}
    </div>
  )
}

// ─── Avatar Group ─────────────────────────────────────────────────────────────

type AvatarGroupProps = {
  avatars: AvatarProps[]
  max?: number
  size?: AvatarProps['size']
  className?: string
}

const AvatarGroup = ({ avatars, max = 4, size = 'md', className }: AvatarGroupProps) => {
  const visible = avatars.slice(0, max)
  const remaining = avatars.length - max

  return (
    <div className={cn('flex items-center', className)}>
      {visible.map((avatar, i) => (
        <div key={i} className="-ml-2 first:ml-0 ring-2 ring-background rounded-full">
          <Avatar {...avatar} size={size} />
        </div>
      ))}
      {remaining > 0 && (
        <div className="-ml-2 ring-2 ring-background rounded-full">
          <div
            className={cn(
              avatarVariants({ size, shape: 'circle' }),
              fallbackVariants({ size }),
              'bg-muted text-muted-foreground text-xs font-medium',
            )}
          >
            +{remaining}
          </div>
        </div>
      )}
    </div>
  )
}

export { Avatar, AvatarGroup }
