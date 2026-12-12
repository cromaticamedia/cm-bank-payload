import path from 'path'
import { fileURLToPath } from 'url'
import type { CollectionConfig } from 'payload'
import { isAdmin, isDeveloper } from '@/hooks/useAuth'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const sanitizeFilename = (name: string): string => {
  const ext = path.extname(name)
  const base = path.basename(name, ext)
  const sanitized = base
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
  return `${sanitized}${ext.toLowerCase()}`
}

const WEBP_OPTIONS = {
  quality: 90,
  alphaQuality: 100,
  smartSubsample: true,
  nearLossless: true,
  effort: 5,
}

const Media: CollectionConfig = {
  slug: 'media',
  access: {
    read: () => true,
    create: (args) => isAdmin(args) || isDeveloper(args),
    update: (args) => isAdmin(args) || isDeveloper(args),
    delete: isAdmin,
  },
  folders: true,
  labels: {
    singular: {
      en: 'Media file',
      es: 'Archivo',
    },
    plural: {
      en: 'Media Files',
      es: 'Archivos',
    },
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
      localized: false,
      admin: {
        description: {
          en: "Text to show in case there's an error rendering the image.",
          es: 'Texto a mostrar en caso haya un error mostrando la imagen.',
        },
        placeholder: {
          en: 'image-user-one',
          es: 'imagen-usuario-uno',
        },
      },
      label: { en: 'Fallback Text', es: 'Texto preventivo.' },
    },
  ],
  upload: {
    staticDir: path.resolve(dirname, '../../public/media'),
    adminThumbnail: 'thumbnail',
    focalPoint: true,
    mimeTypes: ['image/*', 'video/*'],
    formatOptions: {
      format: 'webp',
      options: WEBP_OPTIONS,
    },

    imageSizes: [
      { name: 'thumbnail', width: 300, formatOptions: { format: 'webp', options: WEBP_OPTIONS } },
      {
        name: 'square',
        width: 500,
        height: 500,
        formatOptions: { format: 'webp', options: WEBP_OPTIONS },
      },
      { name: 'small', width: 600, formatOptions: { format: 'webp', options: WEBP_OPTIONS } },
      { name: 'medium', width: 900, formatOptions: { format: 'webp', options: WEBP_OPTIONS } },
      { name: 'large', width: 1400, formatOptions: { format: 'webp', options: WEBP_OPTIONS } },
      { name: 'xlarge', width: 1920, formatOptions: { format: 'webp', options: WEBP_OPTIONS } },
      { name: 'xxlarge', width: 2560, formatOptions: { format: 'webp', options: WEBP_OPTIONS } },
      {
        name: 'og',
        width: 1200,
        height: 630,
        crop: 'center',
        formatOptions: { format: 'webp', options: WEBP_OPTIONS },
      },
    ],
    handlers: [
      async (req) => {
        if (req.file) {
          req.file.name = sanitizeFilename(req.file.name)
        }
      },
    ],
  },
  hooks: {
    beforeOperation: [
      async ({ args, operation }) => {
        if (operation === 'create' && args.req?.file) {
          args.req.file.name = sanitizeFilename(args.req.file.name)
        }
        return args
      },
    ],
  },
}

export default Media
