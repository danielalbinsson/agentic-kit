import { Highlight, themes } from 'prism-react-renderer'
import { useState } from 'react'
import { useCopy } from '../lib/useCopy'

interface CodeBlockProps {
  code: string
  language?: string
}

export function CodeBlock({ code, language = 'tsx' }: CodeBlockProps) {
  const { copied, copy } = useCopy()
  const [open, setOpen] = useState(false)

  return (
    <div className="overflow-hidden rounded-sm border border-hairline bg-canvas-mid">
      <div className="flex items-center justify-between border-b border-hairline px-4 py-2">
        <button
          onClick={() => setOpen((v) => !v)}
          className="font-mono text-xs tracking-[0.08em] text-body hover:text-ink transition-colors"
          aria-expanded={open}
        >
          {open ? '▾ hide source' : '▸ view source'}
          <span className="ml-2 text-body-mid">{language}</span>
        </button>
        <button
          onClick={() => copy(code)}
          className="btn-outline text-xs"
          aria-label={copied ? 'Code copied' : 'Copy component code'}
        >
          {copied ? 'copied ✓' : 'copy code'}
        </button>
      </div>
      {open && (
        <Highlight theme={themes.vsDark} code={code.trim()} language={language}>
          {({ style, tokens, getLineProps, getTokenProps }) => (
            <pre
              className="overflow-x-auto p-4 text-[13px] leading-relaxed"
              style={{ ...style, background: 'transparent' }}
            >
              {tokens.map((line, i) => {
                const lineProps = getLineProps({ line })
                return (
                  <div key={i} {...lineProps}>
                    <span className="inline-block w-8 select-none pr-3 text-right text-body-mid/40">
                      {i + 1}
                    </span>
                    {line.map((token, key) => {
                      const tokenProps = getTokenProps({ token })
                      return <span key={key} {...tokenProps} />
                    })}
                  </div>
                )
              })}
            </pre>
          )}
        </Highlight>
      )}
    </div>
  )
}
