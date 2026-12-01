/**
 * Agent backing the Components as Tools route.
 *
 * https://docs.copilotkit.ai/deepagents/generative-ui/tool-based
 *
 * The page prints its backend in **Python only** — `create_deep_agent` with
 * `CopilotKitMiddleware()` and a system prompt naming `render_bar_chart`. There
 * is no TypeScript tab. This file is the TypeScript reading of those two steps:
 * `copilotkitMiddleware` from `@copilotkit/sdk-js/langgraph` in place of
 * `CopilotKitMiddleware()`, and the page's `SYSTEM_PROMPT` verbatim.
 *
 * No tool is defined here. `render_bar_chart` is registered in the browser by
 * `useComponent`; the middleware is what forwards it to the model.
 */

//#region tool-based-agent
import { createDeepAgent } from "deepagents";
import { copilotkitMiddleware } from "@copilotkit/sdk-js/langgraph";

import { MODEL } from "./shared.js";

const SYSTEM_PROMPT = `
You are a data visualization assistant.

When the user asks for a chart, call \`render_bar_chart\` with a concise
title and a \`data\` array of \`{label, value}\` items.

Keep chat responses brief and let the chart do the talking.
`;

export const agent = createDeepAgent({
  model: MODEL,
  tools: [], // Backend tools go here
  middleware: [copilotkitMiddleware],
  systemPrompt: SYSTEM_PROMPT,
});
//#endregion
