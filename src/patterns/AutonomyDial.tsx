import { useState } from 'react'

const LEVELS = ['Manual', 'Suggest', 'Auto'] as const
type Level = (typeof LEVELS)[number]

const BEHAVIOR: Record<Level, string> = {
  Manual: 'I wait for you to run each step yourself.',
  Suggest: 'I propose each action and ask before doing it.',
  Auto: 'I complete the whole task and report back when done.',
}

export function AutonomyDialDemo() {
  const [level, setLevel] = useState<Level>('Suggest')

  return (
    <div className="demo-root demo-root--narrow">
      <div
        role="radiogroup"
        aria-label="Autonomy level"
        className="inline-flex rounded-pill border border-hairline p-1"
      >
        {LEVELS.map((l) => (
          <button
            key={l}
            type="button"
            role="radio"
            aria-checked={level === l}
            onClick={() => setLevel(l)}
            className={`rounded-pill px-3.5 py-1.5 text-sm transition-colors ${
              level === l
                ? 'bg-ink text-on-primary'
                : 'text-body-mid hover:text-ink'
            }`}
          >
            {l}
          </button>
        ))}
      </div>
      <p className="mt-4 text-sm leading-6 text-body">{BEHAVIOR[level]}</p>
    </div>
  )
}

export const autonomyDialCode = `import { useState } from 'react'

const LEVELS = ['Manual', 'Suggest', 'Auto'] as const
type Level = (typeof LEVELS)[number]

const BEHAVIOR: Record<Level, string> = {
  Manual: 'I wait for you to run each step yourself.',
  Suggest: 'I propose each action and ask before doing it.',
  Auto: 'I complete the whole task and report back when done.',
}

export function AutonomyDial() {
  const [level, setLevel] = useState<Level>('Suggest')

  return (
    <div style={{ maxWidth: 460, fontFamily: 'system-ui, sans-serif' }}>
      <div
        role="radiogroup"
        aria-label="Autonomy level"
        style={{
          display: 'inline-flex',
          border: '1px solid #212327',
          borderRadius: 9999,
          padding: 4,
        }}
      >
        {LEVELS.map((l) => {
          const active = level === l
          return (
            <button
              key={l}
              role="radio"
              aria-checked={active}
              onClick={() => setLevel(l)}
              style={{
                padding: '6px 14px',
                borderRadius: 9999,
                fontSize: 14,
                cursor: 'pointer',
                border: 'none',
                background: active ? '#fff' : 'transparent',
                color: active ? '#0a0a0a' : '#90949b',
              }}
            >
              {l}
            </button>
          )
        })}
      </div>
      <p style={{ marginTop: 16, fontSize: 14, lineHeight: 1.6, color: '#dadbdf' }}>
        {BEHAVIOR[level]}
      </p>
    </div>
  )
}
`
