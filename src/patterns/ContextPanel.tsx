import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { DemoBookOpen, DemoX } from './icons/demo-icons'

const KNOWN = [
  { k: 'Project', v: 'agentic-kit.dev' },
  { k: 'Stack', v: 'React + TypeScript' },
  { k: 'Goal', v: 'Ship a V1 this weekend' },
  { k: 'Tone', v: 'Concise, direct' },
]

const FOCUSABLE =
  'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'

export function ContextPanelDemo() {
  const [open, setOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!open) return

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        return
      }
      if (e.key !== 'Tab' || !panelRef.current) return

      const nodes = panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)
      if (nodes.length === 0) return

      const first = nodes[0]
      const last = nodes[nodes.length - 1]

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKey)
    const closeBtn = panelRef.current?.querySelector<HTMLElement>('button')
    closeBtn?.focus()

    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    if (open) return
    triggerRef.current?.focus()
  }, [open])

  const close = () => setOpen(false)

  return (
    <div className="demo-root demo-context-wrap" data-open={open ? 'true' : 'false'}>
      <div
        className="demo-context-scrim"
        onClick={close}
        aria-hidden={!open}
      />
      <div className="demo-context-main">
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="btn-outline"
          aria-expanded={open}
          aria-controls="context-panel-demo"
        >
          {open ? 'Hide context' : 'What does the agent know?'}
        </button>
      </div>

      <aside
        ref={panelRef}
        id="context-panel-demo"
        className="demo-context-panel"
        data-open={open ? 'true' : 'false'}
        aria-hidden={!open}
        role="dialog"
        aria-modal="true"
        aria-label="Agent context"
      >
        <button
          type="button"
          className="demo-context-close"
          onClick={close}
          aria-label="Close context panel"
        >
          <DemoX className="demo-icon" size={12} />
        </button>
        <div className="demo-context-title">
          <DemoBookOpen className="demo-icon demo-icon--accent" />
          Context
        </div>
        <dl className="mt-3">
          {KNOWN.map((row, i) => (
            <div
              key={row.k}
              className="demo-context-row"
              style={{ '--i': i } as CSSProperties}
            >
              <dt className="demo-context-key">{row.k}</dt>
              <dd className="demo-context-value">{row.v}</dd>
            </div>
          ))}
        </dl>
      </aside>
    </div>
  )
}

export const contextPanelCode = `import { useEffect, useRef, useState } from 'react'

const KNOWN = [
  { k: 'Project', v: 'agentic-kit.dev' },
  { k: 'Stack', v: 'React + TypeScript' },
  { k: 'Goal', v: 'Ship a V1 this weekend' },
  { k: 'Tone', v: 'Concise, direct' },
]

const FOCUSABLE =
  'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'

function Icon({ size = 16, children, ...props }) {
  return (
    <svg viewBox="0 0 256 256" width={size} height={size} fill="currentColor" aria-hidden {...props}>
      {children}
    </svg>
  )
}

function IconX({ size = 12 }) {
  return (
    <Icon size={size}>
      <path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z" />
    </Icon>
  )
}

function IconBookOpen({ size = 14 }) {
  return (
    <Icon size={size}>
      <path d="M232,48H160a40,40,0,0,0-32,16A40,40,0,0,0,96,48H24a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8H96a24,24,0,0,1,24,24,8,8,0,0,0,16,0,24,24,0,0,1,24-24h72a8,8,0,0,0,8-8V56A8,8,0,0,0,232,48ZM96,192H32V64H96a24,24,0,0,1,24,24V200A39.81,39.81,0,0,0,96,192Zm128,0H160a39.81,39.81,0,0,0-24,8V88a24,24,0,0,1,24-24h64Z" />
    </Icon>
  )
}

export function ContextPanel() {
  const [open, setOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!open) return

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        return
      }
      if (e.key !== 'Tab' || !panelRef.current) return

      const nodes = panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)
      if (nodes.length === 0) return
      const first = nodes[0]
      const last = nodes[nodes.length - 1]

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKey)
    panelRef.current?.querySelector<HTMLElement>('button')?.focus()
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    if (open) return
    triggerRef.current?.focus()
  }, [open])

  const close = () => setOpen(false)

  return (
    <div className="context-wrap" data-open={open ? 'true' : 'false'}>
      <div className="context-scrim" onClick={close} aria-hidden={!open} />
      <div className="context-main">
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="context-panel"
        >
          {open ? 'Hide context' : 'What does the agent know?'}
        </button>
      </div>
      <aside
        ref={panelRef}
        id="context-panel"
        className="context-panel"
        data-open={open ? 'true' : 'false'}
        aria-hidden={!open}
        role="dialog"
        aria-modal="true"
        aria-label="Agent context"
      >
        <button type="button" className="context-close" onClick={close} aria-label="Close context panel">
          <IconX />
        </button>
        <div className="context-title">
          <IconBookOpen />
          Context
        </div>
        <dl>
          {KNOWN.map((row, i) => (
            <div key={row.k} className="context-row" style={{ '--i': i }}>
              <dt>{row.k}</dt>
              <dd>{row.v}</dd>
            </div>
          ))}
        </dl>
      </aside>
    </div>
  )
}

/* CSS — icon paths match Phosphor regular; swap for @phosphor-icons/react if preferred
.context-wrap {
  position: relative; height: 220px; overflow: hidden;
  border-radius: 8px; border: 1px solid #212327; background: #191919;
}
.context-main {
  height: 100%; padding: 16px;
  transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
}
.context-wrap[data-open='true'] .context-main { transform: translateX(-8px); }
.context-scrim {
  position: absolute; inset: 0; background: #0a0a0a;
  opacity: 0; pointer-events: none;
  transition: opacity 220ms cubic-bezier(0.22, 1, 0.36, 1); z-index: 1;
}
.context-wrap[data-open='true'] .context-scrim { opacity: 0.4; pointer-events: auto; }
.context-panel {
  position: absolute; top: 0; right: 0; height: 100%; width: 240px;
  background: #1a1c20; border-left: 1px solid #212327;
  padding: 16px; box-sizing: border-box;
  transform: translateX(100%);
  transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1); z-index: 2;
}
.context-panel[data-open='true'] { transform: translateX(0); }
.context-close {
  position: absolute; top: 12px; right: 12px;
  display: inline-flex; align-items: center; justify-content: center;
  width: 28px; height: 28px; padding: 0;
  border: 1px solid rgba(255,255,255,0.25);
  border-radius: 9999px; background: transparent; color: #dadbdf;
  cursor: pointer;
}
.context-close:focus-visible { outline: 2px solid #c4b5fd; outline-offset: 2px; }
.context-title {
  margin-top: 24px;
  display: flex; align-items: center; gap: 8px;
  font-family: ui-monospace, monospace; font-size: 14px;
  letter-spacing: 0.1em; text-transform: uppercase; color: #fff;
}
.context-title svg { color: #c4b5fd; flex-shrink: 0; }
.context-row {
  margin-bottom: 12px; opacity: 0; transform: translateX(8px);
  transition: opacity 150ms cubic-bezier(0.22, 1, 0.36, 1),
    transform 150ms cubic-bezier(0.22, 1, 0.36, 1);
  transition-delay: calc(var(--i, 0) * 40ms);
}
.context-panel[data-open='true'] .context-row { opacity: 1; transform: translateX(0); }
.context-row dt {
  font-family: ui-monospace, monospace; font-size: 12px;
  letter-spacing: 0.08em; color: #90949b;
}
.context-row dd { margin: 0; font-size: 14px; color: #dadbdf; }
@media (prefers-reduced-motion: reduce) {
  .context-main, .context-scrim, .context-panel, .context-row {
    transition: none;
  }
  .context-panel[data-open='true'] .context-row { opacity: 1; transform: none; }
}
*/
`
