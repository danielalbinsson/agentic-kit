import { useState } from 'react'

type Outcome = 'blocked' | 'escalated' | 'retrying'

export function EscalationPathwayDemo() {
  const [outcome, setOutcome] = useState<Outcome>('blocked')

  return (
    <div className="demo-root demo-root--narrow">
      <div className="rounded-sm border border-hairline bg-canvas-card p-5">
        <p className="text-sm leading-6 text-body">
          I can't finish this on my own — issuing the refund needs human
          approval.
        </p>

        {outcome === 'blocked' && (
          <div className="demo-actions">
            <button
              type="button"
              onClick={() => setOutcome('escalated')}
              className="btn-primary-filled"
            >
              Hand off to a teammate
            </button>
            <button
              type="button"
              onClick={() => setOutcome('retrying')}
              className="btn-outline"
            >
              Try another way
            </button>
          </div>
        )}

        {outcome === 'escalated' && (
          <p className="mt-4 text-sm text-body">
            ✓ Escalated to <span className="text-ink">Sarah (Finance)</span>. I'll
            notify you when she responds.
          </p>
        )}

        {outcome === 'retrying' && (
          <p className="mt-4 text-sm text-body-mid">
            Looking for a path I can complete without approval…
          </p>
        )}
      </div>
    </div>
  )
}

export const escalationPathwayCode = `import { useState } from 'react'

type Outcome = 'blocked' | 'escalated' | 'retrying'

export function EscalationPathway() {
  const [outcome, setOutcome] = useState<Outcome>('blocked')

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
        <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: '#dadbdf' }}>
          I can't finish this on my own — issuing the refund needs human approval.
        </p>

        {outcome === 'blocked' && (
          <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
            <button onClick={() => setOutcome('escalated')} style={primaryBtn}>
              Hand off to a teammate
            </button>
            <button onClick={() => setOutcome('retrying')} style={ghostBtn}>
              Try another way
            </button>
          </div>
        )}

        {outcome === 'escalated' && (
          <p style={{ marginTop: 16, fontSize: 14, color: '#dadbdf' }}>
            ✓ Escalated to <strong style={{ fontWeight: 400, color: '#fff' }}>Sarah (Finance)</strong>.
            I'll notify you when she responds.
          </p>
        )}

        {outcome === 'retrying' && (
          <p style={{ marginTop: 16, fontSize: 14, color: '#90949b' }}>
            Looking for a path I can complete without approval…
          </p>
        )}
      </div>
    </div>
  )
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
