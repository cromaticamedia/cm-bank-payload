import { transform } from 'sucrase'

export type CompiledModule = {
  code: string
  /** Every module specifier the compiled code requires, in order of appearance. */
  dependencies: string[]
}

/**
 * Compile a stored Component.tsx into CommonJS that can be evaluated in the browser.
 * Type-only imports are dropped by the TypeScript transform, so `@/types/blocks`
 * or `@/payload-types` never need to exist at runtime.
 */
export function compileBlock(source: string): CompiledModule {
  const { code } = transform(source, {
    transforms: ['typescript', 'jsx', 'imports'],
    jsxRuntime: 'automatic',
    production: true,
    filePath: 'Component.tsx',
  })

  const dependencies = new Set<string>()
  for (const match of code.matchAll(/\brequire\((['"])([^'"]+)\1\)/g)) {
    dependencies.add(match[2])
  }

  return { code, dependencies: [...dependencies] }
}

type ModuleRecord = { exports: Record<string, unknown> }

/** Evaluate compiled code with a synchronous `require` and return its exports. */
export function evaluateBlock(
  code: string,
  requireModule: (specifier: string) => unknown,
): Record<string, unknown> {
  const module: ModuleRecord = { exports: {} }
  // eslint-disable-next-line @typescript-eslint/no-implied-eval
  const run = new Function('require', 'module', 'exports', code)
  run(requireModule, module, module.exports)
  return module.exports
}

/** Pick the component a block file exports: its default export, else its first exported function. */
export function pickComponent(exports: Record<string, unknown>): React.ComponentType<any> | null {
  if (typeof exports.default === 'function') return exports.default as React.ComponentType<any>
  if (exports.default && typeof exports.default === 'object' && '$$typeof' in exports.default) {
    return exports.default as unknown as React.ComponentType<any>
  }
  const named = Object.values(exports).find((value) => typeof value === 'function')
  return (named as React.ComponentType<any>) ?? null
}
