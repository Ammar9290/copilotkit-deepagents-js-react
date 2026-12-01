/**
 * Fixed Schema A2UI runtime mount.
 *
 * https://docs.copilotkit.ai/deepagents/generative-ui/a2ui/fixed-schema
 * — "Configure the runtime (TypeScript)"
 *
 * Its own mount because the page needs `a2ui: { injectA2UITool: false }` while
 * Dynamic Schema needs `true`, and `a2ui` is a single object per runtime. The
 * page's snippet registers `agents: { default: myAgent }` with `myAgent` never
 * defined; here it is the fixed-schema graph, under its own key and `default`.
 */

import {
  CopilotRuntime,
  createCopilotRuntimeHandler,
  InMemoryAgentRunner,
} from "@copilotkit/runtime/v2";
import { LangGraphAgent } from "@copilotkit/runtime/langgraph";

import { LANGGRAPH_DEPLOYMENT_URL, LANGSMITH_API_KEY } from "@/lib/agents";

const myAgent = new LangGraphAgent({
  deploymentUrl: LANGGRAPH_DEPLOYMENT_URL,
  graphId: "a2ui_fixed_agent",
  langsmithApiKey: LANGSMITH_API_KEY,
});

//#region fixed-schema-runtime
const runtime = new CopilotRuntime({
  agents: { default: myAgent, a2ui_fixed_agent: myAgent },
  a2ui: {
    injectA2UITool: false,
  },
  runner: new InMemoryAgentRunner(),
});
//#endregion

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit-a2ui-fixed",
});

export { handler as GET, handler as POST };
