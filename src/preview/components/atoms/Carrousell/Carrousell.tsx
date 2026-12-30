'use client'

import * as React from 'react'
import useEmblaCarousel, { type UseEmblaCarouselType } from 'embla-carousel-react'
import { ArrowLeft, ArrowRight } from '@phosphor-icons/react'
import { cn } from '@/utils/styles'
import { Button } from '@/preview/components/atoms/Button'

// ─── Types ───────────────────────────────────────────────────────────────────

type CarouselApi = UseEmblaCarouselType[1]
type UseCarouselParameters = Parameters<typeof useEmblaCarousel>
type CarouselOptions = UseCarouselParameters[0]

type CarouselContextProps = {
  carouselRef: ReturnType<typeof useEmblaCarousel>[0]
  api: CarouselApi
  canScrollPrev: boolean
  canScrollNext: boolean
  scrollPrev: () => void
  scrollNext: () => void
  selectedIndex: number
  scrollSnapList: number[]
  scrollTo: (index: number) => void
}

type CarouselProps = React.ComponentProps<'div'> & {
  options?: CarouselOptions
  orientation?: 'horizontal' | 'vertical'
  setApi?: (api: CarouselApi) => void
}

// ─── Context ─────────────────────────────────────────────────────────────────

const CarouselContext = React.createContext<CarouselContextProps | null>(null)

const useCarousel = () => {
  const context = React.useContext(CarouselContext)
  if (!context) throw new Error('useCarousel must be used within a <Carousel />')
  return context
}

// ─── Carousel ────────────────────────────────────────────────────────────────

const Carousel = ({
  options,
  orientation = 'horizontal',
  setApi,
  className,
  children,
  ...props
}: CarouselProps) => {
  const [carouselRef, api] = useEmblaCarousel({
    ...options,
    axis: orientation === 'horizontal' ? 'x' : 'y',
  })

  const [canScrollPrev, setCanScrollPrev] = React.useState(false)
  const [canScrollNext, setCanScrollNext] = React.useState(false)
  const [selectedIndex, setSelectedIndex] = React.useState(0)
  const [scrollSnapList, setScrollSnapList] = React.useState<number[]>([])

  const onSelect = React.useCallback((api: CarouselApi) => {
    if (!api) return
    setCanScrollPrev(api.canScrollPrev())
    setCanScrollNext(api.canScrollNext())
    setSelectedIndex(api.selectedScrollSnap())
    setScrollSnapList(api.scrollSnapList())
  }, [])

  React.useEffect(() => {
    if (!api) return
    setApi?.(api)
    onSelect(api)
    api.on('reInit', onSelect)
    api.on('select', onSelect)
    return () => {
      api.off('select', onSelect)
    }
  }, [api, onSelect, setApi])

  const scrollPrev = React.useCallback(() => api?.scrollPrev(), [api])
  const scrollNext = React.useCallback(() => api?.scrollNext(), [api])
  const scrollTo = React.useCallback((index: number) => api?.scrollTo(index), [api])

  return (
    <CarouselContext.Provider
      value={{
        carouselRef,
        api,
        canScrollPrev,
        canScrollNext,
        scrollPrev,
        scrollNext,
        selectedIndex,
        scrollSnapList,
        scrollTo,
      }}
    >
      <div
        data-slot="carousel"
        className={cn('relative', className)}
        role="region"
        aria-roledescription="carousel"
        {...props}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  )
}

// ─── Carousel Content ─────────────────────────────────────────────────────────

const CarouselContent = ({ className, ...props }: React.ComponentProps<'div'>) => {
  const { carouselRef } = useCarousel()

  return (
    <div ref={carouselRef} className="overflow-hidden">
      <div data-slot="carousel-content" className={cn('flex', className)} {...props} />
    </div>
  )
}

// ─── Carousel Item ────────────────────────────────────────────────────────────

const CarouselItem = ({ className, ...props }: React.ComponentProps<'div'>) => (
  <div
    data-slot="carousel-item"
    role="group"
    aria-roledescription="slide"
    className={cn('min-w-0 shrink-0 grow-0 basis-full', className)}
    {...props}
  />
)

// ─── Carousel Previous ────────────────────────────────────────────────────────

const CarouselPrevious = ({ className, ...props }: React.ComponentProps<typeof Button>) => {
  const { canScrollPrev, scrollPrev } = useCarousel()

  return (
    <Button
      data-slot="carousel-previous"
      className={cn('absolute left-4 top-1/2 -translate-y-1/2 rounded-full', className)}
      disabled={!canScrollPrev}
      onClick={scrollPrev}
      {...props}
    >
      <ArrowLeft />
      <span className="sr-only">Previous slide</span>
    </Button>
  )
}

// ─── Carousel Next ────────────────────────────────────────────────────────────

const CarouselNext = ({ className, ...props }: React.ComponentProps<typeof Button>) => {
  const { canScrollNext, scrollNext } = useCarousel()

  return (
    <Button
      data-slot="carousel-next"
      className={cn('absolute right-4 top-1/2 -translate-y-1/2 rounded-full', className)}
      disabled={!canScrollNext}
      onClick={scrollNext}
      {...props}
    >
      <ArrowRight />
      <span className="sr-only">Next slide</span>
    </Button>
  )
}

// ─── Carousel Dots ────────────────────────────────────────────────────────────

const CarouselDots = ({ className }: { className?: string }) => {
  const { scrollSnapList, selectedIndex, scrollTo } = useCarousel()

  if (scrollSnapList.length <= 1) return null

  return (
    <div
      data-slot="carousel-dots"
      className={cn('flex items-center justify-center gap-2 pt-4', className)}
    >
      {scrollSnapList.map((_, index) => (
        <button
          key={index}
          onClick={() => scrollTo(index)}
          className={cn(
            'h-2 rounded-full transition-all',
            selectedIndex === index
              ? 'w-6 bg-primary'
              : 'w-2 bg-muted-foreground/30 hover:bg-muted-foreground/60',
          )}
          aria-label={`Go to slide ${index + 1}`}
        />
      ))}
    </div>
  )
}

export {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  CarouselDots,
  useCarousel,
  type CarouselApi,
}
