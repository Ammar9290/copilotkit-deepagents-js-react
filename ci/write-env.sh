#!/usr/bin/env bash
# CI only: writes backend/.env and frontend/.env.local from the job's secrets (never logged). Called by the generated
# .github/workflows/daily.yml; this file is the repo-specific part of that workflow.
# Every agent runs on gpt-6-luna (user's instruction), via the source's own OPENAI_MODEL / REASONING_MODEL overrides.
set -eu
: > backend/.env
: > frontend/.env.local
printf 'OPENAI_MODEL=gpt-6-luna\nREASONING_MODEL=gpt-6-luna\n' >> backend/.env
printf 'LANGGRAPH_DEPLOYMENT_URL=http://localhost:8590\nCOPILOTKIT_TELEMETRY_DISABLED=true\n' >> frontend/.env.local
if [ -n "${OPENAI_API_KEY:-}" ]; then
  printf 'OPENAI_API_KEY=%s\n' "$OPENAI_API_KEY" >> backend/.env
  printf 'OPENAI_API_KEY=%s\nOPENAI_TRANSCRIPTION_API_KEY=%s\n' "$OPENAI_API_KEY" "$OPENAI_API_KEY" >> frontend/.env.local
else
  echo "::warning::secret OPENAI_API_KEY is not set; the servers start, but every agent call fails"
fi
if [ -n "${CPK_INTELLIGENCE_API_KEY:-}" ]; then
  printf 'CPK_INTELLIGENCE_API_KEY=%s\n' "$CPK_INTELLIGENCE_API_KEY" >> frontend/.env.local
else
  echo "::warning::secret CPK_INTELLIGENCE_API_KEY is not set; the Threads pages run in SSE mode"
fi
