// https://docs.copilotkit.ai/deepagents/generative-ui/state-rendering
// — "How it works in code", TypeScript tab `agent.ts`, verbatim (2026-12-02).
// The page replaced the old searches / report_research_progress agent with
// this language-state agent.

//#region agent-state
import { createMiddleware } from "langchain";
import {
  createCopilotkitMiddleware,
  zodState,
} from "@copilotkit/sdk-js/langgraph";
import { createDeepAgent } from "deepagents";
import { z } from "zod";

// Define the state as a middleware. The default flows through automatically.
export const languageStateMiddleware = createMiddleware({
  name: "AgentState",
  stateSchema: z.object({
    language: zodState(z.enum(["english", "spanish"]).default("english")),
  }),
});
//#endregion

//#region glue
export const agent = createDeepAgent({
  model: "openai:gpt-6-luna",
  middleware: [
    languageStateMiddleware,
    createCopilotkitMiddleware({ exposeState: ["language"] }),
  ],
  systemPrompt:
    "You are a helpful assistant. Current agent state contains " +
    "language. Always answer in that language.",
});
//#endregion
