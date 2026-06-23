import { patterns } from '../lib/patterns'

function PatternLink({ title, id }: { title: string; id: string }) {
  return (
    <a
      href={`#${id}`}
      className="nav-chip shrink-0 snap-start rounded-pill px-3 py-2 text-sm text-body transition-colors hover:bg-canvas-soft hover:text-ink"
    >
      {title}
    </a>
  )
}

export function Nav() {
  return (
    <nav
      className="sticky top-0 z-20 border-b border-hairline bg-canvas pt-[env(safe-area-inset-top,0px)]"
      aria-label="Site"
    >
      <div className="mx-auto flex max-w-[75rem] items-center gap-4 px-6 py-3">
        <a
          href="#top"
          className="shrink-0 font-mono text-sm tracking-[0.08em] text-ink"
        >
          agentic-kit.dev
        </a>

        <div
          className="hidden min-w-0 flex-1 gap-1 overflow-x-auto md:flex"
          aria-label="Patterns"
        >
          {patterns.map((p) => (
            <PatternLink key={p.id} id={p.id} title={p.title} />
          ))}
        </div>

        <a
          href="https://github.com"
          target="_blank"
          rel="noreferrer"
          className="btn-outline ml-auto shrink-0 text-sm md:ml-0"
        >
          GitHub ↗
        </a>
      </div>

      <div
        className="border-t border-hairline md:hidden"
        aria-label="Jump to pattern"
      >
        <div className="mx-auto flex max-w-[75rem] gap-2 overflow-x-auto px-6 py-2 scrollbar-none snap-x snap-mandatory">
          {patterns.map((p) => (
            <PatternLink key={p.id} id={p.id} title={p.title} />
          ))}
        </div>
      </div>
    </nav>
  )
}
