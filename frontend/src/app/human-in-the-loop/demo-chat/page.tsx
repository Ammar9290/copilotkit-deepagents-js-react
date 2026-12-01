"use client";

import {
  CopilotChat,
  useConfigureSuggestions,
  useHumanInTheLoop,
  useInterrupt,
} from "@copilotkit/react-core/v2";
import { useState } from "react";
import { z } from "zod";

import { DemoFrame } from "@/components/demo-frame";

import { TimePickerCard, type TimeSlot, generateFallbackSlots } from "../_shared/time-picker-card";

/**
 * https://docs.copilotkit.ai/deepagents/human-in-the-loop/index
 *
 * The Overview's two patterns, side by side, same picker:
 *
 *   Pattern 1  `useHumanInTheLoop` — the page's `Chat`, verbatim apart from
 *              `agentId` ("hitl-in-chat" is a gallery slug). The LLM decides
 *              to call `book_call`; `hitl_agent` only forwards it.
 *   Pattern 2  `useInterrupt` — the Overview only links to the deep dive, so
 *              this tab is that page's render prop against `interrupt_agent`,
 *              whose `schedule_meeting` tool calls `interrupt()`.
 */

const DEFAULT_SLOTS: TimeSlot[] = [
  { label: "Tomorrow 10:00 AM", iso: "2026-04-19T10:00:00-07:00" },
  { label: "Tomorrow 2:00 PM", iso: "2026-04-19T14:00:00-07:00" },
  { label: "Monday 9:00 AM", iso: "2026-04-21T09:00:00-07:00" },
  { label: "Monday 3:30 PM", iso: "2026-04-21T15:30:00-07:00" },
];

function ToolBasedChat() {
  //#region use-human-in-the-loop
  useConfigureSuggestions({
    suggestions: [
      {
        title: "Book a call with sales",
        message:
          "Please book an intro call with the sales team to discuss pricing.",
      },
      {
        title: "Schedule a 1:1 with Alice",
        message: "Schedule a 1:1 with Alice next week to review Q2 goals.",
      },
    ],
    available: "always",
  });

  useHumanInTheLoop({
    agentId: "hitl_agent",
    name: "book_call",
    description:
      "Ask the user to pick a time slot for a call. The picker UI presents fixed candidate slots; the user's choice is returned to the agent.",
    parameters: z.object({
      topic: z
        .string()
        .describe("What the call is about (e.g. 'Intro with sales')"),
      attendee: z
        .string()
        .describe("Who the call is with (e.g. 'Alice from Sales')"),
    }),
    render: ({ args, status, respond }: any) => (
      <TimePickerCard
        topic={args?.topic ?? "a call"}
        attendee={args?.attendee}
        slots={DEFAULT_SLOTS}
        status={status}
        onSubmit={(result) => respond?.(result)}
      />
    ),
  });
  //#endregion

  return <CopilotChat agentId="hitl_agent" className="h-full" />;
}

function InterruptChat() {
  useInterrupt({
    agentId: "interrupt_agent",
    renderInChat: true,
    render: ({ event, resolve }) => {
      const raw = event.value ?? {};
      const payload = (typeof raw === "string" ? JSON.parse(raw) : raw) as {
        topic?: string;
        attendee?: string;
        slots?: TimeSlot[];
      };
      const slots =
        payload.slots && payload.slots.length > 0 ? payload.slots : generateFallbackSlots();
      return (
        <TimePickerCard
          topic={payload.topic ?? "a call"}
          attendee={payload.attendee}
          slots={slots}
          onSubmit={(result) => setTimeout(() => resolve(result), 500)}
        />
      );
    },
  });

  return <CopilotChat agentId="interrupt_agent" className="h-full" />;
}

export default function Page() {
  const [tab, setTab] = useState<"tool" | "interrupt">("tool");

  return (
    <DemoFrame parentPath="/human-in-the-loop" subtitle="agents: hitl_agent · interrupt_agent">
      <div className="flex h-full flex-col">
        <div className="flex gap-1 border-b border-slate-200 px-4 py-2 dark:border-slate-800">
          {(
            [
              ["tool", "Pattern 1 · useHumanInTheLoop"],
              ["interrupt", "Pattern 2 · useInterrupt"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`rounded-md px-3 py-1 text-sm ${
                tab === id
                  ? "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900"
                  : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <div key={tab} className="min-h-0 flex-1">
          {tab === "tool" ? <ToolBasedChat /> : <InterruptChat />}
        </div>
      </div>
    </DemoFrame>
  );
}
