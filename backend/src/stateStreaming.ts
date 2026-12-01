/**
 * Agent backing the Predictive State Updates route — state-streaming variant.
 *
 * https://docs.copilotkit.ai/deepagents/shared-state/streaming
 *
 * A Deep Agent whose `report_research_progress` tool argument (`searches`) is
 * streamed into the `searches` state key while the model is still writing it.
 * The tool's `Command` saves the completed list, so the streamed preview is not
 * overwritten when the step ends.
 *
 * The doc page itself notes that State Streaming is not yet available for
 * LangChain Deep Agents; this route is a local implementation of its pattern.
 */

//#region agent-state
import { ToolMessage } from "@langchain/core/messages";
import { tool, type ToolRuntime } from "@langchain/core/tools";
import { Command } from "@langchain/langgraph";
import { copilotkitMiddleware, zodState } from "@copilotkit/sdk-js/langgraph";
import {
  stateItem,
  stateStreamingMiddleware,
} from "@copilotkit/sdk-js/langgraph-middlewares";
import { createDeepAgent } from "deepagents";
import { createMiddleware } from "langchain";
import { z } from "zod";

import { MODEL } from "./shared.js";

const SearchSchema = z.object({
  query: z.string(),
  done: z.boolean(),
});
type Search = z.infer<typeof SearchSchema>;

const SearchesStateSchema = z.object({
  searches: z.array(SearchSchema),
});

const searchesStateMiddleware = createMiddleware({
  name: "SearchesState",
  stateSchema: z.object({
    searches: zodState(z.array(SearchSchema).default(() => [])),
  }),
});
//#endregion

//#region report-tool
const reportResearchProgress = tool(
  (
    input: { searches: Search[] },
    runtime: ToolRuntime<typeof SearchesStateSchema>,
  ) =>
    new Command({
      update: {
        searches: input.searches,
        messages: [
          new ToolMessage({
            content: "Research progress saved.",
            tool_call_id: runtime.toolCallId,
          }),
        ],
      },
    }),
  {
    name: "report_research_progress",
    description: "Report the current research tasks and completion status.",
    schema: z.object({ searches: z.array(SearchSchema) }),
  },
);
//#endregion

//#region agent
export const agent = createDeepAgent({
  model: MODEL,
  tools: [reportResearchProgress],
  middleware: [
    searchesStateMiddleware,
    copilotkitMiddleware,
    stateStreamingMiddleware(
      stateItem({
        stateKey: "searches",
        tool: "report_research_progress",
        toolArgument: "searches",
      }),
    ),
  ],
  systemPrompt:
    "You are a research assistant. Use report_research_progress " +
    "to show each task and mark it done when complete.",
});
//#endregion
