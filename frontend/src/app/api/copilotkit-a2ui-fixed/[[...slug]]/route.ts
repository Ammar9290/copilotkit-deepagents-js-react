/**
 * Fixed Schema A2UI runtime mount.
 *
 * https://docs.copilotkit.ai/deepagents/generative-ui/a2ui/fixed-schema
 * — "Turn off tool injection on the runtime" (verbatim as of 2026-12-02)
 *
 * Its own mount because the page needs `a2ui: { injectA2UITool: false }` while
 * Dynamic Schema needs `true`, and `a2ui` is a single object per runtime. The
 * page's snippet registers `agents: { "a2ui-fixed-schema": agent }` with
 * `agent` never defined; here it is the fixed-schema graph (`a2ui_fixed_agent`).
 */

import {
  CopilotRuntime,
  createCopilotRuntimeHandler,
  InMemoryAgentRunner,
} from "@copilotkit/runtime/v2";
import { LangGraphAgent } from "@copilotkit/runtime/langgraph";

import { LANGGRAPH_DEPLOYMENT_URL, LANGSMITH_API_KEY } from "@/lib/agents";

// CHANGED: renamed myAgent -> agent to match the page's runtime snippet.
const agent = new LangGraphAgent({
  deploymentUrl: LANGGRAPH_DEPLOYMENT_URL,
  graphId: "a2ui_fixed_agent",
  langsmithApiKey: LANGSMITH_API_KEY,
});

//#region fixed-schema-runtime
const runtime = new CopilotRuntime({
  agents: { "a2ui-fixed-schema": agent },
  a2ui: { injectA2UITool: false, agents: ["a2ui-fixed-schema"] },
  runner: new InMemoryAgentRunner(), // ADDED: runner for the SSE mount
});
//#endregion

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit-a2ui-fixed",
});

export { handler as GET, handler as POST };
