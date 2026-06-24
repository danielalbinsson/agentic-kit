import type { Pattern } from './types'
import { IntentPreviewDemo, intentPreviewCode } from '../patterns/IntentPreview'
import {
  ClarifyingQuestionsDemo,
  clarifyingQuestionsCode,
} from '../patterns/ClarifyingQuestions'
import { AutonomyDialDemo, autonomyDialCode } from '../patterns/AutonomyDial'
import { ThinkingStateDemo, thinkingStateCode } from '../patterns/ThinkingState'
import { ToolCallDemo, toolCallCode } from '../patterns/ToolCall'
import { ProgressLedgerDemo, progressLedgerCode } from '../patterns/ProgressLedger'
import { ContextPanelDemo, contextPanelCode } from '../patterns/ContextPanel'
import { ActionConfirmDemo, actionConfirmCode } from '../patterns/ActionConfirm'
import {
  EscalationPathwayDemo,
  escalationPathwayCode,
} from '../patterns/EscalationPathway'
import { StreamingTextDemo, streamingTextCode } from '../patterns/StreamingText'

const SPEC = 'https://www.agentic-ux.com/patterns'

export const patterns: Pattern[] = [
  // ── Before the agent acts ────────────────────────────────
  {
    id: 'intent-preview',
    title: 'Intent preview',
    tagline: 'show the plan first',
    description:
      'Before doing anything, the agent restates the goal and lays out the plan it intends to follow — so the user can approve or adjust before work begins.',
    Demo: IntentPreviewDemo,
    code: intentPreviewCode,
    specName: 'Intent Preview',
    specUrl: `${SPEC}/intent-preview`,
    replayable: true,
  },
  {
    id: 'clarifying-questions',
    title: 'Clarifying questions',
    tagline: 'narrow scope before the plan',
    description:
      'When the request is ambiguous, the agent asks one focused follow-up with inline options instead of guessing — narrowing scope before it commits to a plan.',
    Demo: ClarifyingQuestionsDemo,
    code: clarifyingQuestionsCode,
    specName: 'Clarifying Questions',
    specUrl: `${SPEC}/clarifying-questions`,
    replayable: true,
  },
  {
    id: 'autonomy-dial',
    title: 'Autonomy dial',
    tagline: 'choose what the agent can do',
    description:
      'Let the user set how much the agent acts on its own — from manual to fully automatic — and reflect the chosen level back in plain language.',
    Demo: AutonomyDialDemo,
    code: autonomyDialCode,
    specName: 'Autonomy Dial',
    specUrl: `${SPEC}/autonomy-dial`,
  },

  // ── While the agent works ────────────────────────────────
  {
    id: 'thinking-state',
    title: 'Thinking / reasoning state',
    tagline: 'show the work, progressively',
    description:
      'Move from a generic pulse to a named activity to revealed reasoning — each step tells the user the agent is making progress, not stuck.',
    Demo: ThinkingStateDemo,
    code: thinkingStateCode,
    specName: 'Progress Ledger',
    specUrl: `${SPEC}/progress-ledger`,
    replayable: true,
  },
  {
    id: 'tool-call',
    title: 'Tool-call visualization',
    tagline: 'call fires, result snaps in',
    description:
      'Show the tool being invoked with a live spinner, then resolve to the result. Makes the agent’s use of external tools legible.',
    Demo: ToolCallDemo,
    code: toolCallCode,
    specName: 'Progress Ledger',
    specUrl: `${SPEC}/progress-ledger`,
    replayable: true,
  },
  {
    id: 'progress-ledger',
    title: 'Multi-step progress ledger',
    tagline: 'a plan that checks itself off',
    description:
      'Display the agent’s plan as a list and complete each step in sequence, so a long-running task always has a visible, trustworthy state.',
    Demo: ProgressLedgerDemo,
    code: progressLedgerCode,
    specName: 'Progress Ledger',
    specUrl: `${SPEC}/progress-ledger`,
    replayable: true,
  },
  {
    id: 'context-panel',
    title: 'Context panel',
    tagline: 'what the agent knows',
    description:
      'A slide-out panel that surfaces the context the agent is working from, so the user can inspect and trust what informs each response.',
    Demo: ContextPanelDemo,
    code: contextPanelCode,
    specName: 'Explainable Rationale',
    specUrl: `${SPEC}/explainable-rationale`,
  },

  // ── After the agent acts ─────────────────────────────────
  {
    id: 'action-confirm',
    title: 'Action audit & undo',
    tagline: 'review, approve, undo',
    description:
      'State the action and its details up front, require approval for consequential changes, and keep an undo within reach after it runs.',
    Demo: ActionConfirmDemo,
    code: actionConfirmCode,
    specName: 'Action Audit & Undo',
    specUrl: `${SPEC}/action-audit`,
  },
  {
    id: 'escalation-pathway',
    title: 'Escalation pathway',
    tagline: 'hand off to a human',
    description:
      'When the agent hits a limit, it says so plainly and offers a path forward — hand off to a person or try another approach — instead of failing silently.',
    Demo: EscalationPathwayDemo,
    code: escalationPathwayCode,
    specName: 'Escalation Pathway',
    specUrl: `${SPEC}/escalation-pathway`,
    replayable: true,
  },
  {
    id: 'streaming-text',
    title: 'Streaming text reveal',
    tagline: 'text appears as it thinks',
    description:
      'Render the response token by token with a blinking caret so the interface feels alive while the model is still generating.',
    Demo: StreamingTextDemo,
    code: streamingTextCode,
    specName: 'Return Moment',
    specUrl: `${SPEC}/return-moment`,
    replayable: true,
  },
]
