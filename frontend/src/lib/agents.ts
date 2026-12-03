/**
 * The agent keys this app can address.
 *
 * `GRAPH_IDS` mirrors the `graphs` object in `backend/langgraph.json` — each is
 * the key the LangGraph dev server publishes a graph under, and the same string
 * a route passes as `agentId`. Keeping the list here rather than fetching it
 * lets the runtime build its agent map synchronously at module load.
 *
 * If you add a graph to `langgraph.json`, add its id here too.
 */

export const GRAPH_IDS = [
  "sample_agent",
  "reasoning_agent",
  "frontend_tools_agent",
  "tool_based_agent",
  "tool_rendering_agent",
  "state_rendering_agent",
  "a2ui_dynamic_agent",
  "a2ui_fixed_agent",
  "json_render_agent",
  "hashbrown_agent",
  "open_gen_ui_agent",
  "shared_state_agent",
  // ADDED: Shared State overview page (docs: shared-state).
  "shared_state_overview_agent",
  "predictive_state_agent",
  // The two custom-graph variants of State streaming. They exist because the
  // page's TypeScript tab prints them in full, graph wiring included.
  "predictive_manual_graph",
  "predictive_tool_graph",
  // State streaming on a Deep Agent: the doc's searches example, as a fourth
  // tab on the Predictive State Updates route.
  "predictive_state_streaming_agent",
  // Rendering agent state in the app: the doc's canvas, driven by an add_task tool.
  "rendering_in_app_agent",
  "state_io_graph",
  "interrupt_agent",
  // ADDED: HITL Overview / useInterrupt agent-name middleware sample.
  "hitl_name_agent",
  "subagents_agent",
] as const;

export type GraphId = (typeof GRAPH_IDS)[number];

/**
 * Agent keys that are not graphs of their own: a second runtime registration
 * of an existing graph, so a route can attach something to it — a middleware,
 * a runtime feature — without changing what every other route sees.
 */
export const AGENT_ALIASES = {
  // MCP Apps. The page's snippet registers `graphId: "sample_agent"` and
  // calls `agent.use(new MCPAppsMiddleware(...))` on it. Doing that on the
  // shared `sample_agent` would give every Basics route an Excalidraw tool,
  // so the same graph is registered a second time under its own key.
  mcp_apps_agent: "sample_agent",
  // The same, with the one-path correction to the page's server URL — so the
  // demo can show the page's config failing and the corrected one working.
  mcp_apps_fixed_agent: "sample_agent",
  // Open Generative UI's advanced cell. The page lists two agent names in
  // `openGenerativeUI.agents`; the difference between them is purely on the
  // frontend (`sandboxFunctions`), so both point at one graph.
  open_gen_ui_advanced_agent: "open_gen_ui_agent",
} as const satisfies Record<string, GraphId>;

export type AgentKey = GraphId | keyof typeof AGENT_ALIASES;

/**
 * Where the LangGraph dev server is listening.
 *
 * The Quickstart says 8123. This repo defaults to **8125** so it can run beside
 * the Python sibling (8123) and the previous TypeScript harness (8124) without
 * a port fight — all three publish overlapping graph ids, so whichever server
 * bound first would silently answer for the others. Override with
 * `LANGGRAPH_DEPLOYMENT_URL`.
 */
export const LANGGRAPH_DEPLOYMENT_URL =
  process.env.LANGGRAPH_DEPLOYMENT_URL ?? "http://localhost:8125";

/**
 * Sent as `langsmithApiKey`. A locally running dev server does not check it.
 */
export const LANGSMITH_API_KEY = process.env.LANGSMITH_API_KEY ?? "";
