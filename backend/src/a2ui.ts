/**
 * Agent backing the Dynamic Schema A2UI route.
 *
 * https://docs.copilotkit.ai/deepagents/generative-ui/a2ui/dynamic-schema
 *
 * The page's backend is Python only: `create_deep_agent` with
 * `CopilotKitMiddleware()` and a system prompt. This is its line-for-line
 * TypeScript translation — `copilotkitMiddleware` from
 * `@copilotkit/sdk-js/langgraph` in place of `CopilotKitMiddleware()`. The TS
 * middleware does auto-inject and execute `generate_a2ui` when the runtime
 * forwards `injectA2UITool`, so nothing beyond the translation was needed.
 *
 * The Fixed Schema agent is in `a2uiFixed.ts`, translated the same way — and,
 * unlike this one, it cannot work in TypeScript.
 */

//#region dynamic-agent
import { createDeepAgent } from "deepagents";
import { copilotkitMiddleware } from "@copilotkit/sdk-js/langgraph";

import { MODEL } from "./shared.js";

export const dynamicAgent = createDeepAgent({
  model: MODEL,
  tools: [],
  middleware: [copilotkitMiddleware],
  systemPrompt:
    "Whenever a response would benefit from a rich visual — a dashboard, " +
    "KPI summary, card layout, or chart — call `generate_a2ui` to draw it. " +
    "Keep chat replies to one short sentence and let the UI do the talking.",
});
//#endregion
