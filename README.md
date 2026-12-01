# CopilotKit + Deep Agents TypeScript Test Suite

A navigable, working test harness for the CopilotKit ↔ Deep Agents (**TypeScript**) integration — one route per doc page, each running the real thing, each stating plainly where the page and the shipped packages disagree.

| | |
|---|---|
| **Doc-sync date** | 2026-10-30 — every page below was fetched live and exercised on this date (`syncedAt` in `doc-snapshot/manifest.json` is the machine record) |
| **Doc root tracked** | <https://docs.copilotkit.ai/deepagents> |
| **Scope** | The sidebar's Basics, Generative UI, Interactivity and Agent capabilities sections — 45 doc pages, TypeScript tabs only |
| **CopilotKit (frontend)** | `@copilotkit/react-core` · `runtime` · `voice` · `a2ui-renderer` **1.83.0** · `@ag-ui/client` 1.0.2 |
| **CopilotKit (agent)** | `@copilotkit/sdk-js` **1.83.0** |
| **Agent framework** | `deepagents` 1.16.2 · `langchain` 1.6.0 · `@langchain/langgraph` 1.5.3 · `@langchain/openai` 1.8.0 · `@langchain/langgraph-cli` 1.5.6 |
| **Page-pinned libraries** | `@json-render/*` 0.18.0 · `@hashbrownai/*` 0.5.0-beta.4 · `openai` 5.23.2 (Voice) · `@ag-ui/mcp-apps-middleware` 0.1.2 · `@tanstack/ai` / `@tanstack/ai-openai` 1.0.1 (Components, unpinned on the page) · `maplibre-gl` 5.24.0 (see item 29) |
| **Frontend** | Next.js 16.3.0 · React 19.2.8 · TypeScript 5 · Tailwind 4 |
| **Ports** | frontend **3001**, agent server **8125** — see [§3](#3-architecture) |
| **Verified with** | Node 24.19.0 · npm 11.17.0 · Windows 11 · Chromium via Playwright 1.62 |

---

## 2. Overview

Deep Agents is LangChain's framework for long-horizon agents — `createDeepAgent` returns a compiled LangGraph graph with planning and virtual-filesystem tools already installed. CopilotKit connects that graph to a React app over AG-UI, so the agent can render components, call browser tools, pause for a human, and share state with the UI.

This repo is a QA tool, not a tutorial. Every page in the list below is a route that runs what the page teaches against a live agent, shows the repo's own source read off disk, and lists every place the page is wrong, incomplete or ambiguous — each finding measured, not inferred. **42 routes have a live demo; 3 are reference-only.** Nineteen LangGraph graphs back them, plus the Components page's own `BuiltInAgent`.

A recurring theme: nine of these pages print their backend **in Python only** (Components as Tools, all three A2UI pages, useInterrupt, Headless Interrupts, Sub-agents, plus JSON Render and Hashbrown, which print no agent at all). For those, the TypeScript agent here is this repo's translation, and each route says so with a **No TS backend on page** badge.

---

## 3. Architecture

```
browser :3001
  └─ <CopilotKit runtimeUrl="/api/copilotkit" useSingleEndpoint={false}>   frontend/src/components/providers.tsx
       ├─ demo routes  <route>/demo-chat                                     frontend/src/app/**/demo-chat/
       └─ nested providers where a page needs its own: Voice, Fixed-schema A2UI, Hashbrown, Open Generative UI
            │
            ▼  three runtime mounts (Next route handlers, v2 runtime)
   /api/copilotkit/[[...slug]]            main runtime: every graph + aliases,     frontend/src/lib/intelligence-runtime.ts
                                          a2ui (dynamic agent only), openGenerativeUI,
                                          MCPAppsMiddleware on mcp_apps_* via agent.use()
   /api/copilotkit-a2ui-fixed/[[...slug]] a2ui: { injectA2UITool: false }           (a2ui is one object per runtime)
   /api/copilotkit-voice/[[...slug]]      transcriptionService, as the Voice page prints it
            │  LangGraph Platform API
            ▼
   LangGraph JS dev server :8125          backend/langgraph.json — 19 graphs
            │
            ▼
   OpenAI (gpt-4o for most agents, gpt-5-mini for reasoning)
```

**Backend language: TypeScript/Node** on the LangGraph CLI, as the Quickstart's TypeScript tab prescribes.

**Why 8125 / 3001.** The Quickstart uses 8123/3000. The Python sibling repo sits on 8123 and the previous TypeScript harness (`CPK-DeepAgents-TS`) on 8124/3000. All three publish overlapping graph ids (`sample_agent`, …), so on a shared port whichever server bound first silently answers for the others. Change the agent port and `LANGGRAPH_DEPLOYMENT_URL` must follow.

**Identity in SSE mode.** With no `CPK_INTELLIGENCE_API_KEY` the runtime runs in SSE mode with an in-memory runner. From runtime 1.83 that mode refuses `GET /threads` with 403 unless callers are identified, so the harness passes `identifyUser` (reading `x-user-id` from `Providers`) in SSE mode too. No page shows this; see [§9](#9-known-issues--doc-vs-implementation-discrepancies) item 15.

---

## 4. Prerequisites

| Requirement | Version used | Notes |
|---|---|---|
| Node.js | 24.19.0 (20+) | |
| npm | 11.17.0 | |
| OpenAI API key | — | **Required.** Agents use gpt-4o; reasoning uses gpt-5-mini; Voice transcribes through `@copilotkit/voice`'s OpenAI service. |
| Network access to `mcp.excalidraw.com` | — | Only for MCP Apps. |
| CopilotKit Intelligence key | — | **Not** required. Threads work locally through `identifyUser`. |

No Python and no global CLI — `@langchain/langgraph-cli` is a dev dependency of `backend/`.

---

## 5. Setup

```bash
git clone <this-repo> deepagents-ts && cd deepagents-ts
cd backend  && npm install && cd ..
cd frontend && npm install && cd ..
cd autorecorder && npm install && cd ..   # only for recordings / doctor
```

`backend/package.json` pins `zod@^3.25.76` (sdk-js peers on zod 3; deepagents nests its own zod 4) and adds a `zod4` alias for the one state field that needs a reducer ([§9](#9-known-issues--doc-vs-implementation-discrepancies) item 22). `frontend/package.json` pins `@ag-ui/client@1.0.2` — any other version installs a second copy and `LangGraphAgent` stops type-checking against the runtime (item 2).

**Environment** — two processes, two files:

```bash
cp .env.example backend/.env         # keep the backend blocks
cp .env.example frontend/.env.local  # keep the frontend blocks
```

| Variable | File | Required | What it does |
|---|---|---|---|
| `OPENAI_API_KEY` | `backend/.env` | **yes** | Model key for every agent. |
| `OPENAI_MODEL` | `backend/.env` | no | Default `gpt-4o`. |
| `REASONING_MODEL` | `backend/.env` | no | Default `gpt-5-mini`. Must return reasoning summaries on the Responses API. |
| `OPENAI_TRANSCRIPTION_API_KEY` | `frontend/.env.local` | for Voice | Without it the mic never renders and `/transcribe` answers 503. Can equal `OPENAI_API_KEY`. |
| `LANGGRAPH_DEPLOYMENT_URL` | `frontend/.env.local` | no | Default `http://localhost:8125`. |
| `CPK_INTELLIGENCE_API_KEY`, `COPILOTKIT_LICENSE_TOKEN` | `frontend/.env.local` | no | Intelligence mode; not needed here. |
| `NEXT_PUBLIC_DEMO_USER_ID` / `_NAME` | `frontend/.env.local` | no | The identity threads are keyed on. |

---

## 6. Running the project

Two terminals.

```bash
# 1 — agent server
cd backend && npm run dev          # = langgraphjs dev --port 8125 --no-browser
```

Success: `🚀 API: http://localhost:8125`, then nineteen `Registering graph with id '…'` lines. Check: `curl http://localhost:8125/ok` → `{"ok":true}`.

```bash
# 2 — app
cd frontend && npm run dev         # = next dev -p 3001
```

Success: `✓ Ready` and `Local: http://localhost:3001`. Open it and start at **/quickstart** — if that answers, the plumbing for every other route is fine.

---

## 7. What to expect — walkthrough per section

Every route has a notes page (what it shows, a **Try it** box, findings, source) and a chrome-free demo at `<route>/demo-chat`. Tabs on a demo are variants of the page's own snippets.

### Getting Started
- **`/quickstart`** → `sample_agent`. *Try:* `What's the weather in Lisbon?` *Pass:* streamed reply, collapsed `Called get_weather` row. *Fail:* error banner — agent server down or key missing.

### Basics · Prebuilt Components
- **`/prebuilt-components/chat`** — the inline chat with suggestions. *Try:* `What's the weather in Lisbon?` → "sunny".
- **`/prebuilt-components/sidebar`** — open on load, beside main content; toggle closes/reopens.
- **`/prebuilt-components/popup`** — open on load, placeholder "Ask the popup anything...".
- **`/prebuilt-components/chat-controls`** — tabs Controlled / Context / Feedback. *Pass:* "Ask the assistant" opens the sidebar; 👍 logs `feedback: up on resp_…`. *Known:* Context tab's popup starts open despite `defaultOpen={false}` (item 4).

### Basics · Custom Look and Feel
- **`/custom-look-and-feel/css`** — HALCYON theme / v2 tokens / v1 classes / labels & icons. *Pass:* mono paper user bubble with a copper rule and `→`.
- **`/custom-look-and-feel/slots`** — seven slot variants. *Pass:* gradient welcome card, indigo "SLOT" replies, tagged disclaimer.
- **`/custom-look-and-feel/markdown`** — restyle tags / class string / replace renderer / custom tag. *Pass:* teal heading, magenta wavy link; the custom tag renders as `Hi Doc 42.` with chip counter 0.
- **`/custom-look-and-feel/headless-ui`** — Minimal and Complete headless chats. *Pass:* Complete shows a blue `get_weather(Rome) — complete` card inside the bubble.
- **`/custom-look-and-feel/reasoning-messages`** → `reasoning_agent`. Five customisation tabs. *Known:* cards repeat and land below the reply (item 9).

### Basics
- **`/multimodal-attachments`** — attach an image and ask what's in it. *Pass:* the model reads it. Second tab refuses a PDF with a toast line. *Known:* third tab (page's base64 handler) fails on files over ~100 KB (item 11).
- **`/voice`** → `voice-demo` on its own runtime. *Pass:* strip reads `audioFileTranscriptionEnabled: true`, a mic button is in the composer, 🎙 sample → answered. *Fail:* `false` — `OPENAI_TRANSCRIPTION_API_KEY` missing.
- **`/generative-ui/reasoning`** — default card vs `ReasoningBlock`. *Pass:* amber "REASONING" banners with the summary.

### Basics · Threads
- **`/prebuilt-components/copilot-threads-drawer`** — drawer + chat + your own "New conversation" button; provider-owned and controlled tabs. *Pass:* button changes the `threadId` readout and clears the transcript; conversations appear as rows.
- **`/headless-threads`** — `useThreads` list with rename/archive/delete.

### App Control
- **`/frontend-tools`** — `Say hello to Ada` → browser `alert()`, a green log line, then a reply.

### Generative UI · Controlled
- **`/generative-ui/tool-based`** — `Chart the populations of the 4 largest US cities.` → inline bar chart, in both CopilotChat and the headless `CopilotChatToolCallsView` tab.
- **`/generative-ui/tool-rendering`** — `What's the weather in Tokyo?` → grey `Called the weather API for Tokyo.`
- **`/generative-ui/state-rendering`** — `Research why the sky is blue`. *Known regression:* rows stay ⏳ (item 18).

### Generative UI · Declarative · Components and surfaces
All eight run on the Quickstart's Deep Agent with only the page's provider config added (the pages' "Already have CopilotKit running? Do step 3 only"), except the Components page's own setup tab. Snippets that use undefined names are compiled with pinned `@ts-expect-error`s and never run.
- **`/generative-ui/components`** — *Page's setup* tab: **broken as printed**, every run ends in `RUN_ERROR: chat() needs a threadId`. *Deep Agent* tab: `Compare the Starter, Team, and Enterprise plans in a table` → a table surface or a plain markdown table, depending on the run.
- **`/generative-ui/components/surfaces`** — **broken as printed**: the featured target shows "ReferenceError: ProductRow is not defined" before any prompt.
- **`/generative-ui/components/catalogs`** — the page's shop catalog; measured: an empty assistant turn for a product-card request.
- **`/generative-ui/components/standard-catalog`** — `Compare the Starter, Team, and Enterprise plans in a table` → a real table surface on the standardUI tab.
- **`/generative-ui/components/state-and-actions`** — `Show a product card for the Trail Runner shoe, product id tr-1` → a ProductCard; Add to cart shows the page's error path ("no useGenerativeUIFunction handler is mounted").
- **`/generative-ui/components/theming`** — theme tabs; the theme was not seen to apply in the measured run.
- **`/generative-ui/components/transports`** — Markdown tab renders a surface; `agentIds: ["shop"]` gives this agent plain text only.
- **`/generative-ui/components/markdown-mode`** — works about one run in four (a live seat slider and total); otherwise an invalid-props error, a partial surface, or a silent drop. `sendContext: false` renders nothing.

- **`/generative-ui/components/from-a2ui`** — **broken as printed**: both tabs fail with `ReferenceError: Airport is not defined` and neither reaches a chat. (As printed, Before failed earlier, on `z`; the obvious `import { z } from "zod"` is added as a marked deviation.)

### Generative UI · Declarative · A2UI and others
- **`/generative-ui/a2ui`** — reference; links to both approaches.
- **`/generative-ui/a2ui/dynamic-schema`** — `Show a KPI dashboard…` → building skeleton, then a surface with three metrics.
- **`/generative-ui/a2ui/fixed-schema`** — **broken as printed.** `Find me flights from SFO to JFK next Friday` → the agent calls `search_flights`, then an error banner: "Cannot read properties of undefined (reading 'render')". No cards (item 16).
- **`/generative-ui/json-render`** — `Show total revenue with a breakdown by region.` → metric card + donut.
- **`/generative-ui/hashbrown`** — `Show me a Q4 sales summary dashboard.` → Markdown, metric, charts, deal card.

### Generative UI · Open-ended
- **`/generative-ui/mcp-apps`** — two tabs. *Page's config:* **no app** (item 13). *Corrected URL:* Excalidraw diagram renders after a few seconds.
- **`/generative-ui/open-generative-ui`** — Minimal: `build me a simple greeting card` → styled card in an iframe. Advanced: a calculator whose `=` calls the host (`[open-gen-ui/advanced] evaluateExpression 1+2 = 3` in the console) but displays `[object Object]` (item 14).

### Interactivity · Shared state
- **`/shared-state/in-app-agent-read`** — `Please set the language to Spanish.` *Known:* replies in Spanish, panel stays `english` (item 19).
- **`/shared-state/in-app-agent-write`** — Toggle Language round-trips; the model never sees it (item 20).
- **`/shared-state/predictive-state-updates`** — State streaming: Prebuilt agent / Custom graph · manual (Manually Predictive) / Custom graph · tool (Tool-based Predictive). *Pass:* both custom tabs fill Agent Progress. *Known:* Prebuilt stays empty (item 21).
- **`/shared-state/state-inputs-outputs`**, **`/shared-state/workflow-execution`** — reference only (items 23–24).

### Interactivity · Human-in-the-loop
- **`/human-in-the-loop`** (HITL Overview) — Pattern 1 `useHumanInTheLoop` and Pattern 2 `useInterrupt`. `Please book an intro call with the sales team…` → picker → pick a slot → "scheduled for tomorrow at 10:00 AM".
- **`/human-in-the-loop/useInterrupt`** — same, render prop verbatim.
- **`/human-in-the-loop/headless`** — press **Book call**, then a slot; no chat on the first tab.
- **`/human-in-the-loop/governed-actions`** — approval card stops the run until Approve/Reject.

### Agent capabilities
- **`/multi-agent/subagents`** — `Write a short paragraph about why octopuses are smart.` → three delegation cards fill live. Send a second message in the same thread: entries outgrow unique ids (item 22).

---

## 8. Testing checklist / current status

Verified 2026-10-30 against live servers: every graph driven through the real `CopilotRuntime` route (AG-UI events inspected), and every demo driven in Chromium with screenshots reviewed. HITL resumes, MCP app rendering, the sandbox host bridge, attachments, transcription and the drawer's new-conversation button were exercised interactively, not just loaded.

| Doc page | Route | Status | Notes |
|---|---|---|---|
| [Quickstart](https://docs.copilotkit.ai/deepagents/quickstart) | `/quickstart` | ✅ | Page now uses `<CopilotKitProvider agentId>` |
| [CopilotChat](https://docs.copilotkit.ai/deepagents/prebuilt-components/chat) | `/prebuilt-components/chat` | ✅ | Gallery agent slug swapped |
| [CopilotSidebar](https://docs.copilotkit.ai/deepagents/prebuilt-components/sidebar) | `/prebuilt-components/sidebar` | ✅ | Undefined helpers written in |
| [CopilotPopup](https://docs.copilotkit.ai/deepagents/prebuilt-components/popup) | `/prebuilt-components/popup` | ✅ | Undefined helpers written in |
| [Open, close, and feedback](https://docs.copilotkit.ai/deepagents/prebuilt-components/chat-controls) | `/prebuilt-components/chat-controls` | ⚠️ | `defaultOpen` ignored in dev; sibling button out of sync |
| [CSS Customization](https://docs.copilotkit.ai/deepagents/custom-look-and-feel/css) | `/custom-look-and-feel/css` | ⚠️ | v1 import, missing classes, no `icons` prop, invalid font CSS |
| [Slots](https://docs.copilotkit.ai/deepagents/custom-look-and-feel/slots) | `/custom-look-and-feel/slots` | ⚠️ | Two examples don't compile |
| [Markdown Rendering](https://docs.copilotkit.ai/deepagents/custom-look-and-feel/markdown) | `/custom-look-and-feel/markdown` | ✅ | Every claim checked out |
| [Headless UI](https://docs.copilotkit.ai/deepagents/custom-look-and-feel/headless-ui) | `/custom-look-and-feel/headless-ui` | ✅ | Undefined UI-kit imports |
| [Reasoning Messages](https://docs.copilotkit.ai/deepagents/custom-look-and-feel/reasoning-messages) | `/custom-look-and-feel/reasoning-messages` | ⚠️ | No backend guidance; duplicate cards; prop leak; TS2322 |
| [Multimodal Attachments](https://docs.copilotkit.ai/deepagents/multimodal-attachments) | `/multimodal-attachments` | ⚠️ | Page's base64 handler crashes; `onError` TS2339 |
| [Voice](https://docs.copilotkit.ai/deepagents/voice) | `/voice` | ✅ | Response field is `text`, not `transcription` |
| [Reasoning](https://docs.copilotkit.ai/deepagents/generative-ui/reasoning) | `/generative-ui/reasoning` | ⚠️ | Same reasoning backend gap and id mismatch |
| [Threads Drawer](https://docs.copilotkit.ai/deepagents/prebuilt-components/copilot-threads-drawer) | `/prebuilt-components/copilot-threads-drawer` | ✅ | Needs `identifyUser` in SSE mode |
| [Headless Threads](https://docs.copilotkit.ai/deepagents/headless-threads) | `/headless-threads` | ✅ | Same |
| [Frontend Tools](https://docs.copilotkit.ai/deepagents/frontend-tools) | `/frontend-tools` | ✅ | Re-verified on 1.83 |
| [Components as Tools](https://docs.copilotkit.ai/deepagents/generative-ui/tool-based) | `/generative-ui/tool-based` | ✅ | Python-only backend |
| [Tool Call Rendering](https://docs.copilotkit.ai/deepagents/generative-ui/tool-rendering) | `/generative-ui/tool-rendering` | ✅ | Re-verified on 1.83 |
| [State Rendering](https://docs.copilotkit.ai/deepagents/generative-ui/state-rendering) | `/generative-ui/state-rendering` | ⚠️ | **Regression on 1.83** — rows stay ⏳ |
| [Components and surfaces](https://docs.copilotkit.ai/deepagents/generative-ui/components) | `/generative-ui/components` | ❌ | Page's Try it: RUN_ERROR threadId + TS2345; import 500s the app without maplibre-gl |
| [Surfaces](https://docs.copilotkit.ai/deepagents/generative-ui/components/surfaces) | `/generative-ui/components/surfaces` | ❌ | `ProductRow` / `Product` undefined — crashes as printed |
| [Catalogs](https://docs.copilotkit.ai/deepagents/generative-ui/components/catalogs) | `/generative-ui/components/catalogs` | ⚠️ | Catalog runs; agent turn came back empty; other snippets undefined |
| [Standard catalog](https://docs.copilotkit.ai/deepagents/generative-ui/components/standard-catalog) | `/generative-ui/components/standard-catalog` | ✅ | Table surface rendered from the TS Deep Agent |
| [State and actions](https://docs.copilotkit.ai/deepagents/generative-ui/components/state-and-actions) | `/generative-ui/components/state-and-actions` | ⚠️ | `shopUI` declared twice; `Cart` undefined; event + error path work |
| [Theming](https://docs.copilotkit.ai/deepagents/generative-ui/components/theming) | `/generative-ui/components/theming` | ⚠️ | Theme not seen to apply in the measured run |
| [Transports](https://docs.copilotkit.ai/deepagents/generative-ui/components/transports) | `/generative-ui/components/transports` | ✅ | Markdown surface rendered; `agentIds` behaves as described |
| [Markdown mode](https://docs.copilotkit.ai/deepagents/generative-ui/components/markdown-mode) | `/generative-ui/components/markdown-mode` | ⚠️ | 1 of 4 runs worked; unparseable blocks drop silently; `sendContext: false` backend is Python-only |
| [Adopt from A2UI](https://docs.copilotkit.ai/deepagents/generative-ui/components/from-a2ui) | `/generative-ui/components/from-a2ui` | ❌ | Both catalogs use undefined `z`, `Airport`, `Arrow`; with the `z` import added, still `ReferenceError: Airport` |
| [A2UI](https://docs.copilotkit.ai/deepagents/generative-ui/a2ui) | `/generative-ui/a2ui` | 📄 | Overview; Python-only |
| [Dynamic Schema A2UI](https://docs.copilotkit.ai/deepagents/generative-ui/a2ui/dynamic-schema) | `/generative-ui/a2ui/dynamic-schema` | ✅ | Python-only; `myCatalog` undefined |
| [Fixed Schema A2UI](https://docs.copilotkit.ai/deepagents/generative-ui/a2ui/fixed-schema) | `/generative-ui/a2ui/fixed-schema` | ❌ | Python-only agent; sdk-js has no `a2ui`; schema file not printed — RUN_ERROR |
| [JSON Render](https://docs.copilotkit.ai/deepagents/generative-ui/json-render) | `/generative-ui/json-render` | ✅ | Agent and 5 files not on page |
| [Hashbrown](https://docs.copilotkit.ai/deepagents/generative-ui/hashbrown) | `/generative-ui/hashbrown` | ✅ | Agent not on page |
| [MCP Apps](https://docs.copilotkit.ai/deepagents/generative-ui/mcp-apps) | `/generative-ui/mcp-apps` | ❌ | Page's URL redirects, no tools; `/mcp` works |
| [Open Generative UI](https://docs.copilotkit.ai/deepagents/generative-ui/open-generative-ui) | `/generative-ui/open-generative-ui` | ⚠️ | Host-function description vs return mismatch |
| [Reading agent state](https://docs.copilotkit.ai/deepagents/shared-state/in-app-agent-read) | `/shared-state/in-app-agent-read` | ⚠️ | Panel never follows (reproduced on 1.83) |
| [Writing agent state](https://docs.copilotkit.ai/deepagents/shared-state/in-app-agent-write) | `/shared-state/in-app-agent-write` | ⚠️ | Model never sees the value |
| [State streaming](https://docs.copilotkit.ai/deepagents/shared-state/predictive-state-updates?agent-type=prebuilt) | `/shared-state/predictive-state-updates` | ⚠️ | Prebuilt empty; Manually / Tool-based Predictive ✅ |
| [Input/Output Schemas](https://docs.copilotkit.ai/deepagents/shared-state/state-inputs-outputs) | `/shared-state/state-inputs-outputs` | 📄 | JS server ignores `output` |
| [Workflow Execution](https://docs.copilotkit.ai/deepagents/shared-state/workflow-execution) | `/shared-state/workflow-execution` | 📄 | Duplicate of the page above |
| [HITL Overview](https://docs.copilotkit.ai/deepagents/human-in-the-loop/index) | `/human-in-the-loop` | ✅ | Both patterns resume |
| [Pausing the Agent for Input](https://docs.copilotkit.ai/deepagents/human-in-the-loop/useInterrupt) | `/human-in-the-loop/useInterrupt` | ✅ | Python `create_agent` backend; `enabled` snippet broken |
| [Headless Interrupts](https://docs.copilotkit.ai/deepagents/human-in-the-loop/headless) | `/human-in-the-loop/headless` | ✅ | Preferred panel can't read the payload on LangGraph |
| [Governed Action Approval UI](https://docs.copilotkit.ai/deepagents/human-in-the-loop/governed-actions) | `/human-in-the-loop/governed-actions` | ✅ | `useInterrupt` variant still TS2322 |
| [Sub-agents](https://docs.copilotkit.ai/deepagents/multi-agent/subagents) | `/multi-agent/subagents` | ⚠️ | Page's reducer doubles the log; zod-3 reducer silently dropped |

**Totals:** 21 ✅ Working · 16 ⚠️ Partial · 5 ❌ Broken · 3 📄 Reference (45 doc pages).

The same table is rendered in-app at `/status` from `frontend/src/lib/nav-config.ts` — the single source of truth for routes, statuses and doc links.

---

## 9. Known issues / doc-vs-implementation discrepancies

Every item was reproduced against the installed packages above. "Compile error" means `tsc` against the snippet as printed; each is pinned in the code with a `@ts-expect-error` that the build consumes (an unused one is itself an error, TS2578), so the build passing *is* the evidence.

### Setup

1. **zod still conflicts.** `deepagents@1.16.2` depends on zod ^4; `@copilotkit/sdk-js@1.83.0` peer-requires zod 3 only. Pin `zod@^3.25.76`.
2. **`@ag-ui/client` must be exactly 1.0.2.** With 1.0.3 at top level, react-core and runtime keep their own 1.0.2 and `new CopilotRuntime({ agents })` fails: `LangGraphAgent` "has separate declarations of a private property `_debug`". The updated Quickstart now pins 1.0.2 for this reason, without saying what breaks otherwise.
3. **The docs disagree on the provider.** The Quickstart switched this sync to `<CopilotKitProvider agentId>`; every prebuilt, reasoning, voice and HITL page still uses `<CopilotKit agent>`. Predictive state still needs `<CopilotKit>`'s listeners, so this app stays on it.

### Basics

4. **Open/close — `defaultOpen={false}` is ignored in development.** Measured: with React StrictMode off the popup starts closed; with Next's default StrictMode it opens. react-core 1.83.0 adopts the parent provider's `isModalOpen` (default `true`) in an effect guarded by a skip-first-run ref, and StrictMode's double invocation spends the skip.
5. **Open/close — a sibling `OpenChatButton` reads the root configuration**, not the popup's. With StrictMode off, the button says *Close chat* while the popup is closed; its first click is a no-op.
6. **CSS — `CopilotKitCSSProperties` is imported from `@copilotkit/react-ui`** (v1). `.copilotKitMarkdown` and `.copilotKitCodeBlock` appear 0 times in the v2 bundle (10/12 classes exist). `icons` is not a v2 `CopilotChat` prop. `font-family: "Arial, sans-serif"` quotes the whole list, naming a nonexistent family.
7. **Slots — two examples don't compile.** The custom message view: TS7031 ×2, TS7006, and TS2322 (lacks the `Cursor` static). The props override: `"data-testid"` TS2353. The three "teaching extracts" are one file printed three times, each cut mid-function, components only `declare`d.
8. **Headless UI** uses `visible`, `Avatar`, `Bot`, `User`, `cn`, `AttachmentChip`, `MultimodalPart` without defining them, names a `useRenderedMessages` hook its code never defines, and logs a `[langgraph-python:…]` tag.
9. **Reasoning (both pages) — no backend guidance, and the cards misbehave.** A Deep Agent shows no card until the model is built with `useResponsesApi: true, reasoning: { summary: "auto" }`. The named `o4-mini` is listed for the verifying key yet refuses calls; `gpt-5-mini` works. Once working: one turn rendered **five** collapsed cards, all **below** the reply. Streamed `REASONING_MESSAGE_START` ids are random UUIDs; the final `MESSAGES_SNAPSHOT` carries `resp_…-reasoning-0` — never matched.
10. **Reasoning Messages — `CustomHeader` spreads `elapsedSeconds`** (in the page's own prop table, missing from its destructure) onto a `<button>`: React warns on every message. The render-prop example fails TS2322 (missing `Header`/`Content`/`Toggle` statics).
11. **Multimodal — the page's base64 `onUpload` crashes**: `String.fromCharCode(...bytes)` throws `RangeError: Maximum call stack size exceeded` on a 600 KB file (default cap 20 MB). `onError={(event) => event.code…}` fails TS2339 — the prop unions with the div's native `onError`. Images reach the Deep Agent fine.
12. **Voice — the response field is `text`.** The page says the handler wraps the transcript as `{ transcription }`; a real clip returns `{"text": "...", "size", "type"}`. Its `@ts-ignore` "pending release" is stale on 1.83 (TS2578 when made an expect-error). The rest — `/info` flag, 503, `audio` field name — holds.

### Generative UI

13. **MCP Apps — the page's server URL never yields tools.** `https://mcp.excalidraw.com` answers `308 → /mcp`; the MCP client refuses ("unexpected redirect"), tool discovery fails in a server log only, and the Deep Agent improvises a `.excalidraw` file with `write_file`. With `/mcp` the app renders. Step 1 also links `/langgraph/quickstart`.
14. **Open Generative UI — the host function lies about its return.** `evaluateExpression`'s description promises "the numeric result"; its handler returns `{ ok, value }`. The generated calculator showed `[object Object]` while the host logged `1+2 = 3`. The advanced snippet is truncated mid-JSX and spliced into the next file; `VISUALIZATION_DESIGN_SKILL` is undefined.
15. **Threads — the 1.83 runtime 403s the thread list without identity**, and the drawer shows "Loading threads…" forever with no error. The pages only configure identity alongside Intelligence.
16. **A2UI — `@copilotkit/sdk-js` has no A2UI helpers.** All agent code is Python on `from copilotkit import a2ui`. Dynamic schema translates (the TS middleware injects `generate_a2ui`). **Fixed schema does not, and is left broken:** translated line for line, `import { a2ui } from "@copilotkit/sdk-js"` fails with TS2305 and, at load, "does not provide an export named 'a2ui'" — which stops the LangGraph dev server from starting, taking all 19 graphs down (measured). The route reads `a2ui` off a namespace import and calls `load_schema` inside the tool so only that agent breaks; the run then ends in `RUN_ERROR: Cannot read properties of undefined (reading 'render')`. `flight_schema.json` is never printed (and is not supplied here); `myCatalog` is undefined; the catalog guide link climbs out of `/deepagents`; dynamic and fixed need opposite `injectA2UITool` and so two runtimes.
17. **Components as Tools / JSON Render / Hashbrown** — backend steps Python-only or absent; `barChartPropsSchema`, `BarChart`, `metric-card`, `charts/*`, `types`, `suggestions` never shown. Hashbrown's chat names no `agentId` and works only under the page's own provider. A first prompt written from Hashbrown's prose omitted the `props` wrapper and rendered nothing.
18. **State Rendering — regression on 1.83.** The previous harness recorded it working; now the rows stay ⏳ after the reply (three runs). The raw stream and server thread state both reach `done: true` — the final state is emitted and not applied by `useAgent`.

### Interactivity

19. **Reading agent state** — reproduced on 1.83: the agent answers in Spanish while the panel and `agent.state` stay `english`. Same symptom as item 18.
20. **Writing agent state** — `exposeState` cannot read a field declared on another middleware; the model never sees the value.
21. **State streaming, Prebuilt agent** — Agent Progress stays empty all run; both Custom Graph variants fill.
22. **Sub-agents.** (a) The page's backend uses `operator.add` on `delegations`, and a callout on the same page warns that reducer doubles the log. Measured with the client's echo: turn 1 → 3 entries / 3 ids; turn 2 → **8 entries / 5 ids**. (b) In TS on zod 3, langchain 1.6 silently drops a `withLangGraph` reducer on middleware state — only the last delegation survived; it honours reducers only for zod 4 / `ReducedValue`. (c) Python `create_agent`, not Deep Agents, and no mention of `createDeepAgent({ subagents })`.
23. **Input/Output Schemas** — the JS dev server ignores `output`; reference only.
24. **Workflow Execution** serves Input/Output Schemas' content.
25. **useInterrupt** — Python `create_agent` backend. The `enabled: (event) => event.value.type === "ask"` example reads `.type` off what is, measured, a JSON string (the page's own main example parses it), so neither predicate enables. `AskCard`, `ApproveCard`, `RequestAccessCard`, `lookupUserDepartment`, `TimePickerCard`, `generateFallbackSlots` undefined.
26. **Headless Interrupts** — the "preferred" `renderInChat: false` panel reads `interrupt?.message`, which is `null` on LangGraph's legacy flow: it prints "a call" while the raw hook shows the real topic. `SLOTS`, `AppSurface` undefined.
27. **Governed actions** — the `useInterrupt` variant's `render` returns `null` (TS2322).
28. **Demo-gallery slugs everywhere.** `agentic_chat`, `prebuilt-sidebar`, `reasoning-default`, `gen-ui-interrupt`, `hitl-in-chat`, `byoc_json_render`, `my-agent`… none is registered by the Deep Agents Quickstart.

### Generative UI · Components and surfaces

29. **The generative-ui import takes down the whole Next app without `maplibre-gl`.** Every snippet imports `@copilotkit/react-core/v2/generative-ui`; with only the four packages the Components page installs, the Next 16 dev build fails with `Module not found: Can't resolve 'maplibre-gl'` and **every route in the app returned 500**, Quickstart included. The Standard catalog page calls the package optional ("Without it, the map shows a list of the places"). This repo installs it — the command the Standard catalog page prints — to keep the app up.
30. **The Components page's Try it does not run.** It is a `BuiltInAgent` on TanStack AI, not a Deep Agent. Against the `@tanstack/ai` its unpinned install resolves (1.0.1), `chat({...})` fails TS2345 (`threadId` required), and every run ends in `RUN_ERROR: chat() needs a threadId`. Left as printed.
31. **No page shows a TypeScript agent.** Agent-side guidance is "for a LangGraph Python agent, add `CopilotKitMiddleware`". The Quickstart's TS Deep Agent, unchanged, is offered `render_ui` and uses it in some runs (a real table, a real ProductCard) and answers in plain markdown in others.
32. **Surfaces crashes as printed** — `FeaturedProducts` uses `Product` and `ProductRow`, never defined: TS2304 ×2 and `ReferenceError: ProductRow is not defined` on mount. "One target for each item" uses an undefined `product`.
33. **State and actions** declares `export const shopUI` in `app/catalog.tsx` twice with different contents, uses `ProductCard` before defining it, and passes a `Cart` (with `addItem`) that no page defines — so the click handler and live state cannot be mounted. The event and its error path ("`addToCart` is declared, but no useGenerativeUIFunction handler is mounted") work as described.
34. **Undefined names elsewhere** — Catalogs: `cartUI`, `Hero`, `Panel`, `fs`. Standard catalog: `ProductCard`, `productSchema`. Transports: `agent`. All compiled with pinned `@ts-expect-error`s, never run.
35. **Measured behaviour that falls short** — Catalogs: an empty assistant turn for a product-card request (its ProductCard says to copy values "from a product of a tool result", and no page gives one). Theming: the theme was not seen to apply. Markdown mode: of four runs of the same prompt, one rendered a working slider and live total; one failed with `invalid props (text: Invalid input)`; one painted partly with a stray `}`; and one, whose block escaped every quote and so was not valid JSON, vanished with no error or fallback; `sendContext: false` has only a Python backend half, and the agent claimed it built UI while nothing rendered. Several links drop the `/deepagents` prefix.

36. **Adopt from A2UI: neither side of the migration builds.** The Before catalog (`createCatalog` from `@copilotkit/a2ui-renderer`) and the After catalog (`createGenerativeUI`) both use `z` without importing it and register `Airport` and `Arrow` components the page never defines (TS2304 ×5). As printed, the Before tab failed with `ReferenceError: z is not defined` and the After tab with `ReferenceError: Airport is not defined`. The obvious `import { z } from "zod"` is now added to both files as a marked deviation; it fixes nothing, and both tabs fail on `Airport`. Apart from those names the API matches the installed 1.83.0 packages. The runtime snippets pass an undefined `agents` (TS18004); the providers are printed as opening tags only.

Harness glue on these routes, all of it outside the page's code: the Components runtime is mounted at `/api/copilotkit-genui` (the page's path is this app's main runtime); an `AgentScope` restates `agentId` because this app's root `<CopilotKit>` otherwise resolves every nested demo to agent `"default"`; an `ErrorBox` shows a snippet's crash on screen.

---

## 10. Troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| `npm install` in `backend/` fails with zod `ERESOLVE` | item 1 | Keep the pinned `zod@^3.25.76` |
| `LangGraphAgent` not assignable to `AbstractAgent` in `tsc` | Two `@ag-ui/client` copies (item 2) | Pin `@ag-ui/client@1.0.2`, reinstall |
| Every route errors, agent log silent | Runtime can't reach `:8125` | `curl localhost:8125/ok`; check `LANGGRAPH_DEPLOYMENT_URL` |
| Answers come from the wrong graph | Another harness owns the port | This repo is 8125/3001; the previous TS harness 8124/3000; Python 8123 |
| `EADDRINUSE :8124` or `:3000` | Previous harness still running | Use this repo's scripts (8125/3001) |
| Drawer stuck on "Loading threads…" | Runtime 403 without identity (item 15) | Keep `identifyUser` in `intelligence-runtime.ts` |
| No reasoning card at all | Model not returning summaries | `REASONING_MODEL=gpt-5-mini`; keep `useResponsesApi` + `summary` |
| `404 The model o4-mini does not exist` | Key has no access | Same as above |
| No mic button | `OPENAI_TRANSCRIPTION_API_KEY` unset | Add it to `frontend/.env.local` |
| MCP Apps shows nothing | item 13 | Use the Corrected URL tab |
| A2UI tool result shows as text | Agent outside the runtime's `a2ui.agents` | Add its key to `a2ui.agents` |
| Agent server won't start: "does not provide an export named 'a2ui'" | A literal `import { a2ui }` from sdk-js (item 16) | Keep `a2uiFixed.ts`'s namespace import |
| Sub-agent log shows only one entry | zod-3 reducer dropped (item 22b) | Declare the field with zod 4 / `ReducedValue` |
| Hydration warning on the drawer | Random `threadId` server vs client | Read it after mount (done here) |

---

## Doc drift detection

`/doc-sync` → **Sync docs now** fetches the markdown behind all 46 tracked pages (45 + the introduction), diffs each against `doc-snapshot/pages/`, replaces the copy, and ranks changes High (code block) / Medium (heading or nearby prose) / Low. `doc-snapshot/CHANGELOG.md` records changes at the moment they are found. The 2026-10-30 baseline flagged exactly two High changes — Quickstart (provider, `@ag-ui/client@1.0.2`, catch-all route, PATCH/DELETE) and Threads Drawer (new-button section) — both implemented here. Tracked pages come from `nav-config.ts`, so adding a route adds its page to the watch list.

---

## 10.5. The recording pipeline

```bash
npm run record:doctor          # static config check — must exit 0
npm run record:doctor:online   # plus every route, doc URL and selector, live
npm run record -- --quickstart # one page, against running servers
npm run record:all             # every page
```

34 takes. Pages with a defect an ordinary take films carry a `knownIssue`, report `[ISSUE]`, and type the finding into an on-screen Notepad: Reasoning Messages, Reasoning, State Rendering, MCP Apps, Fixed Schema A2UI (ends on the error banner), Sub-agents (two turns), Reading/Writing agent state, State streaming (Prebuilt). Adopt from A2UI has no take: the recorder's frozen core requires a visible chat before it acts, and both of that page's providers crash on load, so it is checked by hand. Takes record the first tab of a tabbed demo only; defects on later tabs are verified in §8, not on video. Narration in `autorecorder/audio/` covers the three shared-state takes. Videos are build output and not committed.

---

## 11. Project structure

```
├── README.md · CLAUDE.md · project-context.md · .env.example
├── backend/
│   ├── langgraph.json            19 graph ids → module:export
│   ├── agent.ts                  Quickstart agent (sample_agent)
│   └── src/
│       ├── shared.ts             model ids from env
│       ├── reasoning.ts          Responses-API reasoning model
│       ├── toolBased.ts · declarative.ts · openGenUi.ts
│       ├── a2ui.ts                dynamic-schema agent
│       ├── a2uiFixed.ts           fixed-schema agent — literal translation, broken
│       ├── hitl.ts               book_call agent + schedule_meeting interrupt agent
│       ├── subagents.ts          supervisor + 3 sub-agents, zod-4 reducer
│       └── frontendTools · toolRendering · stateRendering · sharedState · predictiveState* · stateInputsOutputs
├── frontend/src/
│   ├── app/api/copilotkit/[[...slug]]          main runtime
│   ├── app/api/copilotkit-a2ui-fixed/[[...slug]]
│   ├── app/api/copilotkit-voice/[[...slug]]
│   ├── app/api/copilotkit-genui/[[...slug]]   the Components page's own BuiltInAgent runtime
│   ├── app/<doc path>/page.tsx                 notes (findings, source)
│   ├── app/<doc path>/demo-chat/               the live demo
│   ├── components/route-notes.tsx              shared notes layout
│   └── lib/  nav-config.ts · agents.ts · intelligence-runtime.ts · transcription-service.ts · doc-sync/
├── doc-snapshot/                pages/, manifest.json, CHANGELOG.md
└── autorecorder/                config/pages.config.ts, actions/, core/ (frozen)
```

---

## 12. References

**Getting Started** — [Quickstart](https://docs.copilotkit.ai/deepagents/quickstart)
**Basics** — [CopilotChat](https://docs.copilotkit.ai/deepagents/prebuilt-components/chat) · [CopilotSidebar](https://docs.copilotkit.ai/deepagents/prebuilt-components/sidebar) · [CopilotPopup](https://docs.copilotkit.ai/deepagents/prebuilt-components/popup) · [Open, close, and feedback](https://docs.copilotkit.ai/deepagents/prebuilt-components/chat-controls) · [CSS](https://docs.copilotkit.ai/deepagents/custom-look-and-feel/css) · [Slots](https://docs.copilotkit.ai/deepagents/custom-look-and-feel/slots) · [Markdown](https://docs.copilotkit.ai/deepagents/custom-look-and-feel/markdown) · [Headless UI](https://docs.copilotkit.ai/deepagents/custom-look-and-feel/headless-ui) · [Reasoning Messages](https://docs.copilotkit.ai/deepagents/custom-look-and-feel/reasoning-messages) · [Multimodal Attachments](https://docs.copilotkit.ai/deepagents/multimodal-attachments) · [Voice](https://docs.copilotkit.ai/deepagents/voice) · [Reasoning](https://docs.copilotkit.ai/deepagents/generative-ui/reasoning) · [Threads Drawer](https://docs.copilotkit.ai/deepagents/prebuilt-components/copilot-threads-drawer) · [Headless Threads](https://docs.copilotkit.ai/deepagents/headless-threads) · [Frontend Tools](https://docs.copilotkit.ai/deepagents/frontend-tools)
**Generative UI · Components and surfaces** — [Components and surfaces](https://docs.copilotkit.ai/deepagents/generative-ui/components) · [Surfaces](https://docs.copilotkit.ai/deepagents/generative-ui/components/surfaces) · [Catalogs](https://docs.copilotkit.ai/deepagents/generative-ui/components/catalogs) · [Standard catalog](https://docs.copilotkit.ai/deepagents/generative-ui/components/standard-catalog) · [State and actions](https://docs.copilotkit.ai/deepagents/generative-ui/components/state-and-actions) · [Theming](https://docs.copilotkit.ai/deepagents/generative-ui/components/theming) · [Transports](https://docs.copilotkit.ai/deepagents/generative-ui/components/transports) · [Markdown mode](https://docs.copilotkit.ai/deepagents/generative-ui/components/markdown-mode) · [Adopt from A2UI](https://docs.copilotkit.ai/deepagents/generative-ui/components/from-a2ui)
**Generative UI** — [Components as Tools](https://docs.copilotkit.ai/deepagents/generative-ui/tool-based) · [Tool Call Rendering](https://docs.copilotkit.ai/deepagents/generative-ui/tool-rendering) · [State Rendering](https://docs.copilotkit.ai/deepagents/generative-ui/state-rendering) · [A2UI](https://docs.copilotkit.ai/deepagents/generative-ui/a2ui) · [Dynamic Schema](https://docs.copilotkit.ai/deepagents/generative-ui/a2ui/dynamic-schema) · [Fixed Schema](https://docs.copilotkit.ai/deepagents/generative-ui/a2ui/fixed-schema) · [JSON Render](https://docs.copilotkit.ai/deepagents/generative-ui/json-render) · [Hashbrown](https://docs.copilotkit.ai/deepagents/generative-ui/hashbrown) · [MCP Apps](https://docs.copilotkit.ai/deepagents/generative-ui/mcp-apps) · [Open Generative UI](https://docs.copilotkit.ai/deepagents/generative-ui/open-generative-ui)
**Interactivity** — [Reading agent state](https://docs.copilotkit.ai/deepagents/shared-state/in-app-agent-read) · [Writing agent state](https://docs.copilotkit.ai/deepagents/shared-state/in-app-agent-write) · [State streaming](https://docs.copilotkit.ai/deepagents/shared-state/predictive-state-updates) · [Input/Output Schemas](https://docs.copilotkit.ai/deepagents/shared-state/state-inputs-outputs) · [Workflow Execution](https://docs.copilotkit.ai/deepagents/shared-state/workflow-execution) · [HITL Overview](https://docs.copilotkit.ai/deepagents/human-in-the-loop/index) · [Pausing the Agent for Input](https://docs.copilotkit.ai/deepagents/human-in-the-loop/useInterrupt) · [Headless Interrupts](https://docs.copilotkit.ai/deepagents/human-in-the-loop/headless) · [Governed Action Approval UI](https://docs.copilotkit.ai/deepagents/human-in-the-loop/governed-actions)
**Agent capabilities** — [Sub-agents](https://docs.copilotkit.ai/deepagents/multi-agent/subagents)
