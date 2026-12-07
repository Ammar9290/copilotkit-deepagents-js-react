# Findings: CopilotKit docs, Deep Agents (JavaScript) + React

Open doc defects for https://docs.copilotkit.ai/deepagents (JavaScript / TypeScript tab; React / Next.js frontend, LangChain Deep Agents graphs on the LangGraph JS dev server), found by following each page verbatim in this harness. Statuses come from the team QA doc (DeepAgent.js column); pages it does not list keep the source harness's own status. Numbers are stable IDs (code cites `FINDINGS.md #N`); gaps are removed findings.

Stack: `@copilotkit/react-core` / `@copilotkit/runtime` / `@copilotkit/sdk-js` 1.90.2, `@ag-ui/client` 1.0.2, `deepagents` ^1.17.1, `langchain` ^1.6.8, `@langchain/langgraph` ^1.7.5, `@langchain/openai` ^1.8.5, `@langchain/langgraph-cli` ^1.8.1, `next` 16.4.6, `react` 19.3.1 · every agent on `gpt-6-luna` (user's instruction) · Node 26.7, npm 11 · Microsoft Windows 11 Pro · docs snapshot in `doc-snapshot/` (2026-10-30). CI installs npm `latest` CopilotKit / AG-UI each run.

## Dev blockers (seen with `npm run dev` and normal use of the page)

### [CopilotChat](https://docs.copilotkit.ai/deepagents/prebuilt-components/chat)
**#1 The page is not available for LangChain Deep Agents.**
- **Result:** team QA doc: "Not available for Langchain DeepAgents".

### [CopilotSidebar](https://docs.copilotkit.ai/deepagents/prebuilt-components/sidebar)
**#2 The page is not available for LangChain Deep Agents.**
- **Result:** team QA doc: "Not available for Langchain DeepAgents".

### [CopilotPopup](https://docs.copilotkit.ai/deepagents/prebuilt-components/popup)
**#3 The page is not available for LangChain Deep Agents.**
- **Result:** team QA doc: "Not available for Langchain DeepAgents".

### [Headless UI](https://docs.copilotkit.ai/deepagents/custom-look-and-feel/headless-ui)
**#4 The page is not available for LangChain Deep Agents.**
- **Result:** team QA doc: "Not available for Langchain DeepAgents". The source harness also found undefined identifiers (`visible`, `Avatar`, `Bot`, `User`, `cn`, `AttachmentChip`, `MultimodalPart`, `useRenderedMessages`).

### [MCP Apps](https://docs.copilotkit.ai/deepagents/generative-ui/mcp-apps)
**#5 The page's MCP server URL never yields tools.**
- **Doc:** `https://mcp.excalidraw.com`.
- **Result:** the URL answers `308 -> /mcp`; the MCP client refuses the redirect, tool discovery fails in a server log only, and the Deep Agent improvises a `.excalidraw` file with `write_file` instead of rendering the app (source harness evidence; not in the team doc).

### [Writing agent state](https://docs.copilotkit.ai/deepagents/shared-state/in-app-agent-write)
**#6 Writing agent state from the UI does not work as documented.**
- **Result:** team QA doc, Shared State: "✅ Reading Agent State ❌ Writing Agent State".

### [Sub-agents](https://docs.copilotkit.ai/deepagents/multi-agent/subagents)
**#7 The page is not available for LangChain Deep Agents.**
- **Result:** team QA doc: "Not available for Langchain DeepAgents yet". The source harness also found the backend printed as Python `create_agent` only (no `createDeepAgent({ subagents })`), and an `operator.add` reducer that duplicates the delegation log.

### [Components and surfaces](https://docs.copilotkit.ai/deepagents/generative-ui/components)
**#8 The page's TanStack AI runtime never answers: `chat()` needs a threadId.**
- **Doc:** `factory: ({ input, abortController }) => { const { messages, systemPrompts, tools } = convertInputToTanStackAI(input); return chat({ adapter: openaiText(...), messages, systemPrompts: [...], tools, abortController }); }`
- **Error:** `[CopilotKit] Error (agent_run_error_event): Error: chat() needs a threadId. Pass a non-empty string, for example the id of the conversation.` (`RUN_ERROR`, `INCOMPLETE_STREAM`) on every run; no reply appears (local probe 2/2, 2026-12-07).

### [Threads Drawer](https://docs.copilotkit.ai/deepagents/prebuilt-components/copilot-threads-drawer)
**#9 Selecting the thread did not replay its conversation.**
- **Result:** the CI recording failed on 2026-12-07 (run 47831832712); previously ✅, set ❌ by the owner.

### [Surfaces](https://docs.copilotkit.ai/deepagents/generative-ui/components/surfaces)
**#10 Demo route returned HTTP 500 (http://localhost:3390/generative-ui/components/sur…**
- **Result:** the CI recording failed on 2026-12-07 (run 47831832712); previously ✅, set ❌ by the owner.

### [State Streaming](https://docs.copilotkit.ai/deepagents/shared-state/streaming)
**#11 The agent run finished with nothing rendered (13s in): no assistant message or U…**
- **Result:** the CI recording failed on 2026-12-07 (run 47831832712); previously ✅, set ❌ by the owner.

## Minor notes

- Slots, Reasoning Messages, HITL Overview, Pausing the Agent for Input, Headless Interrupts: the page says "Not available for Langchain DeepAgents yet", yet the feature works (team doc ✅).
- Markdown Rendering: missing demo code (team doc).
- Governed Action Approval UI: no backend shown (team doc).
- Models: every published model (`openai:gpt-4o`, `gpt-5.4`, `gpt-4o-mini`, `o4-mini`, `gpt-5.5`) switched to `gpt-6-luna` (user's instruction), lines marked `CHANGED:`.
- Next.js dev "N Issues" badge hidden with `devIndicators: false` (HARNESS, QA-RULES §1).

## Build-only

- Components and surfaces route: `chat()` from `@tanstack/ai` 1.0.1 requires `threadId`; the page's call is kept verbatim behind `@ts-expect-error` (source harness).

## Doc drift 2026-12-02

- Retired (doc page 404): Reading agent state (`shared-state/in-app-agent-read`), Writing agent state (`shared-state/in-app-agent-write`, closes #6), Predictive state updates (`shared-state/predictive-state-updates`, 3 recorder ids). Removed from recording, `retired` in assignment.json; harness code kept.
- Banner "Not available for Langchain DeepAgents yet" pages now print little or no Deep Agents code (headless-ui, voice, chat/sidebar/popup, multi-agent/subagents, css/slots/reasoning-messages demo extracts): existing harness code kept pending a probe.
- Quickstart backend install now says `zod@3`; the backend uses zod 4 (not changed, needs decision).
