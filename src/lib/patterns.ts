import type { Pattern } from './types'
import { StreamingTextDemo, streamingTextCode } from '../patterns/StreamingText'
import { ThinkingStateDemo, thinkingStateCode } from '../patterns/ThinkingState'
import { ActionConfirmDemo, actionConfirmCode } from '../patterns/ActionConfirm'
import { ContextPanelDemo, contextPanelCode } from '../patterns/ContextPanel'
import { ToolCallDemo, toolCallCode } from '../patterns/ToolCall'
import { ProgressLedgerDemo, progressLedgerCode } from '../patterns/ProgressLedger'

export const patterns: Pattern[] = [
  {
    id: 'streaming-text',
    title: 'Streaming text reveal',
    tagline: 'text appears as it thinks',
    description:
      'Render the response token by token with a blinking caret so the interface feels alive while the model is still generating.',
    Demo: StreamingTextDemo,
    code: streamingTextCode,
    specName: 'Return Moment',
    specUrl: 'https://agentic-ux.com',
  },
  {
    id: 'thinking-state',
    title: 'Thinking / reasoning state',
    tagline: 'show the work, progressively',
    description:
      'Move from a generic pulse to a named activity to revealed reasoning — each step tells the user the agent is making progress, not stuck.',
    Demo: ThinkingStateDemo,
    code: thinkingStateCode,
    specName: 'Progress Ledger',
    specUrl: 'https://agentic-ux.com',
  },
  {
    id: 'action-confirm',
    title: 'Action preview → confirm',
    tagline: 'propose, expand, approve',
    description:
      'Before the agent acts, state the intent, let the user expand the details, and require an explicit approve or reject for consequential actions.',
    Demo: ActionConfirmDemo,
    code: actionConfirmCode,
    specName: 'Action Audit',
    specUrl: 'https://agentic-ux.com',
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
    specUrl: 'https://agentic-ux.com',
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
    specUrl: 'https://agentic-ux.com',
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
    specUrl: 'https://agentic-ux.com',
  },
]
