export function Hero() {
  return (
    <header
      id="top"
      className="mx-auto max-w-[75rem] px-6 pt-10 pb-12 md:pt-16 md:pb-16"
    >
      <p className="eyebrow-mono text-ink">Interaction patterns for AI agents</p>
      <h1 className="text-display-xl mt-6 max-w-4xl text-ink">
        The interface patterns that make agents feel trustworthy.
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-7 text-body">
        A playground of copy-paste React components for the moments unique to
        agent experiences — streaming, reasoning, confirming, and reporting
        progress. Play with each one, then take the code.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <a href="#streaming-text" className="btn-outline w-full justify-center sm:w-auto">
          Explore the patterns
        </a>
        <a
          href="https://agentic-ux.com"
          target="_blank"
          rel="noreferrer"
          className="btn-outline w-full justify-center sm:w-auto"
        >
          Read the specs at agentic-ux.com ↗
        </a>
      </div>
    </header>
  )
}
