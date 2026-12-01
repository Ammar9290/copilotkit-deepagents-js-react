/**
 * Agents backing the Human-in-the-loop routes.
 *
 * https://docs.copilotkit.ai/deepagents/human-in-the-loop/index
 * https://docs.copilotkit.ai/deepagents/human-in-the-loop/useInterrupt
 * https://docs.copilotkit.ai/deepagents/human-in-the-loop/headless
 *
 * Two agents, one per pattern on the HITL Overview:
 *
 * - `hitlAgent` — Pattern 1, `useHumanInTheLoop`. The pause is a frontend tool
 *   (`book_call`) the LLM decides to call, so the backend only needs
 *   `copilotkitMiddleware` to forward it. The Overview shows no backend at all
 *   for this pattern ("setup skipped: human-in-the-loop-setup is not bundled for
 *   deepagents" in its source).
 *
 * - `interruptAgent` — Pattern 2, `useInterrupt`, and the Headless Interrupts
 *   page. The page's backend is **Python only**, and it is not even a Deep
 *   Agent: it is `langchain.agents.create_agent` with a `schedule_meeting`
 *   `@tool` that calls `interrupt()`. Below is that tool translated line for
 *   line to TypeScript and handed to `createDeepAgent`, which is what a reader
 *   of the Deep Agents docs would actually build.
 */

import { createDeepAgent } from "deepagents";
import { copilotkitMiddleware } from "@copilotkit/sdk-js/langgraph";
import { interrupt } from "@langchain/langgraph";
import { tool } from "langchain";
import { z } from "zod";

import { MODEL } from "./shared.js";

//#region hitl-agent
export const hitlAgent = createDeepAgent({
  model: MODEL,
  tools: [],
  middleware: [copilotkitMiddleware],
  systemPrompt:
    "You are a scheduling assistant. Whenever the user asks you to book a " +
    "call or schedule a meeting, you MUST call the `book_call` tool with a " +
    "short `topic` and the `attendee`. After it returns, confirm briefly " +
    "which slot the user picked, or that they cancelled.",
});
//#endregion

//#region schedule-meeting-tool
const SYSTEM_PROMPT =
  "You are a scheduling assistant. Whenever the user asks you to book a " +
  "call / schedule a meeting, you MUST call the `schedule_meeting` tool. " +
  "Pass a short `topic` describing the purpose and `attendee` describing " +
  "who the meeting is with. After the tool returns, confirm briefly " +
  "whether the meeting was scheduled and at what time, or that the user " +
  "cancelled.";

// The page fixes America/Los_Angeles with zoneinfo. Node has no zoneinfo, so
// slots are built in local time and labelled the way the page labels them.
function candidateSlots(): { label: string; iso: string }[] {
  const now = new Date();
  const at = (days: number, h: number, m: number) => {
    const d = new Date(now);
    d.setDate(d.getDate() + days);
    d.setHours(h, m, 0, 0);
    return d.toISOString();
  };
  // Same collision rule as the page: skip a week when "Monday" would be
  // today or tomorrow.
  let daysToMonday = (8 - now.getDay()) % 7;
  if (daysToMonday <= 1) daysToMonday += 7;
  return [
    { label: "Tomorrow 10:00 AM", iso: at(1, 10, 0) },
    { label: "Tomorrow 2:00 PM", iso: at(1, 14, 0) },
    { label: "Monday 9:00 AM", iso: at(daysToMonday, 9, 0) },
    { label: "Monday 3:30 PM", iso: at(daysToMonday, 15, 30) },
  ];
}

const scheduleMeeting = tool(
  async ({ topic, attendee }) => {
    // `interrupt()` pauses the LangGraph run and forwards a structured
    // payload to the client. `useInterrupt` renders the picker and calls
    // `resolve(...)` with the user's selection — that value comes back here.
    const response: unknown = interrupt({
      topic,
      attendee,
      slots: candidateSlots(),
    });

    if (response && typeof response === "object") {
      const r = response as Record<string, unknown>;
      if (r.cancelled) return `User cancelled. Meeting NOT scheduled: ${topic}`;
      const chosen = r.chosen_label ?? r.chosen_time;
      if (chosen) return `Meeting scheduled for ${chosen}: ${topic}`;
    }
    return `User did not pick a time. Meeting NOT scheduled: ${topic}`;
  },
  {
    name: "schedule_meeting",
    description: "Ask the user to pick a time slot for a call, via an in-chat picker.",
    schema: z.object({
      topic: z.string().describe("Short human-readable description of the call's purpose."),
      attendee: z.string().optional().describe("Who the call is with (optional)."),
    }),
  },
);

export const interruptAgent = createDeepAgent({
  model: MODEL,
  tools: [scheduleMeeting],
  middleware: [copilotkitMiddleware],
  systemPrompt: SYSTEM_PROMPT,
});
//#endregion
