/**
 * https://docs.copilotkit.ai/deepagents/human-in-the-loop/index
 * https://docs.copilotkit.ai/deepagents/human-in-the-loop/useInterrupt
 *
 * ADDED: "Call `interrupt` from a middleware hook", TypeScript tab, verbatim.
 * Both pages print the same `agent.ts`. Registered as `hitl_name_agent`.
 */

//#region agent-name-middleware
import {
  createCopilotkitMiddleware,
  zodState,
} from "@copilotkit/sdk-js/langgraph";
import { createMiddleware } from "langchain";
import { createDeepAgent } from "deepagents";
import { interrupt } from "@langchain/langgraph";
import { z } from "zod";

const agentNameMiddleware = createMiddleware({
  name: "AgentState",
  stateSchema: z.object({
    // zodState keeps this custom field in AG-UI state snapshots.
    agentName: zodState(z.string().optional()),
  }),
  beforeModel: (state) => {
    if (!state.agentName) {
      // Interrupt and wait for the user to respond with a name
      const name: string = interrupt("Before we start, what would you like to call me?");
      return { agentName: name };
    }
  },
});

const stateAwareCopilotKitMiddleware = createCopilotkitMiddleware({
  exposeState: ["agentName"],
});

export const agent = createDeepAgent({
  model: "openai:gpt-6-luna",
  middleware: [
    agentNameMiddleware,
    stateAwareCopilotKitMiddleware,
  ],
  systemPrompt:
    "You are a helpful assistant. After the user chooses a name, " +
    "Current agent state contains agentName. Use that value as your own name.",
});
//#endregion
