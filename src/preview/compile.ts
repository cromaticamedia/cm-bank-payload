import type { ComponentType } from 'react'
import { transform } from 'sucrase'

export type BlockComponent = ComponentType<Record<string, unknown>>

/** Convierte el TSX guardado en JavaScript que el navegador puede ejecutar */
export const compileBlock = (source: string) => {
  const { code } = transform(source, {
    transforms: ['typescript', 'jsx', 'imports'],
    jsxRuntime: 'automatic',
    production: true,
  })

  const dependencies = [...code.matchAll(/\brequire\((['"])([^'"]+)\1\)/g)].map((match) => match[2])

  return { code, dependencies: [...new Set(dependencies)] }
}

/** Ejecuta el código compilado y devuelve el componente que exporta */
export const evaluateBlock = (
  code: string,
  requireModule: (specifier: string) => unknown,
): BlockComponent => {
  const blockModule: { exports: Record<string, unknown> } = { exports: {} }
  const run = new Function('require', 'module', 'exports', code)
  run(requireModule, blockModule, blockModule.exports)

  const { default: defaultExport, ...named } = blockModule.exports
  const component = defaultExport ?? Object.values(named).find((item) => typeof item === 'function')

  if (!component) throw new Error('Component.tsx no exporta ningún componente')
  return component as BlockComponent
}
