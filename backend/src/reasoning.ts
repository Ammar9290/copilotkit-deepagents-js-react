/**
 * Agent backing the Reasoning and Reasoning Messages routes.
 *
 * https://docs.copilotkit.ai/deepagents/generative-ui/reasoning
 * https://docs.copilotkit.ai/deepagents/custom-look-and-feel/reasoning-messages
 *
 * Both pages are frontend-only. They say the reasoning card "appears
 * automatically" when "your model emits reasoning tokens", name OpenAI's o1,
 * o3 and o4-mini, and stop there — neither says what a Deep Agent has to do for
 * those tokens to reach CopilotKit.
 *
 * What it takes, found by running it: a reasoning model alone is not enough.
 * OpenAI only returns a reasoning *summary* when asked for one, and only on the
 * Responses API, so the model is built explicitly with
 * `reasoning: { effort, summary: "auto" }` rather than passed to
 * `createDeepAgent` as an `"openai:o4-mini"` string.
 *
 * Model id comes from `REASONING_MODEL`. The pages name `o4-mini`; the key this
 * harness was verified with lists it in /v1/models and still answers every
 * call "does not exist or you do not have access", as it does for `o3-mini`.
 * `gpt-5-mini` returns summaries, so it is the default. Effort is `medium`:
 * at `low` on a short prompt, gpt-5-mini routinely returns a reasoning item
 * with zero summary parts, which renders as no card at all.
 */

//#region reasoning-agent
import { createDeepAgent } from "deepagents";
import { copilotkitMiddleware } from "@copilotkit/sdk-js/langgraph";
import { ChatOpenAI } from "@langchain/openai";

const reasoningModel = new ChatOpenAI({
  // CHANGED: model gpt-6-luna (user's instruction; doc: o4-mini, source default gpt-5-mini)
  model: process.env.REASONING_MODEL ?? "gpt-6-luna",
  useResponsesApi: true,
  reasoning: { effort: "medium", summary: "auto" },
});

export const agent = createDeepAgent({
  model: reasoningModel,
  tools: [],
  middleware: [copilotkitMiddleware],
  systemPrompt:
    "You are a careful problem solver. Think the problem through, then give " +
    "a short final answer.",
});
//#endregion
