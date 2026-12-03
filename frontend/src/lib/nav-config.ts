/**
 * The nav, the route headers, the status page, the doc-sync targets and the
 * README status table all read from here, so a doc page and its implementation
 * status are described exactly once.
 *
 * Route paths mirror the doc URLs under docs.copilotkit.ai/deepagents. Groups
 * and `section`s mirror the doc sidebar's separators and folders, in its order.
 * Every page here was read in its **TypeScript** tab where it has one; the
 * Python variants are the sibling repo's job. Where a page prints only Python,
 * the route says so — that absence is itself a finding for this repo.
 *
 * `agentId` is the agent key the route's demo drives — a graph id in
 * `backend/langgraph.json`, or an alias registered in `lib/agents.ts`. Routes
 * without one are reference-only.
 */

/**
 * There is exactly one doc-sync date in this repo, and it is not here: it is
 * `syncedAt` in `doc-snapshot/manifest.json`, written every time the sync
 * button runs.
 */
export const DOCS_ROOT = "https://docs.copilotkit.ai/deepagents";

export type RouteStatus = "working" | "partial" | "reference" | "broken" | "not-started";

export interface RouteMeta {
  path: string;
  title: string;
  /** Path under docs.copilotkit.ai, including any query the page needs. */
  docPath: string;
  summary: string;
  status: RouteStatus;
  statusNote?: string;
  /** The doc sidebar folder this page sits in, when it sits in one. */
  section?: string;
  /** Owns a live surface at `<path>/demo-chat`. */
  hasDemo?: boolean;
  /** Agent key the route drives. */
  agentId?: string;
  /** Extra agent keys the route's demo can switch between. */
  extraAgentIds?: string[];
  /** The page prints no TypeScript backend — only Python, or none at all. */
  noTsBackend?: boolean;
}

export function demoPath(route: RouteMeta): string | undefined {
  if (!route.hasDemo) return undefined;
  return route.path === "/" ? "/demo-chat" : `${route.path}/demo-chat`;
}

export interface NavGroup {
  title: string;
  routes: RouteMeta[];
}

export const NAV: NavGroup[] = [
  {
    title: "Getting Started",
    routes: [
      {
        path: "/",
        title: "Introduction",
        docPath: "/deepagents",
        summary: "What this harness covers and how the pieces fit together.",
        status: "reference",
        statusNote: "Landing page — orientation and the live agent roster.",
      },
      {
        path: "/quickstart",
        hasDemo: true,
        agentId: "sample_agent",
        title: "Quickstart",
        docPath: "/deepagents/quickstart",
        summary:
          "createDeepAgent with one TypeScript tool, served by the LangGraph dev server and reached through a CopilotRuntime route. The plumbing every other route stands on.",
        status: "working",
        statusNote:
          "Re-verified on 1.83: get_weather fires and the reply streams. The page now uses <CopilotKitProvider agentId>; this app stays on <CopilotKit> because State streaming needs its listeners.",
      },
    ],
  },
  {
    title: "Basics",
    routes: [
      {
        path: "/prebuilt-components/chat",
        section: "Prebuilt Components",
        hasDemo: true,
        agentId: "sample_agent",
        title: "CopilotChat",
        docPath: "/deepagents/prebuilt-components/chat",
        summary: "The inline chat surface, sized by its container.",
        status: "working",
        statusNote:
          "Works with the agent slug swapped — the page names agentic_chat, a demo-gallery slug no Deep Agents setup registers.",
      },
      {
        path: "/prebuilt-components/sidebar",
        section: "Prebuilt Components",
        hasDemo: true,
        agentId: "sample_agent",
        title: "CopilotSidebar",
        docPath: "/deepagents/prebuilt-components/sidebar",
        summary: "The docked, collapsible chat that sits beside your content.",
        status: "working",
        statusNote:
          "Works with the gallery slug swapped and the page's undefined MainContent/Suggestions written in.",
      },
      {
        path: "/prebuilt-components/popup",
        section: "Prebuilt Components",
        hasDemo: true,
        agentId: "sample_agent",
        title: "CopilotPopup",
        docPath: "/deepagents/prebuilt-components/popup",
        summary: "The floating launcher bubble that opens an overlay chat.",
        status: "working",
        statusNote:
          "Works with the gallery slug swapped and the page's undefined MainContent/Suggestions written in.",
      },
      {
        path: "/prebuilt-components/chat-controls",
        section: "Prebuilt Components",
        hasDemo: true,
        agentId: "sample_agent",
        title: "Open, close, and feedback",
        docPath: "/deepagents/prebuilt-components/chat-controls",
        summary:
          "Owning the sidebar's open state from outside it, opening it through the chat configuration context, and capturing thumbs up/down.",
        status: "partial",
        statusNote:
          "Controlled open state and feedback work. defaultOpen={false} is overridden in dev (StrictMode), and a sibling OpenChatButton reads the root config, so it disagrees with the popup until its first click.",
      },
      {
        path: "/custom-look-and-feel/css",
        section: "Custom Look and Feel",
        hasDemo: true,
        agentId: "sample_agent",
        title: "CSS Customization",
        docPath: "/deepagents/custom-look-and-feel/css",
        summary:
          "Re-skinning the chat with CSS — the page's v1 variables and class names next to the v2 shadcn tokens.",
        status: "partial",
        statusNote:
          "theme.css and the v2 tokens work. CopilotKitCSSProperties is a v1 import, two of twelve listed classes do not exist in v2, the icons prop does not exist, and the font snippet is invalid CSS.",
      },
      {
        path: "/custom-look-and-feel/slots",
        section: "Custom Look and Feel",
        hasDemo: true,
        agentId: "sample_agent",
        title: "Slots",
        docPath: "/deepagents/custom-look-and-feel/slots",
        summary:
          "Overriding chat sub-components with a class string, a props object, or a whole component, at any depth.",
        status: "partial",
        statusNote:
          "Every slot renders, but the custom-component and props-override examples do not compile as printed (TS7031/TS7006/TS2322, TS2353).",
      },
      {
        path: "/custom-look-and-feel/markdown",
        section: "Custom Look and Feel",
        hasDemo: true,
        agentId: "sample_agent",
        title: "Markdown Rendering",
        docPath: "/deepagents/custom-look-and-feel/markdown",
        summary:
          "Restyling the markdown in assistant replies through the markdownRenderer slot, or replacing the renderer.",
        status: "working",
        statusNote:
          "Every claim checked out, including the TS2353 on a custom tag and the sanitizer stripping it at runtime.",
      },
      {
        path: "/custom-look-and-feel/headless-ui",
        section: "Custom Look and Feel",
        hasDemo: true,
        agentId: "sample_agent",
        title: "Headless UI",
        docPath: "/deepagents/custom-look-and-feel/headless-ui",
        summary:
          "A chat with no CopilotKit UI at all — useAgent, useCopilotKit and useRenderToolCall under hand-built bubbles.",
        status: "working",
        statusNote:
          "Both examples run; the snippets lean on undefined UI-kit imports and a 'visible' variable the page never defines.",
      },
      {
        path: "/custom-look-and-feel/reasoning-messages",
        section: "Custom Look and Feel",
        hasDemo: true,
        agentId: "reasoning_agent",
        title: "Reasoning Messages",
        docPath: "/deepagents/custom-look-and-feel/reasoning-messages",
        summary:
          "The reasoning card's header, content and toggle sub-slots, and the render-prop layout.",
        status: "partial",
        statusNote:
          "Needs a hand-built Responses-API model the page never mentions. Reasoning cards duplicate and render below the reply; CustomHeader leaks elapsedSeconds to the DOM; the render-prop example fails TS2322.",
      },
      {
        path: "/multimodal-attachments",
        hasDemo: true,
        agentId: "sample_agent",
        title: "Multimodal Attachments",
        docPath: "/deepagents/multimodal-attachments",
        summary:
          "Letting users attach images and files to a message, and getting them to the model.",
        status: "partial",
        statusNote:
          "Images reach the Deep Agent and the model reads them. The page's base64 onUpload throws RangeError on a 600 KB file, and its onError example fails TS2339.",
      },
      {
        path: "/voice",
        hasDemo: true,
        agentId: "voice-demo",
        title: "Voice",
        docPath: "/deepagents/voice",
        summary:
          "A mic button in the composer, backed by a TranscriptionService on a dedicated runtime route.",
        status: "working",
        statusNote:
          "Mic, /info flag, 503 without a key and the sample flow all match. /transcribe returns { text }, not the { transcription } the page describes.",
      },
      {
        path: "/generative-ui/reasoning",
        hasDemo: true,
        agentId: "reasoning_agent",
        title: "Reasoning",
        docPath: "/deepagents/generative-ui/reasoning",
        summary:
          "Reasoning tokens shown in the chat — the default card, and a fully custom reasoningMessage component.",
        status: "partial",
        statusNote:
          "ReasoningBlock renders, but only with a model the page never says to configure, and the cards land below the reply with mismatched ids.",
      },
      {
        path: "/prebuilt-components/copilot-threads-drawer",
        section: "Threads",
        hasDemo: true,
        agentId: "sample_agent",
        title: "Threads Drawer",
        docPath: "/deepagents/prebuilt-components/copilot-threads-drawer",
        summary:
          "The drop-in conversation sidebar, plus the page's own 'New conversation' button.",
        status: "working",
        statusNote:
          "Both new-conversation variants work. Without identifyUser the 1.83 runtime 403s the thread list and the drawer spins forever; this harness passes it to the SSE runtime.",
      },
      {
        path: "/headless-threads",
        section: "Threads",
        hasDemo: true,
        agentId: "sample_agent",
        title: "Headless Threads",
        docPath: "/deepagents/headless-threads",
        summary:
          "The same thread data through useThreads, with a hand-built list — including rename, which the drawer omits.",
        status: "working",
        statusNote:
          "Lists threads in SSE mode once identifyUser is set on the runtime.",
      },
      {
        path: "/frontend-tools",
        hasDemo: true,
        agentId: "frontend_tools_agent",
        title: "Frontend Tools",
        docPath: "/deepagents/frontend-tools",
        summary:
          "A tool registered with useFrontendTool that executes in the browser when the agent calls it.",
        status: "working",
        statusNote:
          "Re-verified on 1.83.",
      },
    ],
  },
  {
    title: "Generative UI",
    routes: [
      {
        path: "/generative-ui/tool-based",
        section: "Controlled",
        hasDemo: true,
        agentId: "tool_based_agent",
        noTsBackend: true,
        title: "Components as Tools",
        docPath: "/deepagents/generative-ui/tool-based",
        summary:
          "A React component registered with useComponent and exposed to the agent as a tool.",
        status: "working",
        statusNote:
          "The chart renders in CopilotChat and through CopilotChatToolCallsView. The backend steps exist only in Python.",
      },
      {
        path: "/generative-ui/tool-rendering",
        section: "Controlled",
        hasDemo: true,
        agentId: "tool_rendering_agent",
        title: "Tool Call Rendering",
        docPath: "/deepagents/generative-ui/tool-rendering",
        summary:
          "A backend tool call rendered as a custom component with useRenderTool, plus useDefaultRenderTool as the catch-all.",
        status: "working",
        statusNote:
          "Re-verified on 1.83.",
      },
      {
        path: "/generative-ui/state-rendering",
        section: "Controlled",
        hasDemo: true,
        agentId: "state_rendering_agent",
        title: "State Rendering",
        docPath: "/deepagents/generative-ui/state-rendering",
        summary:
          "A searches list pushed with copilotkitEmitState and read live in the app through useAgent.",
        status: "partial",
        statusNote:
          "Regression on 1.83: rows stay ⏳ in the browser although the stream and server state reach done: true.",
      },
      {
        path: "/generative-ui/components",
        section: "Declarative · Components and surfaces",
        hasDemo: true,
        agentId: "sample_agent",
        title: "Components and surfaces",
        docPath: "/deepagents/generative-ui/components",
        summary:
          "The page's own setup (a BuiltInAgent on TanStack AI) beside the Quickstart's Deep Agent with step 3 only — the standard catalog on the provider.",
        status: "broken",
        statusNote:
          "The page's Try it (a BuiltInAgent on TanStack AI) fails every run: chat() needs a threadId (TS2345 at compile time too). The generative-ui import also 500s the whole Next app without maplibre-gl, which the page never installs. The Deep Agent with step 3 only is offered render_ui.",
      },
      {
        path: "/generative-ui/components/surfaces",
        section: "Declarative · Components and surfaces",
        hasDemo: true,
        agentId: "sample_agent",
        title: "Surfaces",
        docPath: "/deepagents/generative-ui/components/surfaces",
        summary:
          "Page targets marked with GenerativeUISurface, which the chat can render into.",
        status: "broken",
        statusNote:
          "FeaturedProducts crashes as printed: ProductRow (and Product) are never defined. No page gives the agent product data to render.",
      },
      {
        path: "/generative-ui/components/catalogs",
        section: "Declarative · Components and surfaces",
        hasDemo: true,
        agentId: "sample_agent",
        title: "Catalogs",
        docPath: "/deepagents/generative-ui/components/catalogs",
        summary: "The page's shop catalog — ProductGrid and ProductCard — given to the provider.",
        status: "partial",
        statusNote:
          "The catalog compiles and mounts verbatim; the measured run returned an empty assistant turn. cartUI, Hero, Panel and fs are undefined in the other snippets.",
      },
      {
        path: "/generative-ui/components/standard-catalog",
        section: "Declarative · Components and surfaces",
        hasDemo: true,
        agentId: "sample_agent",
        title: "Standard catalog",
        docPath: "/deepagents/generative-ui/components/standard-catalog",
        summary: "standardUI as it is, with omit, and with an override of Card.",
        status: "working",
        statusNote:
          "standardUI drew a real table surface from the TS Deep Agent. omit and overrides compile as printed; the 'add your own' snippet uses undefined names.",
      },
      {
        path: "/generative-ui/components/state-and-actions",
        section: "Declarative · Components and surfaces",
        hasDemo: true,
        agentId: "sample_agent",
        title: "State and actions",
        docPath: "/deepagents/generative-ui/components/state-and-actions",
        summary: "A catalog function, a component event that calls it, and the page's other state snippets.",
        status: "partial",
        statusNote:
          "The functions catalog, its event and its error path work. shopUI is declared twice, Cart is never defined, so the click handler and live state cannot be mounted from the page.",
      },
      {
        path: "/generative-ui/components/theming",
        section: "Declarative · Components and surfaces",
        hasDemo: true,
        agentId: "sample_agent",
        title: "Theming",
        docPath: "/deepagents/generative-ui/components/theming",
        summary: "The theme option's CSS variables, dark mode, map styles and a stylesheet rule.",
        status: "partial",
        statusNote:
          "Theme configs compile; the theme was not seen to apply — the theme tab drew an almost empty surface and the dark tab rendered nothing.",
      },
      {
        path: "/generative-ui/components/transports",
        section: "Declarative · Components and surfaces",
        hasDemo: true,
        agentId: "sample_agent",
        title: "Transports",
        docPath: "/deepagents/generative-ui/components/transports",
        summary: "The tool transport, the markdown transport, and limiting UI to named agents.",
        status: "working",
        statusNote:
          "Markdown transport rendered a surface and agentIds kept UI away from other agents, as described. The runtime snippet's agent is undefined.",
      },
      {
        path: "/generative-ui/components/markdown-mode",
        section: "Declarative · Components and surfaces",
        hasDemo: true,
        agentId: "sample_agent",
        title: "Markdown mode",
        docPath: "/deepagents/generative-ui/components/markdown-mode",
        summary: "UI written inside the reply as a2ui code blocks, with and without context entries.",
        status: "partial",
        statusNote:
          "1 of 4 runs rendered a working slider and live total; the others failed with invalid props, a partial surface, or a silent drop of an unparseable block. sendContext: false has only a Python backend half.",
      },
      {
        path: "/generative-ui/components/from-a2ui",
        section: "Declarative · Components and surfaces",
        hasDemo: true,
        agentId: "sample_agent",
        title: "Adopt from A2UI",
        docPath: "/deepagents/generative-ui/components/from-a2ui",
        summary:
          "The v0.9 a2ui provider and catalog beside their A2UI 1.0 replacement, as the page converts them.",
        status: "broken",
        statusNote:
          "Neither the Before (v0.9) nor the After (1.0) catalog can load: both use z, Airport and Arrow, which the page never imports or defines. With the obvious zod import added (a marked deviation), both still fail: ReferenceError: Airport is not defined."
      },
      {
        path: "/generative-ui/a2ui",
        section: "Declarative · A2UI",
        title: "A2UI",
        docPath: "/deepagents/generative-ui/a2ui",
        noTsBackend: true,
        summary:
          "The A2UI overview: the runtime's a2ui option and the three operations every surface is built from.",
        status: "reference",
        statusNote:
          "Overview only; both approaches it links to are live. All agent code is Python, and sdk-js has no A2UI helpers.",
      },
      {
        path: "/generative-ui/a2ui/dynamic-schema",
        section: "Declarative · A2UI",
        hasDemo: true,
        agentId: "a2ui_dynamic_agent",
        noTsBackend: true,
        title: "Dynamic Schema A2UI",
        docPath: "/deepagents/generative-ui/a2ui/dynamic-schema",
        summary:
          "A secondary LLM writes both the A2UI schema and its data; injectA2UITool turns it on.",
        status: "working",
        statusNote:
          "The TS copilotkitMiddleware injects generate_a2ui and the surface streams in. Page's backend is Python; myCatalog undefined.",
      },
      {
        path: "/generative-ui/a2ui/fixed-schema",
        section: "Declarative · A2UI",
        hasDemo: true,
        agentId: "a2ui_fixed_agent",
        noTsBackend: true,
        title: "Fixed Schema A2UI",
        docPath: "/deepagents/generative-ui/a2ui/fixed-schema",
        summary:
          "A schema designed once in JSON; the agent's tool supplies only the data.",
        status: "broken",
        statusNote:
          "Broken as printed: the agent is Python-only and its copilotkit.a2ui helpers have no sdk-js export. Translated literally the run ends in RUN_ERROR; the literal import even stops the agent server from starting. flight_schema.json is never printed.",
      },
      {
        path: "/generative-ui/json-render",
        section: "Declarative",
        hasDemo: true,
        agentId: "json_render_agent",
        noTsBackend: true,
        title: "JSON Render",
        docPath: "/deepagents/generative-ui/json-render",
        summary:
          "The agent answers with a { root, elements } spec rendered through a @json-render/react registry.",
        status: "working",
        statusNote:
          "The page's four files run verbatim on its pinned 0.18.0; the agent and five imported files are not on the page.",
      },
      {
        path: "/generative-ui/hashbrown",
        section: "Declarative",
        hasDemo: true,
        agentId: "hashbrown_agent",
        noTsBackend: true,
        title: "Hashbrown",
        docPath: "/deepagents/generative-ui/hashbrown",
        summary:
          "The agent streams a { ui: [...] } envelope that Hashbrown's UI kit renders progressively.",
        status: "working",
        statusNote:
          "The page's files run verbatim on its pinned 0.5.0-beta.4; the agent is not on the page.",
      },
      {
        path: "/generative-ui/mcp-apps",
        section: "Open-ended",
        hasDemo: true,
        agentId: "mcp_apps_agent",
        title: "MCP Apps",
        docPath: "/deepagents/generative-ui/mcp-apps",
        summary:
          "MCPAppsMiddleware on the runtime's LangGraphAgent, rendering an MCP server's UI resources in the chat.",
        status: "broken",
        statusNote:
          "The page's server URL 308-redirects and the MCP client refuses it: no tools, no app, no browser error. Appending /mcp fixes it — the second tab.",
      },
      {
        path: "/generative-ui/open-generative-ui",
        section: "Open-ended",
        hasDemo: true,
        agentId: "open_gen_ui_agent",
        extraAgentIds: ["open_gen_ui_advanced_agent"],
        title: "Open Generative UI",
        docPath: "/deepagents/generative-ui/open-generative-ui",
        summary:
          "The agent writes sandboxed HTML/CSS/JS that streams into the chat, and can call host functions back.",
        status: "partial",
        statusNote:
          "Both cells render and the sandbox bridge fires, but the host function's description promises a number while it returns an object, so the generated UI shows [object Object].",
      },
    ],
  },
  {
    title: "Interactivity",
    routes: [
      {
        path: "/shared-state",
        section: "Shared state",
        hasDemo: true,
        agentId: "shared_state_overview_agent",
        title: "Shared State",
        docPath: "/deepagents/shared-state",
        summary: "Reading and writing the agent's language field with useAgent, exposed to the model via exposeState.",
        status: "partial",
        statusNote: "Added 2026-12-03; result from the CI recording run.",
      },
      {
        path: "/shared-state/streaming",
        section: "Shared state",
        hasDemo: true,
        agentId: "predictive_state_streaming_agent",
        title: "State Streaming",
        docPath: "/deepagents/shared-state/streaming",
        summary: "Streaming the report_research_progress searches argument into state while the model writes it.",
        status: "partial",
        statusNote: "Added 2026-12-03; result from the CI recording run.",
      },
      {
        path: "/shared-state/agent-readonly",
        section: "Shared state",
        hasDemo: true,
        agentId: "sample_agent",
        title: "Agent Read-Only Context",
        docPath: "/deepagents/shared-state/agent-readonly",
        summary: "Publishing a userName to the agent with useAgentContext (the page prints no code).",
        status: "partial",
        statusNote: "Added 2026-12-03; result from the CI recording run.",
      },
      {
        path: "/shared-state/in-app-agent-read",
        section: "Shared state",
        hasDemo: true,
        agentId: "shared_state_agent",
        title: "Reading agent state",
        docPath: "/deepagents/shared-state/in-app-agent-read",
        summary: "Reading the agent's language field in your own UI through useAgent.",
        status: "partial",
        statusNote:
          "Reproduced on 1.83: the agent answers in Spanish while the panel and agent.state stay on english.",
      },
      {
        path: "/shared-state/in-app-agent-write",
        section: "Shared state",
        hasDemo: true,
        agentId: "shared_state_agent",
        title: "Writing agent state",
        docPath: "/deepagents/shared-state/in-app-agent-write",
        summary:
          "Writing that same field back with agent.setState, then re-running with agent.runAgent.",
        status: "partial",
        statusNote:
          "The write round-trips; the model never sees it (exposeState cannot read another middleware's field).",
      },
      {
        path: "/shared-state/rendering-in-app",
        section: "Shared state",
        hasDemo: true,
        agentId: "rendering_in_app_agent",
        title: "Render agent state in your app",
        docPath: "/deepagents/shared-state/rendering-in-app",
        summary:
          "Reading agent.state with useAgent in a main-view canvas, seeding its initial values, and writing a toggle back with agent.setState. Taken from the Claude SDK (Python) doc page; the TypeScript agent here is this repo's own.",
        status: "partial",
        statusNote:
          "Implemented from the doc's pattern; the add-task and toggle flow has not been exercised in a browser yet.",
      },
      {
        path: "/shared-state/predictive-state-updates",
        section: "Shared state",
        hasDemo: true,
        agentId: "predictive_state_agent",
        extraAgentIds: ["predictive_manual_graph", "predictive_tool_graph"],
        title: "State streaming",
        docPath: "/deepagents/shared-state/predictive-state-updates?agent-type=prebuilt",
        summary:
          "All the page's variants side by side: Prebuilt agent, and the Custom Graph's Manually Predictive and Tool-based Predictive emission.",
        status: "partial",
        statusNote:
          "Reproduced on 1.83: Prebuilt agent's progress stays empty; both Custom Graph variants (Manually / Tool-based Predictive) fill.",
      },
      {
        path: "/shared-state/state-inputs-outputs",
        section: "Shared state",
        title: "Input/Output Schemas",
        docPath: "/deepagents/shared-state/state-inputs-outputs",
        summary:
          "Splitting agent state into what the frontend may send, what it gets back, and what stays internal.",
        status: "reference",
        statusNote:
          "Reference only. The JS dev server ignores the output schema, so there is nothing to demonstrate live.",
      },
      {
        path: "/shared-state/workflow-execution",
        section: "Shared state",
        title: "Workflow Execution",
        docPath: "/deepagents/shared-state/workflow-execution",
        summary:
          "Listed separately in the nav, but the page serves the Input/Output Schemas content.",
        status: "reference",
        statusNote:
          "Reference only — the page is an upstream duplicate of Input/Output Schemas.",
      },
      {
        path: "/human-in-the-loop",
        section: "Human-in-the-loop",
        hasDemo: true,
        agentId: "hitl_name_agent",
        title: "HITL Overview",
        docPath: "/deepagents/human-in-the-loop/index",
        summary:
          "interrupt() from a beforeModel middleware hook asks for a name; useInterrupt answers it.",
        status: "working",
        statusNote:
          "Synced to the 2026-12-02 page; not re-verified yet.",
      },
      {
        path: "/human-in-the-loop/useInterrupt",
        section: "Human-in-the-loop",
        hasDemo: true,
        agentId: "hitl_name_agent",
        title: "Pausing the Agent for Input",
        docPath: "/deepagents/human-in-the-loop/useInterrupt",
        summary:
          "interrupt() from a beforeModel middleware hook, answered in the chat by useInterrupt's render prop.",
        status: "working",
        statusNote:
          "Synced to the 2026-12-02 page (TypeScript backend now printed); not re-verified yet.",
      },
      {
        path: "/human-in-the-loop/headless",
        section: "Human-in-the-loop",
        hasDemo: true,
        agentId: "interrupt_agent",
        noTsBackend: true,
        title: "Headless Interrupts",
        docPath: "/deepagents/human-in-the-loop/headless",
        summary:
          "Resolving the same interrupt with no render slot — useInterrupt({ renderInChat: false }) and a hand-rolled subscription.",
        status: "working",
        statusNote:
          "Both shapes resolve and resume. The preferred renderInChat:false panel gets interrupt = null on LangGraph and cannot show the payload.",
      },
      {
        path: "/human-in-the-loop/governed-actions",
        section: "Human-in-the-loop",
        hasDemo: true,
        agentId: "sample_agent",
        title: "Governed Action Approval UI",
        docPath: "/deepagents/human-in-the-loop/governed-actions",
        summary:
          "Gating a side-effecting agent action behind an approval card, via useHumanInTheLoop.",
        status: "working",
        statusNote:
          "Re-verified on 1.83: the approval card stops the run. The useInterrupt variant still fails tsc (TS2322).",
      },
    ],
  },
  {
    title: "Agent capabilities",
    routes: [
      {
        path: "/multi-agent/subagents",
        hasDemo: true,
        agentId: "subagents_agent",
        noTsBackend: true,
        title: "Sub-agents",
        docPath: "/deepagents/multi-agent/subagents",
        summary:
          "A supervisor delegating to research, writing and critique sub-agents, with a live delegation log from shared state.",
        status: "partial",
        statusNote:
          "The live log works. The page's own reducer doubles entries on a continued thread (8 entries / 5 ids measured), and a zod-3 TS reducer is silently dropped.",
      },
    ],
  },
  {
    title: "Doc Sync",
    routes: [
      {
        path: "/doc-sync",
        title: "Doc drift",
        docPath: "/deepagents",
        summary:
          "Re-fetches the markdown behind every tracked doc page and diffs it against the stored snapshot, flagging changes inside code blocks.",
        status: "reference",
      },
    ],
  },
];

export const ALL_ROUTES: RouteMeta[] = NAV.flatMap((g) => g.routes);

export function findRoute(path: string): RouteMeta | undefined {
  return ALL_ROUTES.find((r) => r.path === path);
}

export function docUrl(route: RouteMeta): string {
  return `https://docs.copilotkit.ai${route.docPath}`;
}

export const STATUS_LABEL: Record<RouteStatus, string> = {
  working: "Working",
  partial: "Partial",
  reference: "Reference",
  broken: "Broken",
  "not-started": "Not started",
};
