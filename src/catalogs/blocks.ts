import type { ChipVariant } from '@/components/atoms/Chip'

export const BLOCKS_PER_PAGE = 8

type Localized = { en: string; es: string }

// --- Categories ----------------------------------------------------------------

export const BLOCK_CATEGORIES = [
  { value: 'hero', label: { en: 'Hero', es: 'Hero' } },
  { value: 'cards', label: { en: 'Cards', es: 'Cards' } },
  { value: 'perks', label: { en: 'Perks / Features', es: 'Beneficios / Features' } },
  { value: 'cta', label: { en: 'CTA', es: 'CTA' } },
  { value: 'testimonials', label: { en: 'Testimonials', es: 'Testimonios' } },
  { value: 'gallery', label: { en: 'Gallery', es: 'Galería' } },
  { value: 'form', label: { en: 'Form', es: 'Formulario' } },
  { value: 'navigation', label: { en: 'Navigation', es: 'Navegación' } },
  { value: 'footer', label: { en: 'Footer', es: 'Footer' } },
  { value: 'other', label: { en: 'Other', es: 'Otro' } },
] as const satisfies readonly { value: string; label: Localized }[]

export type BlockCategory = (typeof BLOCK_CATEGORIES)[number]['value']

// --- Statuses --------------------------------------------------------------------

export const BLOCK_STATUSES = [
  {
    value: 'draft',
    label: { en: 'Draft', es: 'Borrador' },
    description: {
      en: 'In progress, not ready for client projects.',
      es: 'En desarrollo, no listo para proyectos de clientes.',
    },
  },
  {
    value: 'stable',
    label: { en: 'Stable', es: 'Estable' },
    description: {
      en: 'Tested and ready to install.',
      es: 'Probado y listo para instalar.',
    },
  },
  {
    value: 'deprecated',
    label: { en: 'Deprecated', es: 'Obsoleto' },
    description: {
      en: 'Kept for existing projects, do not use in new ones.',
      es: 'Se mantiene por proyectos existentes, no usar en nuevos.',
    },
  },
] as const satisfies readonly { value: string; label: Localized; description: Localized }[]

export const STATUS_VARIANTS: Record<BlockStatus, ChipVariant> = {
  stable: 'success',
  draft: 'warning',
  deprecated: 'danger',
}

export type BlockStatus = (typeof BLOCK_STATUSES)[number]['value']

export const DEFAULT_BLOCK_STATUS: BlockStatus = 'draft'

/** Statuses visible in the bank frontend. */
export const PUBLIC_BLOCK_STATUSES: BlockStatus[] = ['stable', 'draft', 'deprecated']

// --- Helpers ---------------------------------------------------------------------

/** Maps a catalog into Payload select options (mutable copies, localized labels). */
export const toSelectOptions = <T extends readonly { value: string; label: Localized }[]>(
  items: T,
) => items.map(({ value, label }) => ({ value, label: { ...label } }))

/** Builds the status field description from the catalog, one line per status. */
export const buildStatusDescription = (locale: keyof Localized) =>
  BLOCK_STATUSES.map((s) => `${s.label[locale]}: ${s.description[locale]}`).join(' ')
