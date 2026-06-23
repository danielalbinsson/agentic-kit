import { useState } from 'react'
import { DemoCheck, DemoMagnifyingGlass } from './icons/demo-icons'

type Phase = 'idle' | 'calling' | 'done'

const STATUS_LABEL = { idle: 'Idle', calling: 'Running', done: 'Complete' } as const

export function ToolCallDemo() {
  const [phase, setPhase] = useState<Phase>('idle')

  const run = () => {
    setPhase('calling')
    setTimeout(() => setPhase('done'), 1400)
  }

  return (
    <div className="demo-root demo-root--narrow">
      <div className="demo-card demo-card--flush">
        <div
          className={`demo-tool-head ${phase === 'done' ? 'demo-tool-head--done' : ''}`}
        >
          <span className="demo-tool-name-wrap">
            <DemoMagnifyingGlass className="demo-icon demo-icon--accent" />
            <code className="text-[13px] demo-mono demo-accent">search_web()</code>
          </span>
          {(phase === 'calling' || phase === 'done') && (
            <div className="demo-tool-indicator" data-phase={phase}>
              {phase === 'calling' && (
                <span className="demo-spinner" aria-hidden />
              )}
              {phase === 'done' && (
                <span className="demo-check" aria-label="Complete">
                  <DemoCheck className="demo-icon" />
                </span>
              )}
            </div>
          )}
          <span className="demo-tool-status" data-phase={phase}>
            {STATUS_LABEL[phase]}
          </span>
        </div>
        <div
          className="demo-tool-result-wrap"
          data-open={phase === 'done' ? 'true' : 'false'}
        >
          <div className="demo-tool-result-inner">
            <div className="demo-tool-result">
              3 results · top hit: &quot;Designing for AI agents (2026)&quot;
            </div>
          </div>
        </div>
      </div>
      <button
        type="button"
        onClick={run}
        disabled={phase === 'calling'}
        className="btn-outline mt-4"
      >
        {phase === 'idle'
          ? 'run tool call'
          : phase === 'calling'
            ? 'running…'
            : 'run again'}
      </button>
    </div>
  )
}

export const toolCallCode = `import { useState } from 'react'

type Phase = 'idle' | 'calling' | 'done'

const STATUS_LABEL = { idle: 'Idle', calling: 'Running', done: 'Complete' } as const

function Icon({ size = 16, children, ...props }) {
  return (
    <svg viewBox="0 0 256 256" width={size} height={size} fill="currentColor" aria-hidden {...props}>
      {children}
    </svg>
  )
}

function IconMagnifyingGlass({ size = 14 }) {
  return (
    <Icon size={size}>
      <path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z" />
    </Icon>
  )
}

function IconCheck({ size = 12 }) {
  return (
    <Icon size={size}>
      <path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z" />
    </Icon>
  )
}

export function ToolCall() {
  const [phase, setPhase] = useState<Phase>('idle')

  const run = () => {
    setPhase('calling')
    setTimeout(() => setPhase('done'), 1400)
  }

  return (
    <div className="tool-card">
      <div className={\`tool-head\${phase === 'done' ? ' tool-head--done' : ''}\`}>
        <span className="tool-name-wrap">
          <IconMagnifyingGlass />
          <code className="tool-name">search_web()</code>
        </span>
        {(phase === 'calling' || phase === 'done') && (
          <div className="tool-indicator" data-phase={phase}>
            {phase === 'calling' && <span className="spinner" aria-hidden />}
            {phase === 'done' && (
              <span className="check" aria-label="Complete">
                <IconCheck />
              </span>
            )}
          </div>
        )}
        <span className="status-chip" data-phase={phase}>{STATUS_LABEL[phase]}</span>
      </div>
      <div className="result-wrap" data-open={phase === 'done' ? 'true' : 'false'}>
        <div className="result-inner">
          <div className="tool-result">
            3 results · top hit: "Designing for AI agents (2026)"
          </div>
        </div>
      </div>
      <button onClick={run} disabled={phase === 'calling'}>
        {phase === 'idle' ? 'run tool call' : phase === 'calling' ? 'running…' : 'run again'}
      </button>
    </div>
  )
}

/* CSS — icon paths match Phosphor regular; swap for @phosphor-icons/react if preferred
.tool-card {
  max-width: 28rem; border: 1px solid #212327; border-radius: 8px;
  background: #191919; overflow: hidden;
}
.tool-head {
  display: flex; align-items: center; gap: 10px; padding: 12px 16px;
  position: relative;
}
.tool-head--done { border-bottom: 1px solid #212327; }
.tool-name-wrap { display: inline-flex; align-items: center; gap: 6px; color: #c4b5fd; }
.tool-name {
  font-family: ui-monospace, monospace; font-size: 13px;
  letter-spacing: 0.08em; color: #c4b5fd;
}
.tool-indicator { position: relative; width: 16px; height: 16px; flex-shrink: 0; }
.tool-indicator > span {
  position: absolute; inset: 0; display: grid; place-items: center;
  transition: opacity 150ms cubic-bezier(0.22, 1, 0.36, 1),
    transform 150ms cubic-bezier(0.22, 1, 0.36, 1);
}
.spinner {
  width: 13px; height: 13px; border-radius: 50%;
  border: 2px solid #363a3f; border-top-color: #7c3aed;
  animation: spin 0.7s linear infinite;
}
.check { opacity: 0; transform: scale(0.85); color: #dadbdf; }
.tool-indicator[data-phase='calling'] .spinner { opacity: 1; }
.tool-indicator[data-phase='done'] .spinner { opacity: 0; }
.tool-indicator[data-phase='done'] .check { opacity: 1; transform: scale(1); }
.status-chip {
  margin-left: auto; font-family: ui-monospace, monospace;
  font-size: 10px; letter-spacing: 0.1em; text-transform: uppercase;
  color: #90949b; padding: 2px 8px;
  border: 1px solid #212327; border-radius: 9999px;
}
.status-chip[data-phase='calling'] {
  animation: pulse-opacity 1.2s cubic-bezier(0.4, 0, 0.2, 1) infinite;
}
.status-chip[data-phase='done'] { color: #dadbdf; }
.result-wrap {
  display: grid; grid-template-rows: 0fr; opacity: 0;
  transition: grid-template-rows 220ms cubic-bezier(0.22, 1, 0.36, 1),
    opacity 220ms cubic-bezier(0.22, 1, 0.36, 1);
}
.result-wrap[data-open='true'] { grid-template-rows: 1fr; opacity: 1; }
.result-inner { overflow: hidden; }
.tool-result {
  padding: 12px 16px; font-size: 14px; line-height: 1.6; color: #90949b;
  transform: translateY(6px);
  transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
}
.result-wrap[data-open='true'] .tool-result { transform: translateY(0); }
@keyframes spin { to { transform: rotate(360deg); } }
@keyframes pulse-opacity {
  0%, 100% { opacity: 1; } 50% { opacity: 0.5; }
}
@media (prefers-reduced-motion: reduce) {
  .spinner, .status-chip, .result-wrap, .tool-result, .tool-indicator > span {
    animation: none; transition: none;
  }
  .result-wrap[data-open='true'] { opacity: 1; grid-template-rows: 1fr; }
  .result-wrap[data-open='true'] .tool-result { transform: none; }
}
*/
`
