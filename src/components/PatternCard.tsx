import { useState } from 'react'
import type { Pattern } from '../lib/types'
import { CodeBlock } from './CodeBlock'

const ICON_PATTERNS = new Set([
  'action-confirm',
  'context-panel',
  'thinking-state',
  'tool-call',
  'progress-ledger',
])

export function PatternCard({ pattern }: { pattern: Pattern }) {
  const { id, title, tagline, description, Demo, code, specName, specUrl } =
    pattern
  const [runKey, setRunKey] = useState(0)

  return (
    <section
      id={id}
      className="flex h-full scroll-mt-[calc(7.25rem+env(safe-area-inset-top,0px))] flex-col rounded-sm border border-hairline bg-canvas-card p-5 md:scroll-mt-20 md:p-6"
    >
      <header className="mb-6">
        <p className="eyebrow-mono text-ink">{tagline}</p>
        <h2 className="text-display-sm mt-3 text-ink">{title}</h2>
        <p className="mt-3 text-sm leading-5 text-body">{description}</p>
      </header>

      <div className="flex-1 rounded-sm border border-hairline bg-canvas-mid p-4 sm:p-5">
        <Demo key={runKey} />
      </div>

      {pattern.replayable ? (
        <div className="mt-3 mb-5">
          <button
            type="button"
            onClick={() => setRunKey((k) => k + 1)}
            className="btn-outline"
          >
            replay
          </button>
        </div>
      ) : (
        <div className="mb-5" />
      )}

      <CodeBlock code={code} />

      {ICON_PATTERNS.has(id) && (
        <p className="mt-4 text-xs leading-5 text-body-mid">
          Demo uses{' '}
          <a
            href="https://phosphoricons.com"
            target="_blank"
            rel="noreferrer"
            className="text-body underline decoration-hairline underline-offset-2"
          >
            Phosphor Icons
          </a>
          . Copied code ships inline SVG with the same paths — no icon library
          required. Swap in your own icons or install{' '}
          <code className="text-body">@phosphor-icons/react</code> if you prefer.
        </p>
      )}

      <a
        href={specUrl}
        target="_blank"
        rel="noreferrer"
        className="btn-outline mt-5 text-sm"
      >
        Spec: {specName} on agentic-ux.com <span aria-hidden>↗</span>
      </a>
    </section>
  )
}
