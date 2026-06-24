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

        <a
          href="https://github.com/danielalbinsson/agentic-kit"
          target="_blank"
          rel="noreferrer"
          className="btn-outline ml-auto shrink-0 text-sm"
        >
          GitHub ↗
        </a>
      </div>
    </nav>
  )
}
