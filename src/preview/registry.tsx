import type { ReactNode } from 'react'
import NextImage, { type ImageProps } from 'next/image'

type Loader = () => Promise<unknown>

// Sin optimizador: el mock puede traer imágenes de cualquier dominio
const PreviewImage = (props: ImageProps) => <NextImage {...props} unoptimized />

/** Lo que un bloque puede importar además de los atoms. Para sumar algo, agrega una línea */
const loaders: Record<string, Loader> = {
  react: () => import('react'),
  'react/jsx-runtime': () => import('react/jsx-runtime'),
  'next/link': () => import('next/link'),
  'next/image': async () => ({ default: PreviewImage }),
  'next/navigation': () => import('next/navigation'),
  '@phosphor-icons/react': () => import('@phosphor-icons/react'),
  '@phosphor-icons/react/dist/ssr': () => import('@phosphor-icons/react'),
  'class-variance-authority': () => import('class-variance-authority'),
  'react-hook-form': () => import('react-hook-form'),
  sonner: () => import('sonner'),
  zod: () => import('zod'),
  '@/config': () => import('@/preview/config'),
  '@/hooks/useTranslations': () => import('@/hooks/useTranslations'),
  '@/utils/media': () => import('@/utils/media'),
  '@/utils/styles': () => import('@/utils/styles'),
}

const ATOM = /^@\/components\/atoms\/(\w+)$/

/** Los atoms de src/preview/components se resuelven por su nombre: uno nuevo queda disponible sin tocar este archivo */
const loadModule = async (specifier: string): Promise<unknown> => {
  const load = loaders[specifier]
  if (load) return load()

  const atom = specifier.match(ATOM)?.[1]
  if (!atom) return null
  return import(`@/preview/components/atoms/${atom}/index.ts`).catch(() => null)
}

/** Recuadro que reemplaza a un componente cuyo módulo no está en el preview */
const createPlaceholder = (specifier: string, name: string) => {
  const Placeholder = ({ children }: { children?: ReactNode }) => (
    <div style={{ border: '1px dashed #f97316', color: '#c2410c', padding: 12, fontSize: 12 }}>
      {`<${name}> de "${specifier}" no está en el preview`}
      {children}
    </div>
  )
  return Placeholder
}

/** Mock automático: cualquier cosa que el bloque importe de aquí se pinta como recuadro */
const mockModule = (specifier: string) =>
  new Proxy(
    {},
    {
      get: (_, key) => {
        if (key === '__esModule') return true
        if (typeof key !== 'string') return undefined
        return createPlaceholder(specifier, key === 'default' ? specifier.split('/').pop()! : key)
      },
    },
  )

/** El código compilado espera módulos con __esModule y default */
const toCommonJs = (loaded: unknown) => {
  const source = loaded as Record<string, unknown>
  return { ...source, default: source.default ?? source, __esModule: true }
}

/** Carga solo los módulos que usa el bloque. Los que faltan se mockean y se reportan */
export const loadModules = async (dependencies: string[]) => {
  const modules = new Map<string, unknown>()
  const missing: string[] = []

  await Promise.all(
    dependencies.map(async (specifier) => {
      const loaded = await loadModule(specifier)
      if (loaded) {
        modules.set(specifier, toCommonJs(loaded))
      } else if (/\.(css|scss)$/.test(specifier)) {
        modules.set(specifier, {})
      } else {
        missing.push(specifier)
        modules.set(specifier, mockModule(specifier))
      }
    }),
  )

  return { requireModule: (specifier: string) => modules.get(specifier), missing }
}
