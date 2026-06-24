export function Footer() {
  return (
    <footer className="mx-auto mt-16 max-w-[75rem] border-t border-hairline px-6 py-12">
      <div className="flex flex-col gap-3 text-sm leading-5 text-body sm:flex-row sm:items-center sm:justify-between">
        <p>
          agentic-kit.dev — the interactive companion to{' '}
          <a
            href="https://agentic-ux.com"
            target="_blank"
            rel="noreferrer"
            className="text-ink hover:opacity-80 transition-opacity"
          >
            agentic-ux.com
          </a>
        </p>
        <p className="font-mono text-xs tracking-[0.08em] text-body-mid">
          MIT licensed ·{' '}
          <a
            href="https://github.com/danielalbinsson/agentic-kit"
            target="_blank"
            rel="noreferrer"
            className="text-body hover:text-ink transition-colors"
          >
            source on GitHub
          </a>
        </p>
      </div>
    </footer>
  )
}
