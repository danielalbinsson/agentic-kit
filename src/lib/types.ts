import type { ComponentType } from 'react'

export interface Pattern {
  /** anchor id used in the URL hash and nav */
  id: string
  /** short title shown on the card and in nav */
  title: string
  /** the five-word idea */
  tagline: string
  /** one or two sentences of context */
  description: string
  /** the live, interactive demo */
  Demo: ComponentType
  /** copy-paste-ready React + TS source for the pattern */
  code: string
  /** matching spec on agentic-ux.com */
  specName: string
  specUrl: string
  /** show a Replay control below the demo (remounts it to re-run) */
  replayable?: boolean
}
