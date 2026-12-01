#!/usr/bin/env bash
# HARNESS: starts every Deep Agents (JavaScript) + React server on its harness ports (QA-RULES §4: never 3000/8000).
#   8590 LangGraph JS dev server (backend/langgraph.json; doc 8123, source 8125), via the CLI's own --port
#   3390 Next.js dev (doc 3000, source 3001) via --port; every Copilot Runtime route lives inside it (/api/copilotkit*),
#        reaching the agents via the source's own LANGGRAPH_DEPLOYMENT_URL override
# Keys: backend/.env (OPENAI_API_KEY) and frontend/.env.local (OPENAI_API_KEY, CPK_INTELLIGENCE_API_KEY); see .env.example.
# A missing file starts the servers without keys.
cd "$(dirname "$0")"
mkdir -p logs
(cd backend && OPENAI_MODEL="${OPENAI_MODEL:-gpt-6-luna}" REASONING_MODEL="${REASONING_MODEL:-gpt-6-luna}" npx langgraphjs dev --port 8590 --no-browser > ../logs/langgraph-8590.log 2>&1) &
(cd frontend && LANGGRAPH_DEPLOYMENT_URL=http://localhost:8590 NODE_OPTIONS=--max-old-space-size=4096 npx next dev --port 3390 > ../logs/next-3390.log 2>&1) &
wait
