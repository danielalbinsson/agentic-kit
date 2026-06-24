import { useState } from 'react'

const GOAL = 'Plan a 3-day trip to Tokyo'
const PLAN = [
  'Find round-trip flights under $900',
  'Shortlist 3 hotels in Shibuya',
  'Draft a day-by-day itinerary',
]

export function IntentPreviewDemo() {
  const [approved, setApproved] = useState(false)

  return (
    <div className="demo-root demo-root--narrow">
      <div className="rounded-sm border border-hairline bg-canvas-card p-5">
        <p className="demo-step-eyebrow">Your goal</p>
        <p className="text-sm text-body">{GOAL}</p>

        <p className="demo-step-eyebrow mt-4">Proposed plan</p>
        <ol className="m-0 list-none p-0">
          {PLAN.map((step, i) => (
            <li key={step} className="flex items-baseline gap-2.5 py-1">
              <span className="font-mono text-xs text-accent-twilight">
                {i + 1}
              </span>
              <span className="text-sm text-body">{step}</span>
            </li>
          ))}
        </ol>

        {approved ? (
          <p className="mt-4 text-sm text-body">✓ Plan approved — starting now.</p>
        ) : (
          <div className="demo-actions">
            <button
              type="button"
              onClick={() => setApproved(true)}
              className="btn-primary-filled"
            >
              Approve plan
            </button>
            <button type="button" className="btn-outline">
              Adjust
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export const intentPreviewCode = `import { useState } from 'react'

const GOAL = 'Plan a 3-day trip to Tokyo'
const PLAN = [
  'Find round-trip flights under $900',
  'Shortlist 3 hotels in Shibuya',
  'Draft a day-by-day itinerary',
]

export function IntentPreview() {
  const [approved, setApproved] = useState(false)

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
        <p style={eyebrow}>Your goal</p>
        <p style={{ margin: 0, fontSize: 14, color: '#dadbdf' }}>{GOAL}</p>

        <p style={{ ...eyebrow, marginTop: 16 }}>Proposed plan</p>
        <ol style={{ margin: 0, padding: 0, listStyle: 'none' }}>
          {PLAN.map((step, i) => (
            <li
              key={step}
              style={{ display: 'flex', gap: 10, padding: '4px 0', fontSize: 14 }}
            >
              <span style={{ color: '#c4b5fd', fontFamily: 'monospace', fontSize: 12 }}>
                {i + 1}
              </span>
              <span style={{ color: '#dadbdf' }}>{step}</span>
            </li>
          ))}
        </ol>

        {approved ? (
          <p style={{ marginTop: 16, fontSize: 14, color: '#dadbdf' }}>
            ✓ Plan approved — starting now.
          </p>
        ) : (
          <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
            <button onClick={() => setApproved(true)} style={primaryBtn}>
              Approve plan
            </button>
            <button style={ghostBtn}>Adjust</button>
          </div>
        )}
      </div>
    </div>
  )
}

const eyebrow = {
  fontFamily: 'monospace',
  fontSize: 11,
  letterSpacing: '0.1em',
  textTransform: 'uppercase',
  color: '#90949b',
  margin: '0 0 8px',
}
const primaryBtn = {
  padding: '6px 14px',
  borderRadius: 9999,
  border: '1px solid #fff',
  background: '#fff',
  color: '#0a0a0a',
  cursor: 'pointer',
  fontSize: 14,
}
const ghostBtn = {
  padding: '6px 14px',
  borderRadius: 9999,
  border: '1px solid rgba(255,255,255,0.25)',
  background: 'transparent',
  color: '#fff',
  cursor: 'pointer',
  fontSize: 14,
}
`
