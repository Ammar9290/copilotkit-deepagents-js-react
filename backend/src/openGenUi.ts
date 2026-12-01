/**
 * Agent backing the Open Generative UI route.
 *
 * https://docs.copilotkit.ai/deepagents/generative-ui/open-generative-ui
 *
 * The page's whole backend contract is one warning: `generateSandboxedUi`
 * reaches the agent as a *frontend* tool, so the agent must hand the run's
 * frontend tools to its model. For a TypeScript `createAgent` that means adding
 * `copilotkitMiddleware` from `@copilotkit/sdk-js/langgraph`. The page never
 * names `createDeepAgent` in that list; it takes the same `middleware` array,
 * so the same remedy is applied here.
 *
 * No tool is defined. The runtime's `openGenerativeUI` option injects
 * `generateSandboxedUi` into the run for the agents it lists, and
 * `OpenGenerativeUIMiddleware` turns the streamed call into activity events.
 */

//#region open-gen-ui-agent
import { createDeepAgent } from "deepagents";
import { copilotkitMiddleware } from "@copilotkit/sdk-js/langgraph";

import { MODEL } from "./shared.js";

export const agent = createDeepAgent({
  model: MODEL,
  tools: [],
  middleware: [copilotkitMiddleware],
  systemPrompt:
    "You build small interactive UIs. When the user asks for something " +
    "visual or interactive, call `generateSandboxedUi` to draw it. Keep " +
    "your chat reply to one short sentence.",
});
//#endregion
