import { useEffect, useState, type CSSProperties } from 'react'
import { DemoBrain } from './icons/demo-icons'

const STEPS = [
  { label: 'Thinking', detail: '' },
  { label: 'Reasoning about your request', detail: '' },
  {
    label: 'Reasoning about your request',
    detail: 'Comparing the three options against your stated budget…',
  },
]

function Dots() {
  return (
    <span className="demo-dots" aria-hidden>
      {[0, 1, 2].map((d) => (
        <span key={d} className="demo-dot-wave" style={{ '--i': d } as CSSProperties} />
      ))}
    </span>
  )
}

function ThinkingIcon({ step }: { step: number }) {
  if (step === 0) {
    return <DemoBrain className="demo-icon demo-icon--accent" aria-hidden />
  }
  return <Dots />
}

export function ThinkingStateDemo() {
  const [step, setStep] = useState(0)

  useEffect(() => {
    if (step >= STEPS.length - 1) return
    const id = setTimeout(() => setStep((s) => s + 1), 1100)
    return () => clearTimeout(id)
  }, [step])

  const current = STEPS[step]

  return (
    <div className="demo-root">
      <p className="demo-step-eyebrow" aria-live="polite">
        Step {step + 1} of {STEPS.length}
      </p>
      <div className="demo-row">
        <ThinkingIcon step={step} />
        <div className="demo-label-wrap">
          <span key={step} className="demo-label">
            {current.label}
          </span>
        </div>
      </div>
      <div
        className="demo-reasoning"
        data-open={current.detail ? 'true' : 'false'}
      >
        <div className="demo-reasoning-inner">
          {current.detail && (
            <p className="demo-reasoning-text">{current.detail}</p>
          )}
        </div>
      </div>
      <button onClick={() => setStep(0)} className="btn-outline mt-4">
        replay
      </button>
    </div>
  )
}

export const thinkingStateCode = `import { useEffect, useState } from 'react'

const STEPS = [
  { label: 'Thinking', detail: '' },
  { label: 'Reasoning about your request', detail: '' },
  {
    label: 'Reasoning about your request',
    detail: 'Comparing the three options against your stated budget…',
  },
]

function Dots() {
  return (
    <span className="dots" aria-hidden>
      {[0, 1, 2].map((d) => (
        <span key={d} className="dot" style={{ '--i': d }} />
      ))}
    </span>
  )
}

export function ThinkingState() {
  const [step, setStep] = useState(0)

  useEffect(() => {
    if (step >= STEPS.length - 1) return
    const id = setTimeout(() => setStep((s) => s + 1), 1100)
    return () => clearTimeout(id)
  }, [step])

  const current = STEPS[step]

  return (
    <div>
      <p className="step-eyebrow" aria-live="polite">
        Step {step + 1} of {STEPS.length}
      </p>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <Dots />
        <div className="label-wrap">
          <span key={step} className="label">
            {current.label}
          </span>
        </div>
      </div>
      <div className="reasoning" data-open={current.detail ? 'true' : 'false'}>
        <div className="reasoning-inner">
          {current.detail && <p className="reasoning-text">{current.detail}</p>}
        </div>
      </div>
    </div>
  )
}

/* CSS
.step-eyebrow {
  margin: 0 0 8px;
  font-family: ui-monospace, monospace;
  font-size: 11px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #90949b;
}
.dots { display: inline-flex; gap: 4px; align-items: center; }
.dot {
  width: 6px; height: 6px; border-radius: 50%;
  background: #7c3aed;
  animation: dot-wave 600ms cubic-bezier(0.4, 0, 0.2, 1) infinite;
  animation-delay: calc(var(--i, 0) * 140ms);
}
.label-wrap { min-height: 20px; }
.label {
  font-size: 14px; color: #c4b5fd;
  animation: label-in 220ms cubic-bezier(0.22, 1, 0.36, 1);
}
.reasoning {
  display: grid; grid-template-rows: 0fr; opacity: 0;
  margin-top: 10px; padding-left: 26px;
  transition: grid-template-rows 220ms cubic-bezier(0.22, 1, 0.36, 1),
    opacity 220ms cubic-bezier(0.22, 1, 0.36, 1);
}
.reasoning[data-open='true'] { grid-template-rows: 1fr; opacity: 1; }
.reasoning-inner { overflow: hidden; }
.reasoning-text { margin: 0; font-size: 14px; line-height: 1.6; color: #90949b; }
@keyframes dot-wave {
  0%, 100% { opacity: 0.35; transform: scale(0.6); }
  50% { opacity: 1; transform: scale(1); }
}
@keyframes label-in {
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: translateY(0); }
}
@media (prefers-reduced-motion: reduce) {
  .dot, .label, .reasoning { animation: none; transition: none; }
  .reasoning[data-open='true'] { opacity: 1; grid-template-rows: 1fr; }
}
*/
`
