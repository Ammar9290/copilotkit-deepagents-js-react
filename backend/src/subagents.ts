/**
 * Agent backing the Sub-agents route.
 *
 * https://docs.copilotkit.ai/deepagents/multi-agent/subagents
 *
 * The page's backend is **Python only**, and — like useInterrupt — it is not a
 * Deep Agent: it is a `create_agent` supervisor with three `create_agent`
 * sub-agents wrapped as `@tool`s, each returning a `Command` that appends to a
 * `delegations` list in shared state. This file is that design translated to
 * TypeScript, with the supervisor built by `createDeepAgent`.
 *
 * Two deliberate departures, both forced by the page itself:
 *
 * 1. `HeaderForwardingMiddleware` is imported from
 *    `src.agents._header_forwarding_middleware`, a module the page never
 *    shows. Its own comment says it only exists to forward test-mock headers
 *    (`x-aimock-context`), so the sub-agents here get no middleware.
 *
 * 2. The page's state uses `Annotated[list, operator.add]`, and a callout
 *    further down the same page warns that exactly that reducer doubles the
 *    log when a thread continues, because the client echoes state back as run
 *    input. Followed here as printed — `ReducedValue` concatenating — so the
 *    route can show whether the warning bites. The callout's remedy (merge by
 *    `id`) is not applied.
 *
 * Deep Agents also ship their own sub-agent mechanism — `createDeepAgent({
 * subagents: [...] })`, reached through the built-in `task` tool. The page
 * never mentions it, despite being in the Deep Agents docs.
 */

//#region subagents-state
import { createDeepAgent } from "deepagents";
import { createAgent, createMiddleware, tool, ToolMessage } from "langchain";
import { Command, ReducedValue, StateSchema } from "@langchain/langgraph";
import { copilotkitMiddleware } from "@copilotkit/sdk-js/langgraph";
import { AIMessage, HumanMessage } from "@langchain/core/messages";
import { z } from "zod";
import { z as z4 } from "zod4";
import { randomUUID } from "node:crypto";

import { MODEL } from "./shared.js";

type SubAgentName = "research_agent" | "writing_agent" | "critique_agent";

interface Delegation {
  id: string;
  sub_agent: SubAgentName;
  task: string;
  status: "completed";
  result: string;
}

// The page's `Annotated[list[Delegation], operator.add]`.
//
// This cannot be written in the zod 3 the rest of this backend uses. langchain
// 1.6's `createAgentState` honours a middleware field's reducer only when the
// field is zod 4 or a `ReducedValue` in a `StateSchema` (see
// `langchain/dist/agents/annotation.js`). A zod-3 `withLangGraph(...)` reducer
// — the documented zod-3 way to attach one — is dropped without a warning and
// the channel becomes last-write-wins: measured, only the final delegation
// survives a three-sub-agent run. sdk-js pins zod 3, so the one field that
// needs a reducer is declared with zod 4 through the `zod4` alias.
const delegationsStateMiddleware = createMiddleware({
  name: "DelegationsState",
  stateSchema: new StateSchema({
    delegations: new ReducedValue(
      z4
        .array(
          z4.object({
            id: z4.string(),
            sub_agent: z4.enum(["research_agent", "writing_agent", "critique_agent"]),
            task: z4.string(),
            status: z4.literal("completed"),
            result: z4.string(),
          }),
        )
        .default(() => []),
      {
        reducer: (a: Delegation[], b: Delegation[]) => [...(a ?? []), ...(b ?? [])],
      },
    ),
  }),
});

const MAX_CRITIQUE_ITERATIONS = 1;
//#endregion

//#region subagents-definitions
const researchAgent = createAgent({
  model: MODEL,
  tools: [],
  systemPrompt:
    "You are a research sub-agent. Given a topic, produce a concise " +
    "bulleted list of 3-5 key facts. No preamble, no closing.",
});

const writingAgent = createAgent({
  model: MODEL,
  tools: [],
  systemPrompt:
    "You are a writing sub-agent. Given a brief and optional source " +
    "facts, produce a polished 1-paragraph draft. Be clear and " +
    "concrete. No preamble.",
});

const critiqueAgent = createAgent({
  model: MODEL,
  tools: [],
  systemPrompt:
    "You are an editorial critique sub-agent. Given a draft, give " +
    "2-3 crisp, actionable critiques. No preamble.",
});
//#endregion

//#region subagents-tools
const SUB_AGENT_EMPTY_SENTINEL = "<sub-agent produced no output>";

async function invokeSubAgent(
  agent: { invoke: (input: { messages: HumanMessage[] }) => Promise<{ messages: unknown[] }> },
  task: string,
): Promise<string> {
  const result = await agent.invoke({ messages: [new HumanMessage(task)] });
  for (const msg of [...(result.messages ?? [])].reverse()) {
    if (AIMessage.isInstance(msg)) {
      const text = typeof msg.content === "string" ? msg.content : msg.text;
      if (text?.trim()) return text;
    }
  }
  return SUB_AGENT_EMPTY_SENTINEL;
}

function delegationUpdate(
  subAgent: SubAgentName,
  task: string,
  result: string,
  toolCallId: string,
) {
  const entry: Delegation = {
    id: randomUUID(),
    sub_agent: subAgent,
    task,
    status: "completed",
    result,
  };
  return new Command({
    update: {
      delegations: [entry],
      messages: [
        new ToolMessage({ content: result, name: subAgent, tool_call_id: toolCallId }),
      ],
    },
  });
}

const taskSchema = z.object({ task: z.string() });

const researchTool = tool(
  async ({ task }, config) =>
    delegationUpdate("research_agent", task, await invokeSubAgent(researchAgent, task), config.toolCall!.id!),
  {
    name: "research_agent",
    description:
      "Delegate a research task to the research sub-agent. Use for: gathering " +
      "facts, background, definitions, statistics. Returns a bulleted list of key facts.",
    schema: taskSchema,
  },
);

const writingTool = tool(
  async ({ task }, config) =>
    delegationUpdate("writing_agent", task, await invokeSubAgent(writingAgent, task), config.toolCall!.id!),
  {
    name: "writing_agent",
    description:
      "Delegate a drafting task to the writing sub-agent. Use for: producing a " +
      "polished paragraph, draft, or summary. Pass relevant facts from prior research inside `task`.",
    schema: taskSchema,
  },
);

const critiqueTool = tool(
  async ({ task }, config) => {
    const state = (config as { state?: { delegations?: Delegation[] } }).state;
    const prior = (state?.delegations ?? []).filter((d) => d.sub_agent === "critique_agent").length;
    if (prior >= MAX_CRITIQUE_ITERATIONS) {
      return new Command({
        update: {
          messages: [
            new ToolMessage({
              content:
                "Critique already produced for this run. Stop calling critique_agent " +
                "and return your final answer to the user now.",
              name: "critique_agent",
              tool_call_id: config.toolCall!.id!,
            }),
          ],
        },
      });
    }
    return delegationUpdate("critique_agent", task, await invokeSubAgent(critiqueAgent, task), config.toolCall!.id!);
  },
  {
    name: "critique_agent",
    description:
      "Delegate a critique task to the critique sub-agent. Use for: reviewing a " +
      "draft and suggesting concrete improvements.",
    schema: taskSchema,
  },
);
//#endregion

//#region subagents-supervisor
export const agent = createDeepAgent({
  model: MODEL,
  tools: [researchTool, writingTool, critiqueTool],
  middleware: [delegationsStateMiddleware, copilotkitMiddleware],
  systemPrompt:
    "You are a supervisor. For writing tasks, delegate: call research_agent " +
    "for facts, then writing_agent for a draft, then critique_agent once for " +
    "feedback. Then give the user the final draft with a one-line summary " +
    "of the critique. Do not do the sub-agents' work yourself.",
});
//#endregion
