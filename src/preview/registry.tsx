'use client'

import { forwardRef, type ComponentProps } from 'react'
import NextImage from 'next/image'
import { kitModules } from '@/preview/kit/modules'

type Loader = () => Promise<unknown>

/**
 * next/image without the optimizer: mock data can point at any host, and the preview
 * must not depend on `images.remotePatterns`.
 */
const PreviewImage = forwardRef<HTMLImageElement, ComponentProps<typeof NextImage>>(
  function PreviewImage(props, ref) {
    return <NextImage {...props} ref={ref} unoptimized />
  },
)

/** npm packages a stored block may import. Loaded on demand. */
const packageModules: Record<string, Loader> = {
  react: () => import('react'),
  'react/jsx-runtime': () => import('react/jsx-runtime'),
  'react-dom': () => import('react-dom'),
  'next/link': () => import('next/link'),
  'next/image': async () => ({ __esModule: true, default: PreviewImage }),
  'next/navigation': () => import('next/navigation'),
  '@phosphor-icons/react': () => import('@phosphor-icons/react'),
  '@phosphor-icons/react/dist/ssr': () => import('@phosphor-icons/react'),
  'class-variance-authority': () => import('class-variance-authority'),
  clsx: () => import('clsx'),
  'tailwind-merge': () => import('tailwind-merge'),
  sonner: () => import('sonner'),
  lodash: () => import('lodash'),
  'react-hook-form': () => import('react-hook-form'),
  '@hookform/resolvers/zod': () => import('@hookform/resolvers/zod'),
  zod: () => import('zod'),
  leaflet: () => import('leaflet'),
  'embla-carousel-react': () => import('embla-carousel-react'),
  'embla-carousel-autoplay': () => import('embla-carousel-autoplay'),
  'yet-another-react-lightbox': () => import('yet-another-react-lightbox'),
}

/** Type-only modules of the template. They vanish when compiled, but a value import must not crash. */
const TYPE_ONLY = new Set(['@/types/blocks', '@/types/queries', '@/payload-types', '@/config/types'])

const loaders: Record<string, Loader> = { ...packageModules, ...kitModules }

export type ResolvedModules = {
  modules: Map<string, unknown>
  /** Specifiers that are not available in the bank and were replaced by a placeholder. */
  missing: string[]
}

const normalize = (mod: unknown): unknown => {
  if (mod && typeof mod === 'object' && '__esModule' in mod) return mod
  if (mod && typeof mod === 'object') {
    const ns = mod as Record<string, unknown>
    return { ...ns, __esModule: true, default: 'default' in ns ? ns.default : ns }
  }
  return { __esModule: true, default: mod }
}

/** Renders in place of a component whose module is not available in the preview. */
const missingComponent = (specifier: string, name: string) => {
  function MissingModule({ children }: { children?: React.ReactNode }) {
    return (
      <div
        data-missing-module={specifier}
        style={{
          border: '1px dashed #f97316',
          padding: 8,
          fontFamily: 'monospace',
          fontSize: 12,
          color: '#f97316',
        }}
      >
        {`<${name}/> from "${specifier}" is not available in the preview`}
        {children}
      </div>
    )
  }
  return MissingModule
}

const missingModule = (specifier: string) => {
  if (/\.(css|scss|sass)$/.test(specifier)) return { __esModule: true, default: {} }
  if (specifier.endsWith('.json')) return { __esModule: true, default: {} }
  return new Proxy(
    { __esModule: true },
    {
      get(target, key) {
        if (key === '__esModule') return true
        if (typeof key !== 'string' || key === 'then') return undefined
        return missingComponent(specifier, key === 'default' ? specifier.split('/').pop()! : key)
      },
    },
  )
}

/** Load every module a compiled block requires. Unknown ones become placeholders. */
export async function resolveModules(specifiers: string[]): Promise<ResolvedModules> {
  const modules = new Map<string, unknown>()
  const missing: string[] = []

  await Promise.all(
    specifiers.map(async (specifier) => {
      if (/\.(css|scss|sass)$/.test(specifier)) {
        modules.set(specifier, { __esModule: true, default: {} })
        return
      }
      if (TYPE_ONLY.has(specifier)) {
        modules.set(specifier, { __esModule: true })
        return
      }
      const load = loaders[specifier]
      if (!load) {
        missing.push(specifier)
        modules.set(specifier, missingModule(specifier))
        return
      }
      modules.set(specifier, normalize(await load()))
    }),
  )

  return { modules, missing }
}
