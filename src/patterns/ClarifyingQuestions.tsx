import { useState } from 'react'

const QUESTION = 'Before I start — which timeframe should I analyze?'
const OPTIONS = ['Last 7 days', 'Last 30 days', 'This quarter']

export function ClarifyingQuestionsDemo() {
  const [picked, setPicked] = useState<string | null>(null)

  return (
    <div className="demo-root demo-root--narrow">
      <div className="rounded-sm border border-hairline bg-canvas-card p-5">
        <p className="text-sm text-body">{QUESTION}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {OPTIONS.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => setPicked(opt)}
              aria-pressed={picked === opt}
              className={
                picked === opt ? 'btn-primary-filled' : 'btn-outline'
              }
            >
              {opt}
            </button>
          ))}
        </div>
        {picked && (
          <p className="mt-4 text-sm text-body-mid">
            Got it — analyzing{' '}
            <span className="text-body">{picked.toLowerCase()}</span>.
          </p>
        )}
      </div>
    </div>
  )
}

export const clarifyingQuestionsCode = `import { useState } from 'react'

const QUESTION = 'Before I start — which timeframe should I analyze?'
const OPTIONS = ['Last 7 days', 'Last 30 days', 'This quarter']

export function ClarifyingQuestions() {
  const [picked, setPicked] = useState<string | null>(null)

  return (
    <div style={{ maxWidth: 460, fontFamily: 'system-ui, sans-serif' }}>
      <div
        style={{
          border: '1px solid #212327',
          borderRadius: 8,
          background: '#191919',
          padding: 20,
        }}
      >
        <p style={{ margin: 0, fontSize: 14, color: '#dadbdf' }}>{QUESTION}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12 }}>
          {OPTIONS.map((opt) => {
            const active = picked === opt
            return (
              <button
                key={opt}
                onClick={() => setPicked(opt)}
                aria-pressed={active}
                style={{
                  padding: '6px 14px',
                  borderRadius: 9999,
                  fontSize: 14,
                  cursor: 'pointer',
                  border: active ? '1px solid #fff' : '1px solid rgba(255,255,255,0.25)',
                  background: active ? '#fff' : 'transparent',
                  color: active ? '#0a0a0a' : '#fff',
                }}
              >
                {opt}
              </button>
            )
          })}
        </div>
        {picked && (
          <p style={{ marginTop: 16, fontSize: 14, color: '#90949b' }}>
            Got it — analyzing {picked.toLowerCase()}.
          </p>
        )}
      </div>
    </div>
  )
}
`
