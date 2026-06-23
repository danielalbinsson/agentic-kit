import { useEffect, useRef, useState } from 'react'

const FULL =
  'Sure — here is the summary you asked for. Streaming the response token by token keeps the interface alive while the model is still thinking.'

function streamDelay(char: string, reducedMotion: boolean) {
  if (reducedMotion) return 8
  if (/[.!?]/.test(char)) return 100
  if (char === ' ') return 40
  if (char === '—' || char === ',') return 70
  return 18
}

export function StreamingTextDemo() {
  const [text, setText] = useState('')
  const [running, setRunning] = useState(true)
  const i = useRef(0)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (!running) return
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    i.current = 0

    const tick = () => {
      i.current += 1
      const next = FULL.slice(0, i.current)
      setText(next)
      if (i.current >= FULL.length) {
        setRunning(false)
        return
      }
      const last = FULL[i.current - 1] ?? ''
      timer.current = setTimeout(tick, streamDelay(last, reducedMotion))
    }

    timer.current = setTimeout(tick, streamDelay('', reducedMotion))
    return () => {
      if (timer.current) clearTimeout(timer.current)
    }
  }, [running])

  const replay = () => {
    setText('')
    setRunning(true)
  }

  return (
    <div className="demo-root">
      <p
        className="demo-text"
        data-streaming={running ? 'true' : 'false'}
        aria-live="polite"
      >
        {text}
        <span className="demo-caret" aria-hidden />
      </p>
      <button
        onClick={replay}
        disabled={running}
        className="btn-outline mt-4"
      >
        {running ? 'streaming…' : 'replay'}
      </button>
    </div>
  )
}

export const streamingTextCode = `import { useEffect, useRef, useState } from 'react'

const FULL =
  'Sure — here is the summary you asked for. Streaming the response token by token keeps the interface alive while the model is still thinking.'

function streamDelay(char: string, reducedMotion: boolean) {
  if (reducedMotion) return 8
  if (/[.!?]/.test(char)) return 100
  if (char === ' ') return 40
  if (char === '—' || char === ',') return 70
  return 18
}

export function StreamingText() {
  const [text, setText] = useState('')
  const [running, setRunning] = useState(true)
  const i = useRef(0)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (!running) return
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    i.current = 0

    const tick = () => {
      i.current += 1
      setText(FULL.slice(0, i.current))
      if (i.current >= FULL.length) {
        setRunning(false)
        return
      }
      const last = FULL[i.current - 1] ?? ''
      timer.current = setTimeout(tick, streamDelay(last, reducedMotion))
    }

    timer.current = setTimeout(tick, streamDelay('', reducedMotion))
    return () => {
      if (timer.current) clearTimeout(timer.current)
    }
  }, [running])

  const replay = () => {
    setText('')
    setRunning(true)
  }

  return (
    <div>
      <p
        className="stream-text"
        data-streaming={running ? 'true' : 'false'}
        aria-live="polite"
      >
        {text}
        <span className="stream-caret" aria-hidden />
      </p>
      <button onClick={replay} disabled={running}>
        {running ? 'streaming…' : 'replay'}
      </button>
    </div>
  )
}

/* CSS
.stream-text {
  margin: 0;
  min-height: 4.5rem;
  font-size: 0.875rem;
  line-height: 1.6;
  color: #dadbdf;
  transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
}
.stream-caret {
  display: inline-block;
  width: 2px;
  height: 1em;
  margin-left: 1px;
  vertical-align: text-bottom;
  border-radius: 1px;
  background: #c4b5fd;
  opacity: 1;
  transition: opacity 150ms cubic-bezier(0.22, 1, 0.36, 1);
}
.stream-text[data-streaming='true'] .stream-caret {
  animation: caret-pulse 1.1s cubic-bezier(0.4, 0, 0.2, 1) infinite;
}
.stream-text[data-streaming='false'] .stream-caret {
  opacity: 0;
  animation: none;
}
@keyframes caret-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.35; }
}
@media (prefers-reduced-motion: reduce) {
  .stream-text, .stream-caret { transition: none; animation: none; }
  .stream-text[data-streaming='false'] .stream-caret { display: none; }
}
*/
`
