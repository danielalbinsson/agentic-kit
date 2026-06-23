import { useEffect, useRef, useState, type CSSProperties } from 'react'
import {
  DemoCheck,
  DemoCircle,
  DemoCircleDashed,
} from './icons/demo-icons'

const PLAN = [
  'Read the project brief',
  'Draft the outline',
  'Write the first section',
  'Review for tone',
]

function LedgerBullet({
  complete,
  active,
}: {
  complete: boolean
  active: boolean
}) {
  if (complete) {
    return <DemoCheck className="demo-icon demo-icon--on-primary" />
  }
  if (active) {
    return <DemoCircle className="demo-icon demo-icon--accent" weight="fill" />
  }
  return <DemoCircleDashed className="demo-icon demo-icon--muted" />
}

export function ProgressLedgerDemo() {
  const [done, setDone] = useState(0)
  const [justCompleted, setJustCompleted] = useState<number | null>(null)
  const prevDone = useRef(0)

  useEffect(() => {
    if (done >= PLAN.length) return
    const id = setTimeout(() => setDone((d) => d + 1), 900)
    return () => clearTimeout(id)
  }, [done])

  useEffect(() => {
    if (done > prevDone.current && done > 0) {
      const completedIdx = done - 1
      setJustCompleted(completedIdx)
      const id = setTimeout(() => setJustCompleted(null), 200)
      prevDone.current = done
      return () => clearTimeout(id)
    }
    prevDone.current = done
  }, [done])

  const progressPct =
    PLAN.length <= 1
      ? '0%'
      : `${Math.min(100, (Math.max(0, done - 1) / (PLAN.length - 1)) * 100)}%`

  return (
    <div className="demo-root demo-root--narrow">
      <ol
        className="demo-ledger"
        style={{ '--progress': progressPct } as CSSProperties}
      >
        {PLAN.map((step, idx) => {
          const complete = idx < done
          const active = idx === done && done < PLAN.length
          const state = complete ? 'done' : active ? 'active' : 'todo'
          return (
            <li
              key={step}
              className="demo-ledger-item"
              data-state={state}
              aria-current={active ? 'step' : undefined}
            >
              <span
                className="demo-ledger-bullet"
                data-complete={complete ? 'true' : 'false'}
                data-just-completed={justCompleted === idx ? 'true' : 'false'}
              >
                <LedgerBullet complete={complete} active={active} />
              </span>
              <span
                className="demo-ledger-label"
                data-complete={complete ? 'true' : 'false'}
              >
                {step}
              </span>
            </li>
          )
        })}
      </ol>
      <button
        type="button"
        onClick={() => {
          setDone(0)
          prevDone.current = 0
          setJustCompleted(null)
        }}
        className="btn-outline mt-3"
      >
        replay
      </button>
    </div>
  )
}

export const progressLedgerCode = `import { useEffect, useRef, useState } from 'react'

const PLAN = [
  'Read the project brief',
  'Draft the outline',
  'Write the first section',
  'Review for tone',
]

function Icon({ size = 16, children, ...props }) {
  return (
    <svg viewBox="0 0 256 256" width={size} height={size} fill="currentColor" aria-hidden {...props}>
      {children}
    </svg>
  )
}

function IconCheck({ size = 12 }) {
  return (
    <Icon size={size}>
      <path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z" />
    </Icon>
  )
}

function IconCircle({ size = 12 }) {
  return (
    <Icon size={size}>
      <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Z" />
    </Icon>
  )
}

function IconCircleDashed({ size = 12 }) {
  return (
    <Icon size={size}>
      <path d="M96.26,37.05A8,8,0,0,1,102,27.29a104.11,104.11,0,0,1,52,0,8,8,0,0,1-2,15.75,8.15,8.15,0,0,1-2-.26,88.09,88.09,0,0,0-44,0A8,8,0,0,1,96.26,37.05ZM53.79,55.14a104.05,104.05,0,0,0-26,45,8,8,0,0,0,15.42,4.27,88,88,0,0,1,22-38.09A8,8,0,0,0,53.79,55.14ZM43.21,151.55a8,8,0,1,0-15.42,4.28,104.12,104.12,0,0,0,26,45,8,8,0,0,0,11.41-11.22A88.14,88.14,0,0,1,43.21,151.55ZM150,213.22a88,88,0,0,1-44,0,8,8,0,1,0-4,15.49,104.11,104.11,0,0,0,52,0,8,8,0,0,0-4-15.49ZM222.65,146a8,8,0,0,0-9.85,5.58,87.91,87.91,0,0,1-22,38.08,8,8,0,1,0,11.42,11.21,104,104,0,0,0,26-45A8,8,0,0,0,222.65,146Zm-9.86-41.54a8,8,0,0,0,15.42-4.28,104,104,0,0,0-26-45,8,8,0,1,0-11.41,11.22A88,88,0,0,1,212.79,104.45Z" />
    </Icon>
  )
}

function LedgerBullet({ complete, active }) {
  if (complete) return <IconCheck />
  if (active) return <span className="bullet-active"><IconCircle /></span>
  return <IconCircleDashed />
}

export function ProgressLedger() {
  const [done, setDone] = useState(0)
  const [justCompleted, setJustCompleted] = useState(null)
  const prevDone = useRef(0)

  useEffect(() => {
    if (done >= PLAN.length) return
    const id = setTimeout(() => setDone((d) => d + 1), 900)
    return () => clearTimeout(id)
  }, [done])

  useEffect(() => {
    if (done > prevDone.current && done > 0) {
      const completedIdx = done - 1
      setJustCompleted(completedIdx)
      const id = setTimeout(() => setJustCompleted(null), 200)
      prevDone.current = done
      return () => clearTimeout(id)
    }
    prevDone.current = done
  }, [done])

  const progressPct =
    PLAN.length <= 1
      ? '0%'
      : \`\${Math.min(100, (Math.max(0, done - 1) / (PLAN.length - 1)) * 100)}%\`

  return (
    <ol className="ledger" style={{ '--progress': progressPct }}>
      {PLAN.map((step, idx) => {
        const complete = idx < done
        const active = idx === done && done < PLAN.length
        const state = complete ? 'done' : active ? 'active' : 'todo'
        return (
          <li key={step} data-state={state} aria-current={active ? 'step' : undefined}>
            <span
              className="bullet"
              data-complete={complete ? 'true' : 'false'}
              data-just-completed={justCompleted === idx ? 'true' : 'false'}
            >
              <LedgerBullet complete={complete} active={active} />
            </span>
            <span className="label" data-complete={complete ? 'true' : 'false'}>
              {step}
            </span>
          </li>
        )
      })}
    </ol>
  )
}

/* CSS — icon paths match Phosphor regular; swap for @phosphor-icons/react if preferred
.ledger {
  list-style: none; margin: 0; padding: 0 0 0 10px; position: relative;
}
.ledger::before {
  content: ''; position: absolute; left: 19px; top: 20px; bottom: 20px;
  width: 1px; background: #212327;
}
.ledger::after {
  content: ''; position: absolute; left: 19px; top: 20px; width: 1px;
  height: var(--progress, 0%); background: #7c3aed;
  transition: height 220ms cubic-bezier(0.22, 1, 0.36, 1);
}
.ledger li {
  display: flex; align-items: center; gap: 12px; padding: 8px 0;
  transition: opacity 220ms cubic-bezier(0.22, 1, 0.36, 1);
}
.ledger li[data-state='todo'] { opacity: 0.45; }
.bullet {
  width: 20px; height: 20px; border-radius: 50%;
  display: grid; place-items: center;
  border: 1px solid rgba(255,255,255,0.25); color: #90949b;
  background: #191919; position: relative; z-index: 1;
  transition: background-color 150ms cubic-bezier(0.22, 1, 0.36, 1),
    transform 150ms cubic-bezier(0.22, 1, 0.36, 1);
}
.bullet-active { color: #7c3aed; display: flex; }
.ledger li[data-state='active'] .bullet {
  box-shadow: 0 0 0 0 rgba(124, 58, 237, 0.4);
  animation: ring-pulse 1.8s cubic-bezier(0.4, 0, 0.2, 1) infinite;
}
.bullet[data-complete='true'] {
  border: none; background: #fff; color: #0a0a0a;
}
.bullet[data-just-completed='true'] {
  animation: bullet-pop 150ms cubic-bezier(0.22, 1, 0.36, 1);
}
.label {
  font-size: 14px; color: #dadbdf;
  transition: color 220ms cubic-bezier(0.22, 1, 0.36, 1),
    opacity 220ms cubic-bezier(0.22, 1, 0.36, 1);
}
.label[data-complete='true'] {
  color: #90949b; text-decoration: line-through; opacity: 0.7;
}
@keyframes ring-pulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(124, 58, 237, 0.35); }
  50% { box-shadow: 0 0 0 4px rgba(124, 58, 237, 0); }
}
@keyframes bullet-pop {
  from { transform: scale(0.8); }
  to { transform: scale(1); }
}
@media (prefers-reduced-motion: reduce) {
  .ledger::after, .ledger li, .bullet, .label {
    transition: none; animation: none;
  }
  .ledger li[data-state='active'] .bullet {
    box-shadow: 0 0 0 2px rgba(124, 58, 237, 0.35);
  }
}
*/
`
