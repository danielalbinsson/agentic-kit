# agentic-kit

[![CI](https://github.com/danielalbinsson/agentic-kit/actions/workflows/ci.yml/badge.svg)](https://github.com/danielalbinsson/agentic-kit/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

**Live demo:** [agentic-kit.dev](https://agentic-kit.dev)

![agentic-kit playground](docs/preview.png)

An interactive playground of copy-paste React components for the interaction
patterns unique to **AI agent experiences** — streaming, reasoning, confirming,
and reporting progress.

It's the implementation companion to the pattern specs at
[agentic-ux.com](https://agentic-ux.com): the spec describes _what & why_;
this site shows _how_, with a live demo and copy-paste code for each pattern.

## Why this exists

Frontend developers building AI agent experiences need working references they
can copy into their own codebase — without adopting a full design system or
chat UI framework. agentic-kit.dev is the live implementation companion to
[agentic-ux.com](https://agentic-ux.com): play with a pattern, copy the code,
ship it the same day.

## Patterns in V1

1. **Streaming text reveal** — token-by-token output with a blinking caret
2. **Thinking / reasoning state** — progressive: pulse → named activity → revealed reasoning
3. **Action preview → confirm** — state intent, expand details, require approval
4. **Context panel** — slide-out showing what the agent knows
5. **Tool-call visualization** — call fires, live spinner, result snaps in
6. **Multi-step progress ledger** — a plan that checks itself off

Each pattern exports a **self-contained snippet** with inline styles — no
Tailwind in the code you copy. Snippets use plain SVG for icons; swap in
`@phosphor-icons/react` if you prefer. The playground site itself uses Tailwind
and other dependencies for the shell and demos.

## Quick start

Requires [Node.js](https://nodejs.org/) 20+ and [pnpm](https://pnpm.io/).

```bash
pnpm install
pnpm dev      # start the dev server
pnpm build    # type-check + production build to dist/
pnpm lint     # eslint
pnpm preview  # preview the production build
```

## Using patterns in your app

1. Open [agentic-kit.dev](https://agentic-kit.dev) and find the pattern you need.
2. Copy the code block from the pattern card.
3. Paste into your React + TypeScript project — the snippet runs without this
   repo's dependencies.

Pattern source lives in `src/patterns/` if you prefer to copy from the repo
directly.

## Stack

- [Vite](https://vite.dev) + React 19 + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com) for the site shell
- [prism-react-renderer](https://github.com/FormidableLabs/prism-react-renderer) for snippet syntax highlighting

## Project structure

```
src/
  patterns/      one file per pattern: live Demo component + exported code string
  components/    Nav, Hero, Footer, PatternCard, CodeBlock
  lib/           pattern registry, types, useCopy hook
```

To add a pattern: create `src/patterns/MyPattern.tsx` exporting a `Demo`
component and a `code` string, then register it in `src/lib/patterns.ts`.
See [CONTRIBUTING.md](CONTRIBUTING.md) for PR guidelines.

Site shell design tokens are documented in [design.md](design.md).
Product intent and anti-patterns are in [PRODUCT.md](PRODUCT.md).

## Deploy

Static output — deploy `dist/` anywhere. For Vercel or Cloudflare Pages, use
build command `pnpm run build` and output directory `dist`.

## Contributing

Contributions are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) before
opening a pull request.

## Code of conduct

This project follows the [Contributor Covenant](CODE_OF_CONDUCT.md).

## Security

See [SECURITY.md](SECURITY.md) for how to report vulnerabilities.

## License

[MIT](LICENSE) — Copyright (c) 2026 Daniel Albinsson
