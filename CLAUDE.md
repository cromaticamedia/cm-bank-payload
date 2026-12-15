# cm-bank-payload — Guía de desarrollo

## Qué es este proyecto

**Cromatica Block Bank** (`bank.cromatica.media`): el repositorio interno de Cromatica Media con los **bloques reutilizables** y los **templates de Figma** que se usan para construir los sitios de clientes. Repo `cromaticamedia/cm-bank-payload`, versión en `package.json` (la muestra el footer).

Tiene tres partes:

1. **Admin de Payload** (`/admin`): el equipo sube bloques (código fuente + metadata) y templates.
2. **Frontend del bank** (`/{locale}/...`): catálogo navegable de bloques y templates, con dashboard de estadísticas.
3. **Configurador** (`/{locale}/configurator`): formulario que genera el `src/config/project.config.ts` de un proyecto cliente.

> **Importante: aquí un "bloque" no es un Payload Block.** Es un documento de la collection `blocks` que **guarda como texto** el código de un bloque (`block.ts` + `Component.tsx` + mock JSON). Ese código se instala en los proyectos cliente (plantilla `cm-template-website`) con `npx cromatica-cli add block <slug>`. El CLI vive en otro repo; este proyecto solo almacena y muestra el código. Este repo **no** tiene `Blocks.field.ts`, `Renderer.tsx` ni bloques registrados en páginas.

Stack:

- **Payload CMS 3.81** (admin `/admin`, REST `/api`, GraphQL `/api/graphql`)
- **Next.js 16.2 (App Router)** + **React 19.2**
- **PostgreSQL** con `@payloadcms/db-postgres`: Docker local en dev, **Supabase** en prod
- **Media en Supabase Storage** vía `@payloadcms/storage-s3`
- **Tailwind CSS 4** (CSS-first, sin `tailwind.config`) + **CVA** + Radix UI + shadcn tokens
- **TypeScript 5.7 strict**, **pnpm** (9 o 10), Node 22 (`.nvmrc`)
- Idiomas: `en` (default) y `es`, tanto en el frontend como en el contenido localizado.

El skill de Payload está en `.claude/skills/payload/` (`SKILL.md` + `reference/`). Úsalo para dudas de API de Payload.

---

## Comandos

| Script | Qué hace |
| --- | --- |
| `pnpm dev` | Dev server (`--no-server-fast-refresh`) |
| `pnpm devsafe` | Borra `.next` y arranca dev |
| `pnpm build` | `next build` con `--max-old-space-size=8000`. Necesita BD (SSG) |
| `pnpm start` | Servidor de producción |
| `pnpm generate:types` | Regenera `src/payload-types.ts`. Correr tras **cualquier** cambio de schema |
| `pnpm generate:importmap` | Regenera `src/app/(payload)/admin/importMap.js` tras añadir/mover componentes custom del admin |
| `pnpm lint` | ESLint (next/core-web-vitals + next/typescript, casi todo en `warn`) |
| `pnpm test` / `test:int` / `test:e2e` | Vitest (`tests/int/**/*.int.spec.ts`, jsdom) y Playwright (`tests/e2e`, levanta `pnpm dev`) |
| `pnpm db:backup <prod\|dev>` | `pg_dump` del schema `public` a `backups/backup-<env>-<fecha>.dump` |
| `pnpm db:restore <archivo.dump> <dev\|prod>` | `pg_restore --clean` en una sola transacción. A prod pide escribir `RESTORE PROD` y hace backup previo |
| `pnpm migrate` / `migrate:create` / `migrate:status` | `payload migrate*` con `DB_MIGRATE=TRUE` (usa la URL de sesión). Recién añadidos, aún sin migraciones creadas |

Validación tras cambios: `pnpm exec tsc --noEmit` y `pnpm lint`.

---

## Variables de entorno

Las que el código lee de verdad:

| Variable | Uso |
| --- | --- |
| `ENV_IS_PROD` | **Obligatoria**. `TRUE` → target `prod`; cualquier otro valor → `dev`. Si falta, `resolveDatabaseURL()` lanza error |
| `DATABASE_DEV_URL` | BD de dev. **Debe ser host local** (`localhost`, `127.0.0.1`, `0.0.0.0`, `host.docker.internal`) y distinta de la de prod |
| `DATABASE_PROD_URL` | Supabase **transaction pooler (puerto 6543)**. Runtime y build. Si apunta al 5432 el arranque falla a propósito |
| `DATABASE_PROD_MIGRATE_URL` | Supabase **session pooler (5432)**. Solo migraciones (`DB_MIGRATE=TRUE`) y backups/restores |
| `DB_MIGRATE` | `TRUE` lo ponen los scripts `migrate*` para usar la URL de sesión |
| `DATABASE_POOL_SIZE` | Leída por `resolvePoolConfig()`, pero **esa función no se usa** (ver deuda técnica) |
| `PAYLOAD_SECRET` | Secret de Payload |
| `NEXT_PUBLIC_SERVER_URL` | `metadataBase` (fallback `https://bank.cromatica.media`) |
| `SUPABASE_STORAGE_BUCKET`, `_ENDPOINT`, `_ACCESS_KEY`, `_SECRET_KEY` | Storage S3 de Supabase para `media` (región fija `sa-east-1`, `forcePathStyle`, `acl: public-read`) |
| `MAIL_APP_USER`, `MAIL_APP_PASSWORD` | SMTP de Gmail (`smtp.gmail.com:465`) para el email adapter de Payload |
| `PG_BIN` | Carpeta de binarios de Postgres para los scripts de backup (los scripts piden `postgresql@17`) |

`.env.example` está **desactualizado**: lista `S3_*` (el código usa `SUPABASE_STORAGE_*`), `NEXT_PUBLIC_GA4_ID` y `NEXT_PUBLIC_MEDIA_URL` (no se usan) y `postgresql@16`.

---

## Base de datos y entornos — `src/utils/database-url.ts`

Toda la lógica de conexión pasa por aquí, con salvaguardas deliberadas. No las quites.

- `resolveDatabaseURL()` elige la variable según target (`ENV_IS_PROD`) y modo (`DB_MIGRATE`), y lanza errores claros si:
  - la URL no empieza por `postgres://`/`postgresql://` (típico: pegar el valor con comillas en un dashboard);
  - en prod (sin migrar) apunta al session pooler `:5432` de Supabase (agota conexiones con `EMAXCONNSESSION`);
  - en dev no es un host local o coincide con `DATABASE_PROD_URL` (los scripts de dev borran datos).
- `isDevTarget()` → `push` del adapter de Postgres. **Solo en dev se sincroniza el schema automáticamente.** En prod `push: false`: los cambios de schema necesitan migraciones (`pnpm migrate:create` → `pnpm migrate`). Todavía no existe `src/migrations/`.
- `describeDatabase()` imprime `- Database: dev → host/db` al arrancar (desde `next.config.ts`, una sola vez gracias a `CM_DB_LOGGED`). Nunca loguea credenciales.
- Backups: `src/scripts/Database/generate-backup.sh` y `restore-backup.sh`. Solo el schema `public` (los schemas propios de Supabase romperían el restore). Prod usa siempre `DATABASE_PROD_MIGRATE_URL`.

---

## Estructura

```
src/
├── app/
│   ├── (frontend)/
│   │   ├── layout.tsx              # <html>, fuentes, themeScript/langScript, metadata raíz, Vercel Analytics + SpeedInsights, Toaster (sonner)
│   │   ├── page.tsx                # redirect('/en')
│   │   ├── styles.css              # Tailwind 4: @theme, tokens --project-*, shadcn, keyframes, utilities
│   │   └── [locale]/
│   │       ├── layout.tsx          # LoadingProvider + AppShell (sidebar/bottombar) + Footer. generateStaticParams en/es
│   │       ├── page.tsx            # Home: dashboard de estadísticas + JSON-LD
│   │       ├── blocks/page.tsx     # Listado paginado de bloques (?page=)
│   │       ├── blocks/[slug]/page.tsx  # Detalle de bloque (SSG por slug)
│   │       ├── templates/page.tsx  # Listado de templates publicados
│   │       └── configurator/page.tsx   # Generador de project.config.ts
│   ├── (payload)/                  # Admin y API de Payload (autogenerado; custom.scss vacío)
│   └── my-route/route.ts           # Ruta de ejemplo de la plantilla de Payload (sin uso)
├── proxy.ts                        # "middleware" de Next 16: prefijo de locale
├── payload.config.ts
├── payload-types.ts                # Generado — no editar a mano
├── catalogs/                       # blocks (categorías/estados), locales (16, para el configurador), tiers (presets), roles, countries (sin uso)
├── config/locales.ts               # Locales del bank (en, es) — fuente para proxy, rutas y useTranslations
├── collections/                    # Blocks, Templates, Medias, Users
├── fields/                         # ChipsField (custom admin), author (radio + relación/nombre)
├── components/
│   ├── atoms/ molecules/ organisms/  # UI del frontend (atomic design)
│   └── payload/                    # Componentes del admin: AfterLogin, CompanyLogo, CompanyIcon, ViewInBankBtn
├── views/                          # Una vista por página: Home, BlocksView, BlockDetailView, TemplatesView, ConfiguratorView, LoadingView
├── queries/                        # Local API con cache(): blocks, templates, analytics
├── hooks/                          # useAuth (access control, NO es React hook), useLoading, useTheme, useTranslations
├── providers/LoadingProvider/      # Overlay de carga entre navegaciones
├── lib/                            # jsonLd, logos, nodemailer (transporter + helpers de email sin uso), scripts inline
├── utils/                          # database-url, media, string (slugify), styles (cn)
├── fonts/                          # Stack Sans Notch, Microgramma, Michroma, Space Grotesk (next/font/local)
└── scripts/Database/               # generate-backup.sh, restore-backup.sh
```

Alias: `@/*` → `src/*`, `@payload-config` → `src/payload.config.ts`. `public/` tiene logos e isotipos (`c-light/c-dark`, `logo-*-cropped`). `media/` (raíz, gitignored) y `backups/` son locales.

Patrón de archivos: cada componente/collection en su carpeta `X/X.tsx` (o `X.collection.ts`) + `index.ts` con `export { default } from './X'`. Textos del frontend en `translations.json` junto al componente.

---

## Payload — `src/payload.config.ts`

- **Collections** (en este orden en el admin): `blocks`, `templates`, `media`, `users`. **No hay globals ni plugins de form-builder.**
- **DB**: `postgresAdapter({ pool: { connectionString: resolveDatabaseURL() }, push: isDevTarget() })`.
- **Storage**: `s3Storage` (Supabase) para `media`. El `staticDir` local de Medias queda sin efecto en la práctica.
- **Localización de contenido**: `en`, `es`, default `en`, `fallback: true`. Campos localizados: `blocks.label` y `blocks.description`.
- **i18n del admin**: `en`, `es`, `pt`. Labels/descriptions del admin bilingües `{ en, es }` (Templates aún no lo cumple).
- **Admin**: `afterLogin` → `AfterLogin` (link "← Back to Bank" que respeta `?returnTo=`), `graphics.Logo/Icon` → `CompanyLogo`/`CompanyIcon` (logos de `lib/logos.ts`, cambian con `data-theme`).
- **Email**: `nodemailerAdapter` con el transporter de Gmail de `lib/nodemailer.ts`, from "Cromatica Media".
- **Editor**: Lexical (ningún campo richText lo usa hoy).

Los componentes custom del admin se referencian por string: `'@/components/payload/X#default'` o, para campos, ruta relativa a `src/` (`'/fields/ChipsField/ChipsField.server#default'`; `importMap.baseDir` = `src`). Tras añadir uno: `pnpm generate:importmap`.

---

## Collections

### `blocks` — `collections/Blocks/Blocks.collection.ts`

La collection central. `useAsTitle: 'slug'`, `versions: { maxPerDoc: 20 }` (sin drafts: el "estado" es el campo `status`).

| Campo | Tipo | Notas |
| --- | --- | --- |
| `slug` | text, único, indexado | Se normaliza a kebab-case en `beforeValidate`. Es el argumento de `cromatica-cli add block <slug>` |
| `label` | text, **localizado** | Nombre visible en las cards |
| `description` | textarea, **localizado** | La card muestra 3 líneas |
| `authorType` / `author` / `authorName` | `fields/author` | `registered` → relación a `users`; `external` → texto libre |
| `category` | select indexado | De `BLOCK_CATEGORIES`: hero, cards, perks, cta, testimonials, gallery, form, navigation, footer, other |
| `status` | select indexado, sidebar | `draft` (default) \| `stable` \| `deprecated`. Descripción generada desde el catálogo |
| `files.blockTs` | code (ts), requerido | Schema Payload del bloque. **Su `slug: '...'` debe coincidir con el campo `slug`** |
| `files.componentTsx` | code (ts), requerido | Componente React |
| `files.mockData` | code (json) | Validado con `JSON.parse`. Hoy solo se muestra en una pestaña, no se renderiza un preview con él |
| `preview` | upload → media (solo imágenes) | Screenshot 16:9, máx. ~4.5 MB (Server Actions admite 20 MB) |
| `dependencies` | `ChipsField` (text hasMany) | Paquetes npm que el CLI instala |
| `tags` | `ChipsField` | Palabras clave libres |

Hooks:

| Hook | Función |
| --- | --- |
| `beforeValidate` (collection) | Extrae `slug: '...'` de `files.blockTs` con regex y lanza `ValidationError` en `files.blockTs` si falta o no coincide |
| `beforeValidate` (campo `slug`) | kebab-case: camelCase → guiones, espacios/_ → `-`, quita caracteres raros |
| `afterChange` / `afterDelete` | `revalidatePath('/[locale]/blocks', 'layout')` (lista + detalle). Se salta con `context.disableRevalidate`; ignora errores fuera de una request de Next |

Admin: `beforeDocumentControls` → `ViewInBankBtn` (links al listado y al detalle en el bank; ver deuda técnica).

### `templates` — `collections/Templates/Templates.collection.ts`

Templates de Figma para clientes. `useAsTitle: 'name'`. Campos: `name` (único), `slug` (único, kebab-case), `description`, autor (`fields/author`), `category` (brochure, ecommerce, portfolio, saas, blog, landing, other), `tier` (launch, growth, scale), `status` (draft, published, deprecated), `tags[]` (array de `{ tag }`), `features` (darkMode, responsive, animations, i18n, cms, pagesCount, blocksCount), `figma` (`embedUrl` requerido, `fileUrl`, `previewUrl`), `thumbnail` (requerido), `screenshots[]`, `demoUrl`. Sin hooks, sin versions, labels solo en inglés.

### `media` — `collections/Medias/Medias.collection.ts`

`folders: true`, `alt` requerido. Todo se convierte a **webp** (q90, `nearLossless`). Tamaños: `thumbnail` 300, `square` 500×500, `small` 600, `medium` 900, `large` 1400, `xlarge` 1920, `xxlarge` 2560, `og` 1200×630. Acepta `image/*` y `video/*`, `focalPoint`. El nombre del archivo se sanea (minúsculas, kebab) en `upload.handlers` y en `beforeOperation`. Helpers de frontend en `utils/media.ts` (`resolveMedia`, `getImageSize`, `getImageProps`), hoy sin uso: las vistas usan `preview.url` directo.

### `users` — `collections/Users/Users.collection.ts`

`auth: true`, `useAsTitle: 'email'`. Campos: `avatar` (upload, solo visible con usuario), `firstName`, `lastName`, `role` (select único desde `catalogs/roles.ts`: `admin` | `developer`, default `developer`).

### Access control — `src/hooks/useAuth.ts`

Exporta funciones de access de Payload (no es un React hook): `isAuthenticated`, `isAdmin`, `isDeveloper`, `isAdminOrSelf` (admin → todo; si no, `{ id: { equals: user.id } }`), `isAdminField` (FieldAccess, definido pero sin aplicar).

| Collection | read | create / update | delete | admin |
| --- | --- | --- | --- | --- |
| `blocks` | público | admin o developer | admin | — |
| `templates` | público | admin o developer | admin | autenticado |
| `media` | público | admin o developer | admin | — |
| `users` | autenticado | create: admin / update: admin o uno mismo | admin | autenticado |

A diferencia de los sitios cliente, aquí **un `developer` sí crea y edita bloques y templates**; solo borrar es exclusivo de `admin`. El código de los bloques es legible públicamente por la API (el CLI lo necesita).

---

## Catálogos — `src/catalogs/`

- **`blocks.ts`**: `BLOCK_CATEGORIES`, `BLOCK_STATUSES` (con `label` y `description` `{ en, es }`), `DEFAULT_BLOCK_STATUS = 'draft'`, `PUBLIC_BLOCK_STATUSES` (hoy los tres: el bank muestra también drafts y deprecated), `BLOCKS_PER_PAGE = 8`, y helpers `toSelectOptions()` / `buildStatusDescription()`. **Fuente única** para el schema y el frontend: para añadir una categoría o estado se toca solo aquí (y `generate:types`; en prod, migración).
- **`locales.ts`**: 16 idiomas disponibles **para los proyectos cliente** del configurador (`AVAILABLE_LOCALES`, `LOCALE_CODES` para zod). No son los idiomas del bank.
- **`tiers.ts`**: presets del configurador por tier (`launch`, `growth`, `scale`, `custom`), tipados como `Partial<ConfiguratorSchema>`.
- **`roles.ts`**: roles de usuario. **`countries.ts`**: ISO 3166-1 (sin uso).

Los idiomas del bank están en `src/config/locales.ts` (`locales`, `localeCodes`, `defaultLocaleCode`, tipo `LocaleCode`).

---

## Fields — `src/fields/`

| Field | Uso |
| --- | --- |
| `ChipsField({ name, label, description, placeholder, localized, required })` | `text` con `hasMany`, renderizado con un input de chips custom (Enter añade, Backspace borra el último). Patrón `ChipsField.field.ts` → `ChipsField.server.tsx` → `ChipsField.client.tsx` (`useField` de `@payloadcms/ui`). Usado en `blocks.dependencies` y `blocks.tags` |
| `author` (array de fields, se hace spread `...AuthorField`) | `authorType` radio + `author` (relación a users) o `authorName` (texto), con `admin.condition`. Usado en Blocks y Templates |

---

## Frontend — rutas, datos y render

### `src/proxy.ts`

Matcher: todo menos `_next`, `api`, `admin`, `favicon.ico`, `robots.txt`, `sitemap.xml` y archivos con extensión.

1. Header `x-proxy-bypass: 1` → pasa sin tocar.
2. Ruta con locale válido (`en`/`es`) → `next()`.
3. Parece locale (`/xx`) pero no es válido → redirige (307) al locale detectado conservando el resto.
4. Cualquier otra ruta → `/{locale}{path}` (307, conserva query).

Detección: cookie `locale` → `Accept-Language` → `en`. No hay redirects de CMS ni onboarding.

### Páginas

| Ruta | Datos | Vista |
| --- | --- | --- |
| `/{locale}` | `getAnalytics()`: totales de bloques (por status y categoría) y templates (por status y tier) | `Home` (Server Component async: StatCards + BreakdownCards con barras) |
| `/{locale}/blocks` | `queryBlocks()` (todos los bloques públicos, `select` de card) | `BlocksViewRouted` dentro de `<Suspense>` (lee `?page=` con `useSearchParams`); fallback `BlocksView` página 1. Paginación **en cliente** con `BLOCKS_PER_PAGE`. Menú: "Add block" (abre el admin) y "Refresh" (`router.refresh()`) |
| `/{locale}/blocks/[slug]` | `queryBlockBySlug(slug)` (`depth: 2`); `generateStaticParams` = locales × slugs | `BlockDetailView`: preview, comando de instalación copiable, dependencias, tags y pestañas de código (`component`, `schema`, `mock`) con `CodeViewer` (Shiki) |
| `/{locale}/templates` | `queryTemplates()` (solo `published`) | `TemplatesView` (grid de cards) |
| `/{locale}/configurator` | — | `ConfiguratorView` → `ConfiguratorForm` |

Cada `page.tsx` define `generateMetadata` (título, descripción, OG, `alternates` con hreflang). La Home inyecta JSON-LD de `lib/jsonLd.ts` (Organization + WebSite).

### Queries — `src/queries/`

Todas con `cache()` de React y Local API (`getPayload({ config })`). Sin `user`, así que **ignoran access control**: el filtrado lo hacen los `where` (`status in PUBLIC_BLOCK_STATUSES` para bloques, `status = 'published'` para templates).

- `blocks.ts`: `queryBlocks`, `queryBlockBySlug`, `queryBlocksByCategory` (sin uso), `queryBlockSlugs` (para `generateStaticParams`). Exporta el tipo `BlockCardData`.
- `templates.ts`: `queryTemplates`, `queryTemplateBySlug`, `queryTemplatesByCategory`, `queryTemplatesByTier` (las tres últimas sin uso).
- `analytics.ts`: `getAnalytics`.

Los tipos de props de las vistas se derivan de las queries: `Awaited<ReturnType<typeof queryX>>`.

### Render y revalidación

- Rutas **SSG**: el build consulta la BD (necesita `ENV_IS_PROD`, URL de BD y `PAYLOAD_SECRET`).
- Los bloques se revalidan on-demand desde los hooks de la collection. Los slugs nuevos posteriores al build se renderizan bajo demanda.
- Home (estadísticas) y Templates **no tienen revalidación**: sus datos quedan fijos hasta el próximo build.

### Configurador — `components/organisms/ConfiguratorForm/`

Genera el `project.config.ts` de un proyecto cliente basado en `cm-template-website` (el archivo importa `TypeProjectConfig` de `@/config/types` de **ese** proyecto, no de este).

- `schema.ts`: `buildConfiguratorSchema(locale)` (zod con mensajes `en`/`es`). El `name` se normaliza a kebab-case. Enums: `TIERS`, `LAYOUTS` (`max-w-layout-sm|md|lg|xl`), `NAVIGATIONS`, `FOOTERS`, `CRM_PROVIDERS`. `refine`: `defaultLocale` debe estar en `locales`.
- `ConfiguratorForm.tsx`: `react-hook-form` + `zodResolver`. Al cambiar tier aplica el preset de `catalogs/tiers.ts`. `postsPath` / `ourTeamPath` se derivan del nombre custom con `slugify`. Secciones: proyecto, idiomas, tema, layout, menús, colecciones, CRM (Brevo `listId` / HubSpot `portalId`+`formId`).
- `generate-config.ts`: `generateProjectConfig(data)` arma el archivo como string (`isSingleLocale` = 1 idioma; quita la `/` inicial de los paths).

Si cambia `TypeProjectConfig` en la plantilla de clientes, hay que actualizar aquí `schema.ts`, `generate-config.ts`, `catalogs/tiers.ts` y `translations.json`.

---

## Sistema de UI

### Estilos — `src/app/(frontend)/styles.css`

- Importa `tailwindcss`, `tw-animate-css`, `shadcn/tailwind.css` y `@tailwindcss/typography`.
- Dark mode por clase: `@custom-variant dark (&:is(.dark *), .dark &)`.
- **Paleta**: `primary`, `secondary`, `tertiary`, `neutral` (100–1000) → variables `--project-*` en `:root`, más `extra-100/200`. Los `--project-*` **no cambian en `.dark`**: el modo oscuro se hace con clases `dark:` invirtiendo la escala (`neutral-100` = negro, `neutral-1000` = blanco). Estados fijos: `success`, `warning`, `error`, `info`, `loading` (100–500).
- Tokens shadcn (`--background`, `--foreground`, `--border`, `--ring`, `--destructive`, `--muted`…) con valores oklch distintos en `:root` y `.dark`. `--radius` también.
- **Fuentes**: `font-primary` (Stack Sans Notch), `font-secondary` (Microgramma), `font-tertiary` (Michroma), `font-body` (Space Grotesk). Se cargan en `src/fonts/index.ts` y se aplican como variables CSS en `<html>`.
- Escala tipográfica `text-size-1` (12px) … `text-size-10` (80px). Anchos `max-w-layout-sm|md|lg|xl` (1080/1280/1440/1600). Spacing `xs`…`6xl`.
- Utilities: `animate-fade-up(-1)`, `bg-gradient-light` / `bg-gradient-dark` (cuadrícula + degradado; el body usa ambas), clases `.animate-border-spin`, `.animate-border-glow`, `.text-gradient`, `.glitch-*` (loader).
- `cn()` = `twMerge(clsx())` en `@/utils/styles`, con `extendTailwindMerge` para que `text-size-*` cuente como font-size.
- Animaciones solo con CSS/Tailwind (no hay `framer-motion`).

### Tema

`themeScript` (`lib/scripts.ts`) aplica `dark`/`light` antes de hidratar (localStorage `theme` o preferencia del sistema); `langScript` fija `<html lang>` según la URL. En runtime el tema lo gestiona **`AppShell`** (estado `light | dark | system`, guarda en localStorage y escucha `prefers-color-scheme`) y lo pasa a `AppSidebar`/`BottomBar` → `PreferencesSection`/`PreferencesContent`. `useTheme` + `ThemeToggle` son una implementación paralela sin uso.

### Atoms — `src/components/atoms/`

`Button`, `Card` (`Card`, `CardHeader`, `CardBody`, `CardFooter`), `Checkbox`*, `Chip`, `Dialog`*, `Drawer`*, `DropDown`, `FadeImage`*, `GridLines`*, `Icon`, `Input`, `LayoutContainer`, `NavLink`, `Popover`*, `RadioGroup`, `Select`*, `Separator`, `Skeleton`*, `Switch`, `Tabs`*, `TextArea`*, `Tooltip`*, `Typography`. (*) sin uso actual. La mayoría envuelve primitivas de Radix.

Los importantes:

- **`Typography`**: `variant` = `label1`…`label6` (h1–h6 por defecto), `p`, `span`; `htmlTag` cambia la etiqueta; `isRawHtml` pinta HTML. **Devuelve `null` si no hay `text`.**
- **`Button`** (`'use client'`, CVA, export nombrado `{ Button }`): `variant` = `primary | outlined | link | clean` (`secondary`/`icon` vacíos), `size` = `sm | md | lg`; `text`, `icon` (nombre Phosphor), `iconRightSide`, `iconWeight`. Modo icono: `isIcon` + `iconVariant` (`none | primary | outlined`) + `iconSize`.
- **`Chip`** (export `{ Chip, type ChipVariant }`): `variant` = `outlined | success | warning | danger | muted | brand`, `size`, `icon`, `avatar`, `dismissible` + `onDismiss`. Mapeo de estados de bloque: stable → success, draft → warning, deprecated → danger.
- **`Icon`** (`'use client'`): `<Icon name="CopyIcon" size={18} weight="bold" />`, importa `@phosphor-icons/react` dinámicamente. (Varios componentes también importan iconos de Phosphor directamente.)
- **`NavLink`**: `next/link` que llama a `startLoading()` del `LoadingProvider` al navegar (salvo cmd/ctrl-click o misma URL). Úsalo para links internos del bank.
- **`LayoutContainer`**: `<section>` centrado `w-[95%] max-w-layout-xl`, `flex-col gap-5`. Contenedor estándar de cada vista.
- **`Input`, `Switch`, `RadioGroup`**: se conectan solos a `react-hook-form` si hay `FormProvider` (`useFormContext`); muestran `label`, `description` y el error del campo. `RadioGroup` acepta `options` con `icon` y `description`.

### Molecules — `src/components/molecules/`

`BlockCard` (+ `BlockCardSkeleton`*), `BottomBar` (nav móvil + preferencias), `CodeViewer` (Shiki: `github-light` / `monokai`, números de línea, header estilo ventana), `Footer` (nombre y versión desde `package.json`, link al repo), `LangSelector`*, `NavSection` (grupo de links del sidebar; `onClick` custom → `Link` normal), `PageHeader` (tagline + h1 + subtitle + `children` a la derecha + link "volver" opcional), `PreferencesContent` / `PreferencesSection` (tema e idioma; duplican lógica entre móvil y desktop), `ThemeToggle`*.

### Organisms — `src/components/organisms/`

- **`AppShell`** (`'use client'`): estado de tema + `AppSidebar` (desktop) + `BottomBar` (móvil).
- **`AppSidebar`**: colapsable (persistido en localStorage `cm-sidebar-collapsed`), secciones Navigation (Home, Dashboard → `/admin?returnTo=<path>` con toast), Bank (Blocks, Templates), Tools (Configurator), y Preferences abajo.
- **`ConfiguratorForm`**: ver arriba.

### Views — `src/views/`

Una por página (`Home`, `BlocksView`, `BlockDetailView`, `TemplatesView`, `ConfiguratorView`, `LoadingView`), cada una con su `translations.json`. Las páginas de `app/` solo cargan datos y metadata y delegan el render a la vista.

### Hooks y providers

- `useTranslations(translations, locale)`: devuelve `translations[locale]` con fallback a `en`. Es una función pura (no usa hooks), así que funciona también en Server Components. Los JSON tienen forma `{ en: {...}, es: {...} }`.
- `useLoading()`: `{ startLoading, stopLoading }` del `LoadingProvider`. El provider muestra `LoadingView` (isotipo con efecto glitch) y lo quita solo cuando cambia la URL (path o query).
- `useTheme()`: sin uso (ver Tema). `useAuth.ts`: access control de Payload.

### Patrón de una vista nueva

```tsx
// src/app/(frontend)/[locale]/x/page.tsx
export async function generateMetadata({ params }: Props): Promise<Metadata> { /* title, description, alternates */ }
export default async function XPage({ params }: Props) {
  const { locale } = await params
  const data = await queryX()
  return <XView locale={locale as LocaleCode} data={data} />
}

// src/views/XView/XView.tsx
const XView = ({ locale, data }: XViewProps) => {
  const t = useTranslations(translations, locale)
  return (
    <main>
      <LayoutContainer>
        <PageHeader tagline={t.tagline} title={t.title} subtitle={t.subtitle} />
        ...
      </LayoutContainer>
    </main>
  )
}
```

Añade además el link en `AppSidebar` (sección que toque) y en `BottomBar`, con sus traducciones.

---

## Flujo: añadir un bloque al bank

1. Desarrollar y probar el bloque en un proyecto cliente (`src/blocks/X/X.block.ts` + `src/components/blocks/X/X.tsx`).
2. En `/admin/collections/blocks/create`: `slug` (igual al `slug` de `block.ts`), nombre y descripción en `en` y `es`, categoría, autor, código de ambos archivos, mock JSON con las props tal como Payload las resuelve (uploads/relaciones pobladas), screenshot de preview, dependencias npm y tags.
3. Dejarlo en `draft` hasta probarlo; pasar a `stable` cuando esté listo. `deprecated` para los que ya no se deben usar en proyectos nuevos.
4. Al guardar se revalida `/[locale]/blocks`. Se instala con `npx cromatica-cli add block <slug>`.

---

## Convenciones

- **Prettier**: comillas simples, sin `;`, `printWidth` 100, trailing commas. Format on save + `eslint --fix` en VS Code (`.vscode/settings.json`). No hay husky ni lint-staged.
- **Imports**: muchos archivos los ordenan por longitud de línea. Respeta el orden existente.
- **Labels del admin bilingües** `{ en, es }`; los catálogos usan el tipo `Localized = { en, es }`.
- **Textos del frontend** siempre en `translations.json` (`en` y `es`), nunca hardcodeados en el JSX.
- Server Components por defecto; `'use client'` solo con estado, efectos o eventos.
- Archivos generados (`payload-types.ts`, `importMap.js`, `(payload)/layout.tsx`) no se editan a mano.
- **Commits**: mensajes libres en inglés ("Release 1.0.x", "Improvements on ..."). Sin commitlint.
- Mantener el catálogo (`catalogs/blocks.ts`) como fuente única de categorías/estados; no duplicar listas en componentes.

### Reglas críticas de Payload

1. **La Local API se salta el access control por defecto.** Las queries del frontend deben filtrar por estado en el `where`. Si pasas `user`, pon `overrideAccess: false`.
2. **En hooks, pasa `req`** a las operaciones anidadas (transacción).
3. **Evita loops y revalidaciones masivas** con flags en `req.context` (aquí: `disableRevalidate`).
4. Tras cambiar el schema: `pnpm generate:types`; si hay componentes del admin nuevos, `pnpm generate:importmap`.
5. **Prod no hace `push`**: todo cambio de schema que deba llegar a Supabase necesita migración (`pnpm migrate:create`, revisar el SQL, `pnpm migrate`). Renombrar o borrar campos puede borrar columnas: revisar antes.

---

## Deploy

- **Producción**: Postgres y Storage en **Supabase**; frontend con `@vercel/analytics` y `@vercel/speed-insights`, y `database-url.ts` está pensado para instancias serverless y builds paralelos (transaction pooler). Dominio: `bank.cromatica.media`.
- Variables necesarias en el hosting: `ENV_IS_PROD=TRUE`, `DATABASE_PROD_URL` (6543), `PAYLOAD_SECRET`, `SUPABASE_STORAGE_*`, `MAIL_APP_*`, `NEXT_PUBLIC_SERVER_URL`. Los valores van sin comillas.
- `Dockerfile` y `docker-compose.yml` son los de la plantilla de Payload y **no reflejan este despliegue** (el Dockerfile necesita `output: 'standalone'`, que `next.config.ts` no define; el compose levanta MongoDB).
- `next.config.ts`: `serverActions.bodySizeLimit: '20mb'` (uploads de previews), headers `Cross-Origin-Opener-Policy: unsafe-none` y `Referrer-Policy: no-referrer`, `images.localPatterns` para `/api/media/file/**`, `remotePatterns` para `**.amazonaws.com`, `turbopack.root` fijado, `withPayload(..., { devBundleServerPackages: false })`.

---

## Deuda técnica y bugs conocidos

- **Escalada de rol**: `users.update` permite `isAdminOrSelf` y el campo `role` no tiene `access`, así que un `developer` puede cambiarse a `admin` desde su perfil. `isAdminField` existe e incluso se importa en Users, pero no se aplica.
- **`ViewInBankBtn` nunca se muestra**: lee `savedDocumentData?.name`, pero `blocks` usa `slug` (el campo se renombró). Debería usar `slug`.
- **`/{locale}/templates/{slug}` no existe**: las cards de `TemplatesView` enlazan a una ruta de detalle que da 404 (`queryTemplateBySlug` ya está lista).
- **Tiers inconsistentes en templates**: la collection usa `launch/growth/scale`, pero `TIER_STYLES` de `TemplatesView` y `queryTemplatesByTier` usan `free/pro/enterprise`.
- **Pool de BD**: `payload.config.ts` pasa solo `connectionString`; `resolvePoolConfig()` (con `DATABASE_POOL_SIZE`, `idleTimeoutMillis`, `connectionTimeoutMillis`) no se usa.
- **Sin migraciones**: prod tiene `push: false` y no existe `src/migrations/`; los scripts `migrate*` están en el `package.json` sin commitear.
- Home y Templates sin revalidación (estadísticas y listado congelados hasta el build). Templates sin hooks ni labels bilingües.
- Locales duplicados: `config/locales.ts`, `localization` de `payload.config.ts`, `generateStaticParams` de `[locale]/layout.tsx` y `AVAILABLE_LOCALES` dentro de `PreferencesContent`/`PreferencesSection`. Añadir un idioma exige tocar todos.
- Tema implementado tres veces (`themeScript`, `AppShell`, `useTheme`). `AppShell` guarda `'system'` en localStorage y `themeScript` lo añade tal cual como clase (`system`) en la siguiente carga.
- `files.mockData` se describe como fuente del preview, pero solo se muestra como código.
- `BlockDetailView`: si el autor registrado no está poblado, el nombre sale como `"undefined undefined"`.
- `cn()` solo registra `text-size-1`…`8` en tailwind-merge (los tokens llegan a `10`). `Chip` variante `brand` usa `bg-brand-1`, token inexistente. `categoryColorMap` de Home solo cubre 5 categorías.
- `/og-image.png` (metadata raíz) no existe en `public/`. `lib/jsonLd.ts` apunta a `cromatica.com`, no a `cromatica.media`.
- Código muerto: `app/my-route`, helpers de email de `lib/nodemailer.ts` (`buildSubmissionEmail`…), `utils/media.ts`, `catalogs/countries.ts`, las queries sin uso y los componentes marcados con (*).
- Tests de plantilla: `tests/e2e/frontend.e2e.spec.ts` espera "Payload Blank Template" y fallará; no hay tests del bank.
- `README.md` es el de la plantilla en blanco de Payload (habla de MongoDB). `.env.example` desactualizado (ver Variables de entorno).
