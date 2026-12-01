// https://docs.copilotkit.ai/deepagents/generative-ui/components — step 2,
// "Add the runtime and an agent", verbatim.
//
// One change: the page puts this file at `app/api/copilotkit/[[...slug]]` with
// `basePath: "/api/copilotkit"`. That path is this harness's main runtime, so
// the page's runtime is mounted beside it at `/api/copilotkit-genui`.
//
// Note what this is: a `BuiltInAgent` calling OpenAI through TanStack AI. It is
// not a Deep Agent. This is the only setup the Deep Agents page prints.

//#region genui-runtime
import { chat } from "@tanstack/ai";
import { openaiText } from "@tanstack/ai-openai";
import {
  BuiltInAgent,
  convertInputToTanStackAI,
  CopilotRuntime,
  createCopilotRuntimeHandler,
  InMemoryAgentRunner,
} from "@copilotkit/runtime/v2";

const agent = new BuiltInAgent({
  type: "tanstack",
  factory: ({ input, abortController }) => {
    const { messages, systemPrompts, tools } = convertInputToTanStackAI(input);
    // @ts-expect-error -- TS2345, the page's call as printed: @tanstack/ai
    // 1.0.1 (what its unpinned `npm install` resolves) requires `threadId`.
    return chat({
      // CHANGED: model gpt-6-luna (user's instruction; doc: gpt-5.5)
      adapter: openaiText("gpt-6-luna"),
      messages,
      systemPrompts: [
        "You are a helpful assistant. When a visual answer helps, render it with generative UI.",
        ...systemPrompts,
      ],
      tools,
      abortController,
    });
  },
});

const runtime = new CopilotRuntime({
  agents: { default: agent },
  runner: new InMemoryAgentRunner(),
});

const handler = createCopilotRuntimeHandler({ runtime, basePath: "/api/copilotkit-genui" });

export const GET = handler;
export const POST = handler;
//#endregion
