'use client'

import { Component as ReactComponent, useEffect, useRef, useState, type ReactNode } from 'react'
import { compileBlock, evaluateBlock, pickComponent } from '@/preview/compile'
import { resolveModules } from '@/preview/registry'

type BlockComponent = React.ComponentType<Record<string, unknown>>

type SandboxState = {
  Component: BlockComponent | null
  /** Bumped on every successful compile, so the error boundary resets. */
  version: number
  missing: string[]
}

export type SandboxIssue = { kind: 'compile' | 'runtime' | 'data'; message: string }

type BlockSandboxProps = {
  source: string
  props: Record<string, unknown>
  /** Extra issues to show, such as invalid mock JSON. */
  issues?: SandboxIssue[]
}

const COMPILE_DEBOUNCE_MS = 250

class RenderBoundary extends ReactComponent<
  { resetKey: string; onError: (error: Error) => void; children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error: Error) {
    this.props.onError(error)
  }

  componentDidUpdate(prev: { resetKey: string }) {
    if (prev.resetKey !== this.props.resetKey && this.state.failed) this.setState({ failed: false })
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}

/**
 * Compiles a stored Component.tsx in the browser and renders it with the given props.
 * A failed compile or render keeps the last good output and reports the error instead.
 */
export default function BlockSandbox({ source, props, issues = [] }: BlockSandboxProps) {
  const [state, setState] = useState<SandboxState>({ Component: null, version: 0, missing: [] })
  const [compileError, setCompileError] = useState<string | null>(null)
  const [runtimeError, setRuntimeError] = useState<string | null>(null)
  const [compiling, setCompiling] = useState(true)
  const run = useRef(0)

  useEffect(() => {
    const current = ++run.current
    setCompiling(true)

    const timer = setTimeout(async () => {
      try {
        const compiled = compileBlock(source)
        const { modules, missing } = await resolveModules(compiled.dependencies)
        if (current !== run.current) return

        const exports = evaluateBlock(compiled.code, (specifier) => {
          if (!modules.has(specifier)) throw new Error(`Module "${specifier}" was not preloaded`)
          return modules.get(specifier)
        })
        const Component = pickComponent(exports)
        if (!Component) throw new Error('Component.tsx does not export a React component')

        setState((prev) => ({ Component, version: prev.version + 1, missing }))
        setCompileError(null)
        setRuntimeError(null)
      } catch (error) {
        if (current === run.current) setCompileError((error as Error).message)
      } finally {
        if (current === run.current) setCompiling(false)
      }
    }, COMPILE_DEBOUNCE_MS)

    return () => clearTimeout(timer)
  }, [source])

  const propsKey = JSON.stringify(props)
  useEffect(() => setRuntimeError(null), [propsKey])

  const allIssues: SandboxIssue[] = [
    ...(compileError ? [{ kind: 'compile' as const, message: compileError }] : []),
    ...(runtimeError ? [{ kind: 'runtime' as const, message: runtimeError }] : []),
    ...issues,
  ]

  const { Component, version, missing } = state

  return (
    <>
      {Component && (
        <RenderBoundary
          resetKey={`${version}:${propsKey}`}
          onError={(error) => setRuntimeError(error.message)}
        >
          <Component {...props} />
        </RenderBoundary>
      )}
      {!Component && compiling && <SandboxNotice tone="info">Compiling block…</SandboxNotice>}
      <SandboxIssues issues={allIssues} missing={missing} />
    </>
  )
}

const ISSUE_LABEL: Record<SandboxIssue['kind'], string> = {
  compile: 'Component.tsx',
  runtime: 'Render',
  data: 'Mock data',
}

function SandboxIssues({ issues, missing }: { issues: SandboxIssue[]; missing: string[] }) {
  if (!issues.length && !missing.length) return null
  return (
    <div
      style={{
        position: 'fixed',
        left: 12,
        right: 12,
        bottom: 12,
        zIndex: 2147483647,
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        pointerEvents: 'none',
      }}
    >
      {issues.map((issue) => (
        <SandboxNotice key={issue.kind} tone="error" title={ISSUE_LABEL[issue.kind]}>
          {issue.message}
        </SandboxNotice>
      ))}
      {missing.length > 0 && (
        <SandboxNotice tone="warning" title="Not available in the preview">
          {missing.join(', ')}
        </SandboxNotice>
      )}
    </div>
  )
}

const TONES = {
  info: { border: '#3b82f6', background: 'rgba(30, 58, 138, 0.92)' },
  warning: { border: '#f97316', background: 'rgba(124, 45, 18, 0.92)' },
  error: { border: '#ef4444', background: 'rgba(69, 10, 10, 0.94)' },
}

function SandboxNotice({
  tone,
  title,
  children,
}: {
  tone: keyof typeof TONES
  title?: string
  children: ReactNode
}) {
  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      style={{
        pointerEvents: 'auto',
        border: `1px solid ${TONES[tone].border}`,
        background: TONES[tone].background,
        color: '#fff',
        borderRadius: 6,
        padding: '8px 12px',
        fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
        fontSize: 12,
        lineHeight: 1.5,
        whiteSpace: 'pre-wrap',
        maxHeight: '40vh',
        overflow: 'auto',
        margin: tone === 'info' ? 12 : 0,
      }}
    >
      {title && <strong style={{ display: 'block', marginBottom: 2 }}>{title}</strong>}
      {children}
    </div>
  )
}
