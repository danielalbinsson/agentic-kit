import { useState, type CSSProperties } from 'react'
import { DemoCaretRight, DemoCheck, DemoFile, DemoX } from './icons/demo-icons'

type Status = 'pending' | 'approved' | 'rejected'

const FILES = ['draft-notes.md', 'old-outline.md', 'scratch.tmp']

function Chevron({ open }: { open: boolean }) {
  return (
    <span className="demo-chevron" data-open={open ? 'true' : 'false'} aria-hidden>
      <DemoCaretRight className="demo-icon demo-icon--accent" />
    </span>
  )
}

function OutcomeIcon({ approved }: { approved: boolean }) {
  return (
    <span className="demo-outcome-icon" aria-hidden>
      {approved ? (
        <DemoCheck className="demo-icon" />
      ) : (
        <DemoX className="demo-icon demo-icon--muted" />
      )}
    </span>
  )
}

export function ActionConfirmDemo() {
  const [status, setStatus] = useState<Status>('pending')
  const [expanded, setExpanded] = useState(false)

  const reset = () => {
    setStatus('pending')
    setExpanded(false)
  }

  const phase = status === 'pending' ? 'pending' : 'resolved'

  return (
    <div className="demo-root demo-root--narrow">
      <div
        className="demo-card"
        data-status={status === 'pending' ? 'pending' : undefined}
        data-phase={phase}
      >
        <p className="text-sm leading-5 demo-muted">
          I'll <span className="demo-ink">delete 3 draft files</span> from your
          project.
        </p>
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="demo-link"
          aria-expanded={expanded}
        >
          <Chevron open={expanded} />
          {expanded ? 'hide details' : 'show details'}
        </button>
        <div className="demo-disclosure" data-open={expanded ? 'true' : 'false'}>
          <div className="demo-disclosure-inner">
            <ul className="demo-disclosure-list">
              {FILES.map((file, i) => (
                <li key={file} style={{ '--i': i } as CSSProperties}>
                  <span className="demo-file-item">
                    <DemoFile className="demo-icon demo-icon--muted" />
                    {file}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="demo-actions demo-actions--pending">
          <button
            type="button"
            onClick={() => setStatus('approved')}
            className="btn-primary-filled"
          >
            Approve
          </button>
          <button
            type="button"
            onClick={() => setStatus('rejected')}
            className="btn-outline"
          >
            Reject
          </button>
        </div>

        <div className="demo-actions demo-actions--resolved items-center">
          <span
            className={`text-sm ${status === 'approved' ? 'text-body' : 'demo-muted'}`}
          >
            <OutcomeIcon approved={status === 'approved'} />
            {status === 'approved'
              ? 'Done — 3 files deleted'
              : 'Cancelled — nothing changed'}
          </span>
          <button type="button" onClick={reset} className="btn-outline">
            {status === 'approved' ? 'Undo' : 'Reset'}
          </button>
        </div>
      </div>
    </div>
  )
}

export const actionConfirmCode = `import { useState } from 'react'

type Status = 'pending' | 'approved' | 'rejected'

const FILES = ['draft-notes.md', 'old-outline.md', 'scratch.tmp']

function Icon({ size = 16, children, ...props }) {
  return (
    <svg viewBox="0 0 256 256" width={size} height={size} fill="currentColor" aria-hidden {...props}>
      {children}
    </svg>
  )
}

function IconCaretRight({ size = 10 }) {
  return (
    <Icon size={size}>
      <path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z" />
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

function IconX({ size = 12 }) {
  return (
    <Icon size={size}>
      <path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z" />
    </Icon>
  )
}

function IconFile({ size = 12 }) {
  return (
    <Icon size={size}>
      <path d="M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM200,216H56V40h88V88a8,8,0,0,0,8,8h48V216Z" />
    </Icon>
  )
}

function Chevron({ open }) {
  return (
    <span className="chevron" data-open={open ? 'true' : 'false'} aria-hidden>
      <IconCaretRight />
    </span>
  )
}

function OutcomeIcon({ approved }) {
  return (
    <span className="outcome-icon" aria-hidden>
      {approved ? <IconCheck /> : <IconX />}
    </span>
  )
}

export function ActionConfirm() {
  const [status, setStatus] = useState('pending')
  const [expanded, setExpanded] = useState(false)
  const phase = status === 'pending' ? 'pending' : 'resolved'
  const reset = () => {
    setStatus('pending')
    setExpanded(false)
  }

  return (
    <div
      className="action-card"
      data-status={status === 'pending' ? 'pending' : undefined}
      data-phase={phase}
    >
      <p className="intent">
        I'll <strong>delete 3 draft files</strong> from your project.
      </p>
      <button
        type="button"
        className="disclosure-trigger"
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
      >
        <Chevron open={expanded} />
        {expanded ? 'hide details' : 'show details'}
      </button>
      <div className="disclosure" data-open={expanded ? 'true' : 'false'}>
        <div className="disclosure-inner">
          <ul className="file-list">
            {FILES.map((file, i) => (
              <li key={file} style={{ '--i': i }}>
                <span className="file-item">
                  <IconFile />
                  {file}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="actions actions--pending">
        <button type="button" className="btn-approve" onClick={() => setStatus('approved')}>
          Approve
        </button>
        <button type="button" className="btn-reject" onClick={() => setStatus('rejected')}>
          Reject
        </button>
      </div>
      <div className="actions actions--resolved">
        <span className={status === 'approved' ? 'outcome-ok' : 'outcome-cancel'}>
          <OutcomeIcon approved={status === 'approved'} />
          {status === 'approved' ? 'Done — 3 files deleted' : 'Cancelled — nothing changed'}
        </span>
        <button type="button" className="btn-undo" onClick={reset}>
          {status === 'approved' ? 'Undo' : 'Reset'}
        </button>
      </div>
    </div>
  )
}

/* CSS — icon paths match Phosphor regular; swap for @phosphor-icons/react if preferred
.action-card {
  position: relative;
  max-width: 28rem;
  padding: 1.5rem;
  border: 1px solid #212327;
  border-radius: 8px;
  background: #191919;
  transition: background-color 220ms cubic-bezier(0.22, 1, 0.36, 1);
}
.action-card[data-status='pending'] {
  background: #1a1c20;
  border-left: 2px solid #7c3aed;
}
.intent { margin: 0; font-size: 14px; line-height: 1.4; color: #90949b; }
.intent strong { color: #fff; font-weight: 400; }
.disclosure-trigger {
  margin-top: 8px; padding: 0; border: none; background: none;
  font-size: 14px; color: #c4b5fd; cursor: pointer;
  display: inline-flex; align-items: center;
}
.disclosure-trigger:focus-visible {
  outline: 2px solid #c4b5fd; outline-offset: 2px;
}
.chevron { display: inline-flex; margin-right: 4px; color: #c4b5fd;
  transition: transform 150ms cubic-bezier(0.22, 1, 0.36, 1); }
.chevron[data-open='true'] { transform: rotate(90deg); }
.file-item { display: inline-flex; align-items: center; gap: 6px; color: #90949b; }
.disclosure {
  display: grid; grid-template-rows: 0fr;
  transition: grid-template-rows 220ms cubic-bezier(0.22, 1, 0.36, 1);
}
.disclosure[data-open='true'] { grid-template-rows: 1fr; }
.disclosure-inner { overflow: hidden; }
.file-list {
  margin: 8px 0 0; padding-left: 18px;
  font-size: 14px; line-height: 1.7; color: #90949b;
  opacity: 0; transition: opacity 220ms cubic-bezier(0.22, 1, 0.36, 1);
}
.disclosure[data-open='true'] .file-list { opacity: 1; }
.file-list li {
  opacity: 0; transform: translateY(4px);
  transition: opacity 150ms cubic-bezier(0.22, 1, 0.36, 1),
    transform 150ms cubic-bezier(0.22, 1, 0.36, 1);
  transition-delay: calc(var(--i, 0) * 50ms);
}
.disclosure[data-open='true'] .file-list li { opacity: 1; transform: translateY(0); }
.actions { display: flex; gap: 8px; margin-top: 16px; }
.action-card[data-phase='resolved'] .actions--pending {
  opacity: 0; transform: scale(0.96); pointer-events: none; position: absolute;
}
.action-card[data-phase='pending'] .actions--resolved { display: none; }
.action-card[data-phase='resolved'] .actions--resolved {
  display: flex; align-items: center;
  animation: fade-in 220ms cubic-bezier(0.22, 1, 0.36, 1);
}
.btn-approve, .btn-reject, .btn-undo {
  padding: 4px 12px; font-size: 14px; border-radius: 9999px; cursor: pointer;
}
.btn-approve {
  border: 1px solid #fff; background: #fff; color: #0a0a0a;
}
.btn-reject, .btn-undo {
  border: 1px solid rgba(255,255,255,0.25); background: transparent; color: #fff;
}
.btn-approve:active, .btn-reject:active, .btn-undo:active { transform: scale(0.98); }
.outcome-icon {
  display: inline-flex; margin-right: 6px; vertical-align: middle;
  animation: icon-in 320ms cubic-bezier(0.22, 1, 0.36, 1);
}
.outcome-cancel .outcome-icon { color: #90949b; }
.outcome-ok { font-size: 14px; color: #dadbdf; }
.outcome-cancel { font-size: 14px; color: #90949b; }
@keyframes fade-in {
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes icon-in {
  from { opacity: 0; transform: scale(0.85); }
  to { opacity: 1; transform: scale(1); }
}
@media (prefers-reduced-motion: reduce) {
  .action-card, .disclosure, .file-list, .file-list li,
  .chevron, .actions--resolved, .outcome-icon {
    transition: none; animation: none;
  }
  .action-card[data-phase='resolved'] .actions--pending { display: none; }
}
*/
`
