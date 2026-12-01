/**
 * Agent backing the "Render agent state in your app" route.
 *
 * https://docs.copilotkit.ai/claude-sdk-python/shared-state/rendering-in-app
 *
 * The doc's page has no backend code: the canvas is UI-owned and the agent only
 * needs to see it. For the "add a task" prompt to work, this agent holds `title`
 * and `items` in state and exposes an `add_task` tool that appends to `items`.
 * The frontend seeds the initial values and toggles `done` via `agent.setState`.
 */

//#region agent-state
import { ToolMessage } from "@langchain/core/messages";
import { tool, type ToolRuntime } from "@langchain/core/tools";
import { Command } from "@langchain/langgraph";
import { copilotkitMiddleware, zodState } from "@copilotkit/sdk-js/langgraph";
import { createDeepAgent } from "deepagents";
import { createMiddleware } from "langchain";
import { z } from "zod";

import { MODEL } from "./shared.js";

const ItemSchema = z.object({
  id: z.string(),
  label: z.string(),
  done: z.boolean(),
});

const CanvasStateSchema = z.object({
  title: z.string(),
  items: z.array(ItemSchema),
});

const canvasStateMiddleware = createMiddleware({
  name: "CanvasState",
  stateSchema: z.object({
    title: zodState(z.string().default("Project launch")),
    items: zodState(z.array(ItemSchema).default(() => [])),
  }),
});
//#endregion

//#region add-task-tool
const addTask = tool(
  (
    input: { label: string },
    runtime: ToolRuntime<typeof CanvasStateSchema>,
  ) => {
    const items = runtime.state.items ?? [];
    return new Command({
      update: {
        items: [
          ...items,
          {
            id: `task-${Date.now()}`,
            label: input.label,
            done: false,
          },
        ],
        messages: [
          new ToolMessage({
            content: `Added task "${input.label}".`,
            tool_call_id: runtime.toolCallId,
          }),
        ],
      },
    });
  },
  {
    name: "add_task",
    description: "Add a new task to the canvas list.",
    schema: z.object({ label: z.string() }),
  },
);
//#endregion

//#region agent
export const agent = createDeepAgent({
  model: MODEL,
  tools: [addTask],
  middleware: [canvasStateMiddleware, copilotkitMiddleware],
  systemPrompt:
    "You manage a task canvas. When the user asks to add a task, call add_task " +
    "with its label. When asked which tasks are done, read the items in the " +
    "current agent state and name the ones whose done flag is true.",
});
//#endregion
