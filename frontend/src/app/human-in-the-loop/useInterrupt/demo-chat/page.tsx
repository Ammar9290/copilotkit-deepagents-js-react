"use client";

import { CopilotChat, useInterrupt } from "@copilotkit/react-core/v2";

import { DemoFrame } from "@/components/demo-frame";

import {
  TimePickerCard,
  type TimeSlot,
  generateFallbackSlots,
} from "../../_shared/time-picker-card";

/**
 * https://docs.copilotkit.ai/deepagents/human-in-the-loop/useInterrupt
 *
 * The page's `Chat`, verbatim apart from `agentId` ("gen-ui-interrupt" →
 * `interrupt_agent`) and the three imports it never prints:
 * `TimePickerCard`, `generateFallbackSlots` and `useGenUiInterruptSuggestions`
 * (the last dropped — suggestions are not what the page is about).
 *
 * The backend is `backend/src/hitl.ts`: the page's Python `schedule_meeting`
 * translated to TypeScript and handed to `createDeepAgent`.
 */

function Chat() {
  //#region use-interrupt
  // `useInterrupt` is the low-level primitive for handling LangGraph
  // `interrupt(...)` events. The backend's `schedule_meeting` tool surfaces
  // a structured payload — `{ topic, attendee, slots }` — which we render
  // inline in the chat as a message bubble. Calling `resolve(...)` resumes
  // the LangGraph run with the user's selection.
  useInterrupt({
    agentId: "interrupt_agent",
    renderInChat: true,
    render: ({ event, resolve }) => {
      // The AG-UI adapter JSON-stringifies interrupt values, so parse
      // when needed to extract the structured payload.
      const raw = event.value ?? {};
      const payload = (typeof raw === "string" ? JSON.parse(raw) : raw) as {
        topic?: string;
        attendee?: string;
        slots?: TimeSlot[];
      };
      const slots =
        payload.slots && payload.slots.length > 0
          ? payload.slots
          : generateFallbackSlots();
      return (
        <TimePickerCard
          topic={payload.topic ?? "a call"}
          attendee={payload.attendee}
          slots={slots}
          onSubmit={(result) => {
            // Defer resolve so React commits the picked/cancelled state
            // before useInterrupt clears the interrupt element. A single
            // requestAnimationFrame is not reliable — rAF fires before
            // React's commit in some scheduling scenarios. Using a short
            // setTimeout ensures the commit lands first and the user sees
            // the "Booked"/"Cancelled" badge before the card unmounts.
            setTimeout(() => resolve(result), 500);
          }}
        />
      );
    },
  });
  //#endregion

  return <CopilotChat agentId="interrupt_agent" className="h-full" />;
}

export default function Page() {
  return (
    <DemoFrame parentPath="/human-in-the-loop/useInterrupt" subtitle="agent: interrupt_agent">
      <Chat />
    </DemoFrame>
  );
}
