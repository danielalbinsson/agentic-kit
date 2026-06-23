#!/usr/bin/env bash
set -euo pipefail

# One-time publish helper for agentic-kit.
# Requires: gh CLI (https://cli.github.com/) authenticated via `gh auth login`

REPO="danielalbinsson/agentic-kit"
DESCRIPTION="Copy-paste React components for AI agent interaction patterns"
HOMEPAGE="https://agentic-kit.dev"
TOPICS="react,typescript,ai-agents,ui-patterns,vite"

if ! command -v gh >/dev/null 2>&1; then
  echo "Install GitHub CLI: brew install gh && gh auth login"
  exit 1
fi

if ! gh repo view "$REPO" >/dev/null 2>&1; then
  echo "Creating public repository $REPO..."
  gh repo create "$REPO" \
    --public \
    --source=. \
    --remote=origin \
    --description "$DESCRIPTION" \
    --homepage "$HOMEPAGE" \
    --push
else
  echo "Repository exists. Pushing main..."
  git remote add origin "https://github.com/${REPO}.git" 2>/dev/null || \
    git remote set-url origin "https://github.com/${REPO}.git"
  git push -u origin main
fi

echo "Configuring repository metadata..."
gh repo edit "$REPO" \
  --description "$DESCRIPTION" \
  --homepage "$HOMEPAGE" \
  --enable-issues

gh api -X PUT "repos/${REPO}/topics" \
  -H "Accept: application/vnd.github+json" \
  -f names[]="react" \
  -f names[]="typescript" \
  -f names[]="ai-agents" \
  -f names[]="ui-patterns" \
  -f names[]="vite"

echo "Done. Visit https://github.com/${REPO}"
