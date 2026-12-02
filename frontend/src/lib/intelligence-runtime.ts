import "server-only";

import {
  CopilotKitIntelligence,
  CopilotRuntime,
  InMemoryAgentRunner,
} from "@copilotkit/runtime/v2";
import { LangGraphAgent } from "@copilotkit/runtime/langgraph";
import { A2UIMiddleware } from "@ag-ui/a2ui-middleware";

import {
  AGENT_ALIASES,
  type AgentKey,
  GRAPH_IDS,
  type GraphId,
  LANGGRAPH_DEPLOYMENT_URL,
  LANGSMITH_API_KEY,
} from "@/lib/agents";

/**
 * The runtime behind `/api/copilotkit`, as a factory.
 *
 * The Quickstart registers one `LangGraphAgent`; this harness registers one per
 * graph in `backend/langgraph.json` with the same constructor arguments, plus
 * the aliases in `AGENT_ALIASES`.
 *
 * Three doc pages add runtime-level features, each scoped to the agents of its
 * own route so no other route changes behaviour:
 *
 *   MCP Apps            `mcpApps: { servers: [...] }` on the runtime — the
 *                       page's snippet (2026-12-02), verbatim, plus an
 *                       `agentId` so only `mcp_apps_agent` gets it.
 *   Open Generative UI  `openGenerativeUI: { agents: [...] }`, the page's
 *                       own scoping, listing this repo's two keys.
 *   Dynamic Schema A2UI `a2ui: { injectA2UITool: true }`, scoped with the
 *                       same `agents` field. Fixed Schema needs
 *                       `injectA2UITool: false`, and `a2ui` is one object per
 *                       runtime, so that page runs on its own mount —
 *                       `/api/copilotkit-a2ui-fixed`.
 */
function buildAgents(): Record<AgentKey, LangGraphAgent> {
  const make = (graphId: GraphId) =>
    new LangGraphAgent({
      deploymentUrl: LANGGRAPH_DEPLOYMENT_URL,
      graphId,
      langsmithApiKey: LANGSMITH_API_KEY,
    });

  const agents = Object.fromEntries(
    GRAPH_IDS.map((graphId) => [graphId, make(graphId)]),
  ) as Record<GraphId, LangGraphAgent>;

  const aliases = Object.fromEntries(
    Object.entries(AGENT_ALIASES).map(([key, graphId]) => [key, make(graphId)]),
  ) as Record<keyof typeof AGENT_ALIASES, LangGraphAgent>;

  // ADDED: Dynamic Schema A2UI's "typescript" block (2026-12-02), verbatim
  // below; the page's `agent` is never defined, so it is the dynamic-schema graph.
  const agent = agents.a2ui_dynamic_agent; // CHANGED: the page's undefined `agent`
  //#region a2ui-dynamic-middleware
  agent.use(new A2UIMiddleware({ injectA2UITool: false }));
  //#endregion

  return { ...agents, ...aliases };
}

/**
 * Server-side only, and deliberately not `NEXT_PUBLIC_`. A project key prefixed
 * for the browser would ship in the bundle. The old name is still read as a
 * fallback so an existing `.env.local` keeps working.
 */
const INTELLIGENCE_API_KEY =
  process.env.CPK_INTELLIGENCE_API_KEY ?? process.env.INTELLIGENCE_API_KEY;

/**
 * A SECOND, SEPARATE credential — and the one that unlocks the Threads Drawer.
 * `/info` reports `licenseStatus` off this token, and `<CopilotThreadsDrawer>`
 * renders its locked view unless that status is `valid` or `expiring`,
 * regardless of whether threads actually work.
 */
const LICENSE_TOKEN = process.env.COPILOTKIT_LICENSE_TOKEN;

/** True when the project key is present, so Intelligence is actually wired. */
export const INTELLIGENCE_CONFIGURED = Boolean(INTELLIGENCE_API_KEY);

//#region runtime-features
const FEATURES = {
  // CHANGED: the Dynamic Schema page no longer shows a runtime `a2ui` block
  // (it says a provider catalog auto-enables A2UI, but prints no catalog code
  // for Deep Agents). Kept so the page still has A2UI on.
  a2ui: {
    agents: ["a2ui_dynamic_agent"],
    injectA2UITool: true,
  },
  //#region mcp-apps-runtime
  mcpApps: {
    servers: [
      {
        type: "http" as const, // CHANGED: `as const` so the literal survives the FEATURES object
        url: "https://mcp.excalidraw.com/mcp",
        serverId: "excalidraw",
        agentId: "mcp_apps_agent", // ADDED: scope to this page's agent only
      },
    ],
  },
  //#endregion
  openGenerativeUI: {
    agents: ["open_gen_ui_agent", "open_gen_ui_advanced_agent"],
  },
};
//#endregion

/**
 * `CopilotRuntimeOptions` is a union: Intelligence mode requires both
 * `intelligence` and `identifyUser`, and SSE mode permits neither. So the two
 * shapes are built separately rather than spread conditionally into one
 * literal. Without a key the runtime falls back to SSE with an in-memory
 * runner; chat works everywhere, threads stay local.
 */
export function buildRuntime(): CopilotRuntime {
  const agents = buildAgents();

  if (!INTELLIGENCE_API_KEY) {
    return new CopilotRuntime({
      agents,
      ...FEATURES,
      runner: new InMemoryAgentRunner(),
      // Not on any page. From 1.83 an SSE runtime refuses GET /threads with
      // 403 unless callers are identified (or `threads.access: "open"`), and
      // the drawer then sits on "Loading threads…" forever with no error.
      // The Threads pages only ever configure identity alongside
      // Intelligence. Identifying the demo user here lets the in-memory runner
      // list threads, so the drawer and useThreads can be driven without a
      // hosted project.
      identifyUser,
      ...(LICENSE_TOKEN ? { licenseToken: LICENSE_TOKEN } : {}),
    });
  }

  return new CopilotRuntime({
    agents,
    ...FEATURES,
    ...(LICENSE_TOKEN ? { licenseToken: LICENSE_TOKEN } : {}),
    intelligence: new CopilotKitIntelligence({ apiKey: INTELLIGENCE_API_KEY }),
    identifyUser,
  });
}

// Threads are per-user. `Providers` sends these headers so the harness has a
// stable identity to key threads on; a real app reads a verified session.
function identifyUser(request: Request) {
  return {
    id: request.headers.get("x-user-id") ?? "anonymous",
    name: request.headers.get("x-user-name") ?? "Anonymous",
  };
}
