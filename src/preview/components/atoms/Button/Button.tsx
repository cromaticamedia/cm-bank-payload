'use client'

import type { Icon as PhosphorIconType } from '@phosphor-icons/react'
import { cva, type VariantProps } from 'class-variance-authority'
import Typography from '@/preview/components/atoms/Typography'
import Icon from '@/preview/components/atoms/Icon'
import { getTypoSize } from './utils'
import { cn } from '@/utils/styles'
import * as React from 'react'

const iconVariants = cva(
  'cursor-pointer transition-colors duration-200 ease-in-out outline-none focus:outline-none',
  {
    variants: {
      iconSize: {
        sm: 'text-[32px]',
        md: 'text-[36px]',
        lg: 'text-[48px]',
      },
      iconVariant: {
        none: 'bg-none',
        primary: 'hover:text-secondary-600 hover:dark:text-extra-100',
        secondary: '',
        outlined: '',
        link: '',
      },
    },
    defaultVariants: {
      iconVariant: 'none',
      iconSize: 'md',
    },
  },
)

const buttonVariants = cva(
  'cursor-pointer flex flex-row items-center gap-2 transition-colors duration-300 ease-in-out outline-none focus:outline-none flex',
  {
    variants: {
      size: {
        link: 'p-2 px-2 md:w-fit lg:px-3 gap-2 ',
        sm: 'p-2 px-2 md:w-fit lg:px-4 gap-2 ',
        md: 'p-2 md:p-2 md:px-4 gap-2',
        lg: 'p-3 md:p-5 gap-3',
      },
      variant: {
        primary: [
          'xl:py-4 xl:px-4',
          'relative text-white',
          'bg-gradient-to-l from-primary-200 to-primary-600',
          'before:absolute before:inset-0 before:bg-primary-600',
          'before:opacity-0 before:transition-opacity before:duration-500 before:ease-in-out',
          'hover:before:opacity-100',
          '[&>*]:relative [&>*]:z-10',
        ].join(' '),
        secondary: '',
        outlined: [
          'xl:py-4 xl:px-4',
          'ring-2 ring-inset ring-black dark:ring-white',
          'backdrop-blur-xs',
          'hover:bg-neutral-100 hover:text-white',
          'dark:hover:bg-white dark:hover:text-black',
        ].join(' '),
        link: [
          'px-0 lg:px-0',
          'relative w-auto gap-0',
          'p-0 md:p-0 pb-1 lg:pb-[3px]',
          'font-secondary uppercase',
          'hover:text-primary-600 dark:hover:text-extra-100',
          'after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-current',
          'after:transition-all after:duration-300 hover:after:w-full',
        ].join(' '),
        clean: [
          'relative w-fit justify-between text-start',
          'px-0 lg:px-0',
          'hover:text-secondary-600 dark:hover:text-extra-100 hover:font-bold',
          'after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-current',
          'after:transition-all after:duration-300 hover:after:w-full',
        ].join(' '),
      },
    },
    defaultVariants: {
      size: 'md',
      variant: 'primary',
    },
  },
)

const buttonIconVariants = cva('shrink-0 transition-colors duration-300 ease-in-out', {
  variants: {
    size: {
      link: 'text-[20px] lg:text-[24px]',
      sm: 'text-[20px] lg:text-[24px]',
      md: 'text-[24px] lg:text-[32px]',
      lg: 'text-[48px]',
    },
    variant: {
      primary: '',
      secondary: '',
      outlined: '',
      link: '',
      clean: '',
    },
  },
  defaultVariants: {
    size: 'md',
    variant: 'primary',
  },
})

// Buttons (Label + Icon or just Label)
type ButtonSizes = VariantProps<typeof buttonVariants>['size']
type ButtonVariants = VariantProps<typeof buttonVariants>['variant']

// Icons (Just Icon)
type IconVariants = VariantProps<typeof iconVariants>['iconVariant']
type IconSizes = VariantProps<typeof iconVariants>['iconSize']

interface ButtonProps {
  text?: string
  textClassName?: string
  icon?: PhosphorIconType['name']
  iconWeight?: 'thin' | 'light' | 'regular' | 'bold' | 'fill' | 'duotone'
  iconRightSide?: boolean
  iconSize?: IconSizes
  iconVariant?: IconVariants
  isIcon?: boolean
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void
}

function Button({
  text,
  textClassName,
  icon,
  iconWeight,
  iconRightSide,
  className,
  variant,
  size,
  iconSize,
  iconVariant,
  isIcon = false,
  onClick,
  ...props
}: React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> &
  VariantProps<typeof iconVariants> &
  ButtonProps) {
  return (
    <button
      data-slot="button"
      data-variant={variant || iconVariant}
      data-size={size || iconSize}
      onClick={onClick}
      className={cn(
        isIcon && 'p-1 lg:p-1',
        isIcon ? iconVariants({ iconVariant, iconSize }) : buttonVariants({ size, variant }),
        className,
        iconRightSide && 'pl-4 pr-3 lg:pr-2.5',
        icon && !iconRightSide && 'pr-4 lg:pr-5',
        icon && !iconRightSide && size === 'md' && 'pr-4 lg:pr-6 xl:pr-6.5',
        variant === 'clean' && 'pr-0 lg:pr-0 xl:pr-0',
      )}
      {...props}
    >
      {!isIcon && icon && !iconRightSide && (
        <Icon
          className={cn(buttonIconVariants({ size, variant }))}
          name={icon as PhosphorIconType['name']}
          weight={iconWeight}
        />
      )}
      {text && (
        <Typography
          variant={getTypoSize(size as string)}
          text={text}
          isRawHtml
          htmlTag="p"
          className={cn('', textClassName)}
        />
      )}
      {!isIcon && icon && iconRightSide && (
        <Icon
          className={cn(buttonIconVariants({ size, variant }))}
          name={icon as PhosphorIconType['name']}
          weight={iconWeight}
        />
      )}
      {isIcon && icon && (
        <Icon
          className={cn(isIcon ? iconVariants({ iconVariant, iconSize }) : '')}
          name={icon as PhosphorIconType['name']}
          weight={iconWeight}
        />
      )}
    </button>
  )
}

export {
  Button,
  buttonVariants,
  type ButtonSizes,
  type ButtonVariants,
  type IconVariants,
  type IconSizes,
}
