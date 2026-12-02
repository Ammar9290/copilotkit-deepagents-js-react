/**
 * Agent backing the Components as Tools route.
 *
 * https://docs.copilotkit.ai/deepagents/generative-ui/tool-based
 *
 * The page now has a TypeScript tab: a `yourStateMiddleware` passed with
 * `copilotkitMiddleware` to `createDeepAgent`. The system prompt is still
 * printed in Python only; it is used here verbatim.
 *
 * No tool is defined here. `render_bar_chart` is registered in the browser by
 * `useComponent`; the middleware is what forwards it to the model.
 */

//#region tool-based-agent
import { createDeepAgent } from "deepagents";
import { createMiddleware } from "langchain";
import { copilotkitMiddleware } from "@copilotkit/sdk-js/langgraph";
import { z } from "zod";

import { MODEL } from "./shared.js";

const SYSTEM_PROMPT = `
You are a data visualization assistant.

When the user asks for a chart, call \`render_bar_chart\` with a concise
title and a \`data\` array of \`{label, value}\` items.

Keep chat responses brief and let the chart do the talking.
`;

// The page's TypeScript tab `agent.ts` (2026-12-02), verbatim.
export const yourStateMiddleware = createMiddleware({
  name: "YourAgentState",
  stateSchema: z.object({
    yourAdditionalProperty: z.string().optional(),
  }),
});

// Pass both middlewares when constructing the agent:
// createDeepAgent({ middleware: [yourStateMiddleware, copilotkitMiddleware], ... })

export const agent = createDeepAgent({
  model: MODEL,
  tools: [], // Backend tools go here
  middleware: [yourStateMiddleware, copilotkitMiddleware],
  systemPrompt: SYSTEM_PROMPT,
});
//#endregion
