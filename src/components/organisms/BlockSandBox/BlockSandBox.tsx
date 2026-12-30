'use client'

import { Component, useEffect, useMemo, useState, type ReactNode } from 'react'
import { compileBlock, evaluateBlock, type BlockComponent } from '@/preview/compile'
import { loadModules } from '@/preview/registry'

type BlockSandboxProps = {
  source: string
  mockData?: string | null
}

type Compiled = {
  Block: BlockComponent | null
  missing: string[]
  error: string | null
}

const PreviewError = ({ message }: { message: string }) => (
  <pre style={{ padding: 16, color: '#b91c1c', whiteSpace: 'pre-wrap' }}>{message}</pre>
)

const MissingModules = ({ missing }: { missing: string[] }) => (
  <p
    style={{
      position: 'fixed',
      inset: 'auto 12px 12px',
      zIndex: 9999,
      padding: '8px 12px',
      borderRadius: 6,
      background: '#7c2d12',
      color: '#fff',
      fontSize: 12,
    }}
  >
    Mockeado en el preview: {missing.join(', ')}
  </p>
)

/** Evita que un error al pintar el bloque deje el iframe en blanco */
class RenderBoundary extends Component<{ children: ReactNode }, { error: string | null }> {
  state = { error: null }

  static getDerivedStateFromError(error: Error) {
    return { error: error.message }
  }

  render() {
    if (this.state.error) return <PreviewError message={`Render: ${this.state.error}`} />
    return this.props.children
  }
}

const compile = async (source: string): Promise<Compiled> => {
  try {
    const { code, dependencies } = compileBlock(source)
    const { requireModule, missing } = await loadModules(dependencies)
    return { Block: evaluateBlock(code, requireModule), missing, error: null }
  } catch (error) {
    return { Block: null, missing: [], error: `Component.tsx: ${(error as Error).message}` }
  }
}

const parseMock = (mockData?: string | null) => {
  try {
    return { props: JSON.parse(mockData || '{}') as Record<string, unknown>, error: null }
  } catch (error) {
    return { props: {}, error: `Mock data: ${(error as Error).message}` }
  }
}

const BlockSandbox = ({ source, mockData }: BlockSandboxProps) => {
  const [compiled, setCompiled] = useState<Compiled | null>(null)
  const mock = useMemo(() => parseMock(mockData), [mockData])

  useEffect(() => {
    let isCurrent = true
    void compile(source).then((result) => {
      // Si el código cambió mientras cargaba, este resultado ya no sirve
      if (isCurrent) setCompiled(result)
    })
    return () => {
      isCurrent = false
    }
  }, [source])

  if (!compiled) return null

  const error = compiled.error ?? mock.error
  if (error || !compiled.Block) return <PreviewError message={error ?? ''} />

  const { Block, missing } = compiled

  // La key reinicia el boundary cuando cambia el código o el mock
  return (
    <>
      <RenderBoundary key={`${source}${mockData}`}>
        <Block locale="en" {...mock.props} />
      </RenderBoundary>
      {missing.length > 0 && <MissingModules missing={missing} />}
    </>
  )
}

export default BlockSandbox
