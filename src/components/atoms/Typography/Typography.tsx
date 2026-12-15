import { cn } from '@/utils/styles'

export type TypographyVariantType =
  | 'label1'
  | 'label2'
  | 'label3'
  | 'label4'
  | 'label5'
  | 'label6'
  | 'link1'
  | 'span'
  | 'p'

interface TypographyProps {
  text?: string
  isRawHtml?: boolean
  htmlTag?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'span' | 'p'
  className?: string
  variant?: TypographyVariantType
  children?: React.ReactNode
}
const defaultTagMap: Record<string, TypographyProps['htmlTag']> = {
  label1: 'h1',
  label2: 'h2',
  label3: 'h3',
  label4: 'h4',
  label5: 'h5',
  label6: 'h6',
  p: 'p',
  span: 'span',
}

const Typography = ({
  text,
  className,
  isRawHtml = false,
  htmlTag,
  variant = 'p',
  children,
}: TypographyProps) => {
  if (!text) return null

  const Tag = htmlTag || defaultTagMap[variant] || 'p'
  const commonClass = 'w-fit'
  const variants = {
    label1: [
      'text-size-8 md:text-size-9 lg:text-size-11 xl:text-size-12',
      'leading-1 md:leading-14 lg:leading-15 xl:leading-20',
    ].join(' '),
    label2: [
      'text-size-7 md:text-size-8 lg:text-size-10 xl:text-size-11',
      'leading-10 lg:leading-2',
    ].join(' '),
    label3: ['text-size-5 sm:text-size-6 md:text-size-7', 'leading-4'].join(' '),
    label4: ['text-size-3 md:text-size-4 lg:text-size-5', 'leading-6'].join(' '),
    label5: [
      'text-size-2 sm:text-size-3 md:text-size-3 lg:text-size-3 xl:text-size-3',
      'leading-6 lg:leading-5',
    ].join(' '),
    label6: ['text-size-2 sm:text-size-3 lg:text-size-3', 'leading-5 lg:leading-6'].join(' '),
    link1: ['text-size-2 lg:text-[15px] xl:text-size-3', 'leading-5 lg:leading-6'].join(' '),
    p: ['text-size-2 md:text-size-3 lg:text-size-4 xl:text-size-5', 'leading-5 md:leading-6'].join(
      ' ',
    ),
    span: ['text-[10px] sm:text-size-1 sm:text-md', 'leading-3 sm:leading-5'].join(' '),
  }

  const currentVariant = variants[variant] || variants.p

  if (isRawHtml) {
    return (
      <Tag
        className={cn(commonClass, currentVariant, className)}
        dangerouslySetInnerHTML={{ __html: text }}
      />
    )
  }

  return (
    <Tag className={cn(commonClass, currentVariant, className)}>
      {text}
      {children}
    </Tag>
  )
}

export default Typography
