import type { CollectionConfig } from 'payload'
import AuthorField from '@/fields/author'
import { isAdmin, isAuthenticated, isDeveloper } from '@/hooks/useAuth'

const Templates: CollectionConfig = {
  slug: 'templates',
  admin: {
    useAsTitle: 'name',
    description: 'Figma templates available for Cromatica clients',
    defaultColumns: ['name', 'author', 'tier', 'status', 'updatedAt'],
  },
  access: {
    admin: isAuthenticated,
    read: () => true,
    create: (args) => isAdmin(args) || isDeveloper(args),
    update: (args) => isAdmin(args) || isDeveloper(args),
    delete: isAdmin,
  },
  fields: [
    // --- Identidad ---
    {
      name: 'name',
      type: 'text',
      required: true,
      unique: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      admin: {
        description: 'URL-friendly name, e.g: travel-agency-pro',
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
      name: 'description',
      type: 'textarea',
      required: true,
    },
    ...AuthorField,

    // --- Clasificación ---
    {
      name: 'category',
      type: 'select',
      required: true,
      options: [
        { label: 'Brochure Website', value: 'brochure' },
        { label: 'E-commerce', value: 'ecommerce' },
        { label: 'Portfolio', value: 'portfolio' },
        { label: 'SaaS', value: 'saas' },
        { label: 'Blog', value: 'blog' },
        { label: 'Landing Page', value: 'landing' },
        { label: 'Other', value: 'other' },
      ],
    },
    {
      name: 'tier',
      type: 'select',
      required: true,
      options: [
        { label: 'Launch', value: 'launch' },
        { label: 'Growth', value: 'growth' },
        { label: 'Scale', value: 'scale' },
      ],
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'draft',
      options: [
        { label: 'Draft', value: 'draft' },
        { label: 'Published', value: 'published' },
        { label: 'Deprecated', value: 'deprecated' },
      ],
    },
    {
      name: 'tags',
      type: 'array',
      fields: [
        {
          name: 'tag',
          type: 'text',
        },
      ],
    },

    // --- Features ---
    {
      name: 'features',
      type: 'group',
      label: 'Features',
      fields: [
        {
          name: 'darkMode',
          type: 'checkbox',
          label: 'Dark mode included',
          defaultValue: false,
        },
        {
          name: 'responsive',
          type: 'checkbox',
          label: 'Responsive',
          defaultValue: true,
        },
        {
          name: 'animations',
          type: 'checkbox',
          label: 'Animations',
          defaultValue: false,
        },
        {
          name: 'i18n',
          type: 'checkbox',
          label: 'Multi-language (i18n)',
          defaultValue: false,
        },
        {
          name: 'cms',
          type: 'checkbox',
          label: 'CMS integrated',
          defaultValue: true,
        },
        {
          name: 'pagesCount',
          type: 'number',
          label: 'Number of pages',
        },
        {
          name: 'blocksCount',
          type: 'number',
          label: 'Number of blocks',
        },
      ],
    },

    // --- Figma ---
    {
      name: 'figma',
      type: 'group',
      label: 'Figma',
      fields: [
        {
          name: 'embedUrl',
          type: 'text',
          label: 'Figma embed URL',
          required: true,
          admin: {
            description:
              'URL del iframe embed de Figma. Formato: https://www.figma.com/embed?embed_host=share&url=...',
          },
        },
        {
          name: 'fileUrl',
          type: 'text',
          label: 'Figma file URL',
          admin: {
            description: 'Link directo al archivo de Figma para abrir en el app',
          },
        },
        {
          name: 'previewUrl',
          type: 'text',
          label: 'Figma prototype URL',
          admin: {
            description: 'Link al prototipo interactivo si existe',
          },
        },
      ],
    },

    // --- Media ---
    {
      name: 'thumbnail',
      type: 'upload',
      relationTo: 'media',
      required: true,
      label: 'Thumbnail',
      admin: {
        description: 'Imagen principal del template, se muestra en el listado',
      },
    },
    {
      name: 'screenshots',
      type: 'array',
      label: 'Screenshots',
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
        {
          name: 'caption',
          type: 'text',
        },
      ],
    },

    // --- Demo ---
    {
      name: 'demoUrl',
      type: 'text',
      label: 'Live demo URL',
      admin: {
        description: 'URL del deploy de demo del template',
      },
    },
  ],
}

export default Templates
