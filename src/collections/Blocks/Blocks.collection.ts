import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  CollectionConfig,
  PayloadRequest,
} from 'payload'
import { ValidationError } from 'payload'
import { revalidatePath } from 'next/cache'
import { isAuthenticated, isAdmin, isDeveloper } from '@/hooks/useAuth'
import AuthorField from '@/fields/author'
import ChipsField from '@/fields/ChipsField/ChipsField.field'
import {
  BLOCK_CATEGORIES,
  BLOCK_STATUSES,
  DEFAULT_BLOCK_STATUS,
  buildStatusDescription,
  toSelectOptions,
} from '@/catalogs/blocks'

const revalidateBlocks = (context: Record<string, unknown>) => {
  if (context?.disableRevalidate) return
  try {
    revalidatePath('/[locale]/blocks', 'layout')
  } catch {
    // Outside a Next.js request (seed or migration scripts) there is nothing to revalidate
  }
}

const afterChangeRevalidate: CollectionAfterChangeHook = ({ doc, req }) => {
  revalidateBlocks(req.context)
  return doc
}

const afterDeleteRevalidate: CollectionAfterDeleteHook = ({ doc, req }) => {
  revalidateBlocks(req.context)
  return doc
}

/**
 * Absolute URL of this app as the admin sees it. Payload posts live-preview messages with the
 * preview URL as the target origin, so it cannot be relative.
 */
const getRequestOrigin = (req: PayloadRequest): string => {
  const host = req.headers.get('x-forwarded-host') ?? req.headers.get('host')
  if (host) {
    const proto =
      req.headers.get('x-forwarded-proto')?.split(',')[0]?.trim() ??
      (/^(localhost|127\.0\.0\.1|0\.0\.0\.0)(:\d+)?$/.test(host) ? 'http' : 'https')
    return `${proto}://${host}`
  }
  return process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'
}

const Blocks: CollectionConfig = {
  slug: 'blocks',
  labels: {
    singular: { en: 'Block', es: 'Bloque' },
    plural: { en: 'Blocks', es: 'Bloques' },
  },
  admin: {
    useAsTitle: 'slug',
    description: {
      en: 'Reusable blocks for Cromatica projects. Each block holds its Payload schema, its React component and the metadata the CLI needs to install it.',
      es: 'Bloques reutilizables para los proyectos de Cromatica. Cada bloque guarda su schema de Payload, su componente React y la metadata que el CLI necesita para instalarlo.',
    },
    defaultColumns: ['label', 'slug', 'category', 'status', 'createdAt'],
    listSearchableFields: ['slug', 'label'],
    livePreview: {
      // Renders the stored Component.tsx with the mock JSON, updating as the form changes.
      url: ({ data, req }) =>
        data?.id
          ? `${getRequestOrigin(req)}/block-preview/${data.id}?locale=${req.locale ?? 'en'}`
          : null,
      breakpoints: [
        { label: 'Mobile', name: 'mobile', width: 375, height: 667 },
        { label: 'Tablet', name: 'tablet', width: 768, height: 1024 },
        { label: 'Desktop', name: 'desktop', width: 1440, height: 900 },
      ],
    },
    components: {
      edit: {
        beforeDocumentControls: [{ path: '@/components/payload/ViewInBankBtn#default' }],
      },
    },
  },
  versions: { maxPerDoc: 20 },
  access: {
    read: () => true,
    create: (args) => isAdmin(args) || isDeveloper(args),
    update: (args) => isAdmin(args) || isDeveloper(args),
    delete: isAdmin,
  },
  hooks: {
    beforeValidate: [
      async ({ data }) => {
        if (!data?.files?.blockTs || !data?.slug) return data

        const blockTs = data.files.blockTs as string
        const slugField = data.slug as string

        const slugMatch = blockTs.match(/slug:\s*['"`]([^'"`]+)['"`]/)

        if (!slugMatch) {
          throw new ValidationError({
            errors: [
              {
                message: `The block.ts code must contain a slug field, e.g: slug: '${slugField}'`,
                path: 'files.blockTs',
              },
            ],
          })
        }

        const codeSlug = slugMatch[1]

        if (codeSlug !== slugField) {
          throw new ValidationError({
            errors: [
              {
                message: `Slug mismatch: the slug field is "${slugField}" but the slug inside block.ts is "${codeSlug}". They must match exactly.`,
                path: 'files.blockTs',
              },
            ],
          })
        }

        return data
      },
    ],
    afterChange: [afterChangeRevalidate],
    afterDelete: [afterDeleteRevalidate],
  },
  fields: [
    // --- Block identity ---
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      label: { en: 'Slug', es: 'Slug' },
      admin: {
        description: {
          en: 'Unique identifier, converted to kebab-case automatically (e.g. hero-split, perks-grid). It must match the slug declared inside block.ts and it is the name used in "npx cromatica-cli add block <slug>".',
          es: 'Identificador único, se convierte a kebab-case automáticamente (ej. hero-split, perks-grid). Debe coincidir con el slug declarado dentro de block.ts y es el nombre que se usa en "npx cromatica-cli add block <slug>".',
        },
      },
      hooks: {
        beforeValidate: [
          ({ value }) =>
            value
              ?.toLowerCase()
              .trim()
              .replace(/([a-z])([A-Z])/g, '$1-$2')
              .replace(/[\s_]+/g, '-')
              .replace(/[^a-z0-9-]/g, '')
              .replace(/-+/g, '-')
              .replace(/^-|-$/g, ''),
        ],
      },
    },
    {
      name: 'label',
      type: 'text',
      required: true,
      localized: true,
      label: { en: 'Name', es: 'Nombre' },
      admin: {
        description: {
          en: 'Human-readable name shown on the block cards in the bank (e.g. Travel Cards, Hero Split).',
          es: 'Nombre legible que se muestra en las cards del bank (ej. Travel Cards, Hero Split).',
        },
      },
    },
    {
      name: 'description',
      type: 'textarea',
      localized: true,
      label: { en: 'Description', es: 'Descripción' },
      admin: {
        description: {
          en: 'What the block renders and when to use it. Mention its layout, key elements and what makes it different from similar blocks. The card shows the first 3 lines.',
          es: 'Qué renderiza el bloque y cuándo usarlo. Menciona su layout, sus elementos clave y qué lo diferencia de bloques similares. La card muestra las primeras 3 líneas.',
        },
      },
    },
    ...AuthorField,
    {
      name: 'category',
      type: 'select',
      required: true,
      index: true,
      label: { en: 'Category', es: 'Categoría' },
      admin: {
        description: {
          en: 'Main group the block belongs to. Used to filter the list in the bank.',
          es: 'Grupo principal al que pertenece el bloque. Se usa para filtrar el listado en el bank.',
        },
      },
      options: toSelectOptions(BLOCK_CATEGORIES),
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      index: true,
      defaultValue: DEFAULT_BLOCK_STATUS,
      label: { en: 'Status', es: 'Estado' },
      admin: {
        position: 'sidebar',
        description: {
          en: buildStatusDescription('en'),
          es: buildStatusDescription('es'),
        },
      },
      options: toSelectOptions(BLOCK_STATUSES),
    },

    // --- Block code ---
    {
      name: 'files',
      type: 'group',
      label: { en: 'Block files', es: 'Archivos del bloque' },
      admin: {
        description: {
          en: 'Source code the CLI copies into the client project when the block is installed.',
          es: 'Código fuente que el CLI copia al proyecto del cliente al instalar el bloque.',
        },
      },
      fields: [
        {
          name: 'blockTs',
          type: 'code',
          required: true,
          label: { en: 'block.ts (Payload schema)', es: 'block.ts (schema de Payload)' },
          admin: {
            language: 'typescript',
            description: {
              en: 'Full content of the .block.ts file: the Payload Block config with its fields. Its slug must match the Slug field above.',
              es: 'Contenido completo del archivo .block.ts: la config del Block de Payload con sus campos. Su slug debe coincidir con el campo Slug de arriba.',
            },
          },
        },
        {
          name: 'componentTsx',
          type: 'code',
          required: true,
          label: { en: 'Component.tsx (React component)', es: 'Component.tsx (componente React)' },
          admin: {
            language: 'typescript',
            description: {
              en: 'Full content of the React component that renders the block on the frontend.',
              es: 'Contenido completo del componente React que renderiza el bloque en el frontend.',
            },
          },
        },
        {
          name: 'mockData',
          type: 'code',
          label: { en: 'Mock data (JSON)', es: 'Datos de ejemplo (JSON)' },
          admin: {
            language: 'json',
            description: {
              en: 'Sample props as Payload resolves them at runtime (populated uploads and relationships). Used to render the preview in the bank.',
              es: 'Props de ejemplo tal como Payload las resuelve en runtime (uploads y relaciones pobladas). Se usan para renderizar el preview en el bank.',
            },
          },
          validate: (value) => {
            if (!value) return true
            try {
              JSON.parse(value)
              return true
            } catch (e) {
              return `Invalid JSON: ${(e as Error).message}`
            }
          },
        },
      ],
    },

    // --- Preview ---
    {
      name: 'preview',
      type: 'upload',
      relationTo: 'media',
      label: { en: 'Preview screenshot', es: 'Captura de preview' },
      admin: {
        description: {
          en: 'Screenshot of the rendered block, shown on its card and detail page. 16:9 works best. Max 4.5 MB; compress larger files with https://squoosh.app/',
          es: 'Captura del bloque renderizado, se muestra en su card y en su página de detalle. Funciona mejor en 16:9. Máximo 4.5 MB; comprime archivos más pesados con https://squoosh.app/',
        },
      },
      filterOptions: { mimeType: { contains: 'image' } },
    },

    // --- CLI metadata ---
    ChipsField({
      name: 'dependencies',
      label: { en: 'NPM dependencies', es: 'Dependencias NPM' },
      description: {
        en: 'Packages the CLI installs in the client project when adding this block. Use the exact npm name, optionally with a version (e.g. framer-motion, swiper@11). Press Enter ↵ to add each one.',
        es: 'Paquetes que el CLI instala en el proyecto del cliente al agregar este bloque. Usa el nombre exacto de npm, opcionalmente con versión (ej. framer-motion, swiper@11). Presiona Enter ↵ para agregar cada uno.',
      },
      placeholder: 'e.g: framer-motion',
    }),
    ChipsField({
      name: 'tags',
      label: { en: 'Tags', es: 'Tags' },
      description: {
        en: 'Free keywords to find this block beyond its category (e.g. animation, dark-mode, carousel). Press Enter ↵ to add each one.',
        es: 'Palabras clave libres para encontrar este bloque más allá de su categoría (ej. animation, dark-mode, carousel). Presiona Enter ↵ para agregar cada una.',
      },
      placeholder: 'e.g: animation, dark-mode',
    }),
  ],
}

export default Blocks
