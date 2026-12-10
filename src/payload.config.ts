import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { s3Storage } from '@payloadcms/storage-s3'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'
import { transporter } from '@/lib/nodemailer'
import { resolveDatabaseURL, isDevTarget } from '@/utils/database-url'
import Blocks from '@/collections/Blocks'
import Users from '@/collections/Users'
import Medias from '@/collections/Medias'
import { en } from '@payloadcms/translations/languages/en'
import { es } from '@payloadcms/translations/languages/es'
import { pt } from '@payloadcms/translations/languages/pt'
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import Templates from '@/collections/Templates'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    components: {
      afterLogin: ['@/components/payload/AfterLogin#default'],
      graphics: {
        Logo: '@/components/payload/CompanyLogo#default',
        Icon: '@/components/payload/CompanyIcon#default',
      },
    },
  },
  i18n: {
    fallbackLanguage: 'en',
    supportedLanguages: { en, es, pt },
  },
  localization: {
    locales: [
      { label: 'English', code: 'en' },
      { label: 'Spanish', code: 'es' },
    ],
    defaultLocale: 'en',
    fallback: true,
  },
  collections: [Blocks, Templates, Medias, Users],
  email: nodemailerAdapter({
    defaultFromAddress: 'cromaticamedia.pe@gmail.com',
    defaultFromName: 'Cromatica Media',
    transport: transporter,
  }),
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: { connectionString: resolveDatabaseURL() },
    push: isDevTarget(),
  }),
  sharp,
  plugins: [
    s3Storage({
      collections: {
        media: true,
      },
      bucket: process.env.SUPABASE_STORAGE_BUCKET || 'Media',
      config: {
        endpoint: process.env.SUPABASE_STORAGE_ENDPOINT || '',
        credentials: {
          accessKeyId: process.env.SUPABASE_STORAGE_ACCESS_KEY || '',
          secretAccessKey: process.env.SUPABASE_STORAGE_SECRET_KEY || '',
        },
        region: 'sa-east-1',
        forcePathStyle: true,
      },
      acl: 'public-read',
    }),
  ],
})
