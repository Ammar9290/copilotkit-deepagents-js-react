"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  CopilotChat,
  useAgent,
  useCopilotKit,
  useInterrupt,
} from "@copilotkit/react-core/v2";

import { DemoFrame } from "@/components/demo-frame";

import { AgentScope } from "@/components/agent-scope";

import { type TimeSlot } from "../../_shared/time-picker-card";

/**
 * https://docs.copilotkit.ai/deepagents/human-in-the-loop/headless
 *
 * Both headless shapes the page shows, against the same `interrupt_agent`:
 *
 *   renderInChat: false  The page's `HeadlessInterruptPanel`: `useInterrupt`
 *                        returns the element; no chat at all.
 *   Raw subscription     The page's `HeadlessInterruptPanelRaw`, beside a chat.
 *
 * The page's agent id "interrupt-headless" is a gallery slug; here it is
 * `AGENT_ID` (interrupt_agent). Since 2026-12-10 the page's `useInterrupt`
 * also passes `agentId: "interrupt-headless"` (mapped to `AGENT_ID` the same
 * way); the `AgentScope` around the panel is left as it was.
 *
 * The page no longer prints the `useHeadlessInterrupt` hook the raw panel
 * calls ("the useHeadlessInterrupt hook from the snippet"). The hook below is
 * the one the page printed before, kept as harness glue.
 *
 * Note the page's prose: interrupts from LangGraph arrive as the
 * `on_interrupt` custom event. The `renderInChat: false` panel's `render`
 * reads `interrupt?.message`, which the useInterrupt page says is `null` on
 * the custom-event flow.
 */

const AGENT_ID = "interrupt_agent";

// ── renderInChat: false ─────────────────────────────────────────────────────

//#region headless-panel
const SLOTS = [
  { iso: "2026-11-03T15:00:00Z", label: "Tue 3 PM" },
  { iso: "2026-11-04T10:00:00Z", label: "Wed 10 AM" },
];

function HeadlessInterruptPanel() {
  const { copilotkit } = useCopilotKit();
  const { agent } = useAgent({ agentId: AGENT_ID }); // CHANGED: doc "interrupt-headless"

  const kickOff = (prompt: string) => {
    agent.addMessage({ id: crypto.randomUUID(), role: "user", content: prompt });
    void copilotkit.runAgent({ agent });
  };

  const interruptElement = useInterrupt({
    agentId: AGENT_ID, // CHANGED: doc "interrupt-headless" (line added by the doc 2026-12-10)
    renderInChat: false,
    render: ({ interrupt, resolve, cancel }) => (
      <div>
        <p>Pick a slot for {interrupt?.message ?? "a call"}:</p>
        {SLOTS.map((s) => (
          <button key={s.iso} onClick={() => resolve({ chosen_time: s.iso, chosen_label: s.label })}>
            {s.label}
          </button>
        ))}
        <button onClick={() => cancel()}>Cancel</button>
      </div>
    ),
  });

  if (interruptElement) {
    return interruptElement;
  }

  return <button onClick={() => kickOff("Book a call with sales.")}>Book call</button>;
}
//#endregion

// ── Raw subscription ────────────────────────────────────────────────────────

const INTERRUPT_EVENT_NAME = "on_interrupt";

type InterruptPayload = {
  topic?: string;
  attendee?: string;
  slots?: TimeSlot[];
};

type InterruptEvent = {
  name: string;
  value: InterruptPayload;
};

// ADDED: harness glue. The page calls this hook but no longer prints it.
//#region use-headless-interrupt
function useHeadlessInterrupt(agentId: string): {
  pending: InterruptEvent | null;
  resolve: (response: unknown) => Promise<unknown>;
} {
  const { copilotkit } = useCopilotKit();
  const { agent } = useAgent({ agentId });
  const [pending, setPending] = useState<InterruptEvent | null>(null);
  const pendingRef = useRef<InterruptEvent | null>(null);
  pendingRef.current = pending;

  useEffect(() => {
    let local: InterruptEvent | null = null;
    const sub = agent.subscribe({
      onCustomEvent: ({ event }) => {
        if (event.name === INTERRUPT_EVENT_NAME) {
          // The AG-UI adapter JSON-stringifies interrupt values, so
          // parse when the value arrives as a string.
          const raw = event.value ?? {};
          local = {
            name: event.name,
            value: (typeof raw === "string"
              ? JSON.parse(raw)
              : raw) as InterruptPayload,
          };
        }
      },
      onRunStartedEvent: () => {
        local = null;
        setPending(null);
      },
      onRunFinalized: () => {
        if (local) {
          setPending(local);
          local = null;
        }
      },
      onRunFailed: () => {
        local = null;
        setPending(null);
      },
    });
    return () => sub.unsubscribe();
  }, [agent]);

  const resolve = useMemo(
    () => async (response: unknown) => {
      const snapshot = pendingRef.current;
      try {
        return await copilotkit.runAgent({
          agent,
          forwardedProps: {
            command: {
              resume: response,
              interruptEvent: snapshot?.value,
            },
          },
        });
      } catch (err) {
        // Catastrophic rejection (network error, auth failure, validation
        // reject) may fire before the run starts, so onRunFailed never runs.
        // Clear pending here so the popup unmounts. Symmetric with the
        // framework resolve catch + onRunFailed handler — all write null,
        // no race. Caller still sees the rethrow.
        console.error(
          "[interrupt-headless] resume runAgent rejected; clearing pending + rethrowing",
          err,
        );
        setPending(null);
        throw err;
      }
    },
    [agent, copilotkit],
  );

  return { pending, resolve };
}
//#endregion

//#region headless-panel-raw
// SLOTS is the list from the previous sample.
function HeadlessInterruptPanelRaw() {
  const { copilotkit } = useCopilotKit();
  const { agent } = useAgent({ agentId: AGENT_ID }); // CHANGED: doc "interrupt-headless"
  const { pending, resolve } = useHeadlessInterrupt(AGENT_ID); // CHANGED: doc "interrupt-headless"

  const kickOff = (prompt: string) => {
    agent.addMessage({ id: crypto.randomUUID(), role: "user", content: prompt });
    void copilotkit.runAgent({ agent });
  };

  if (pending) {
    return (
      <div>
        <p>Pick a slot for {pending.value.topic ?? "a call"}:</p>
        {SLOTS.map((s) => (
          <button key={s.iso} onClick={() => resolve({ chosen_time: s.iso, chosen_label: s.label })}>
            {s.label}
          </button>
        ))}
        <button onClick={() => resolve({ cancelled: true })}>Cancel</button>
      </div>
    );
  }

  return <button onClick={() => kickOff("Book a call with sales.")}>Book call</button>;
}
//#endregion

/** Last assistant line, so the chat-less tab can show the resumed run's answer. */
function LastReply() {
  const { agent } = useAgent({ agentId: AGENT_ID });
  const last = [...agent.messages].reverse().find((m) => m.role === "assistant" && m.content);
  return (
    <p data-testid="last-reply" className="mt-6 max-w-xl text-sm text-slate-600 dark:text-slate-300">
      <span className="font-semibold">Agent: </span>
      {last ? String(last.content) : agent.isRunning ? "…running" : "—"}
    </p>
  );
}

export default function Page() {
  const [tab, setTab] = useState<"element" | "raw">("element");

  return (
    <DemoFrame parentPath="/human-in-the-loop/headless" subtitle={`agent: ${AGENT_ID}`}>
      <div className="flex h-full flex-col">
        <div className="flex gap-1 border-b border-slate-200 px-4 py-2 dark:border-slate-800">
          {(
            [
              ["element", "useInterrupt({ renderInChat: false })"],
              ["raw", "Raw subscription"],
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
        <div key={tab} className="headless-hitl min-h-0 flex-1">
          {tab === "element" ? (
            <div className="p-8">
              {/* ADDED: AgentScope selects the agent the page's useInterrupt omits */}
              <AgentScope agentId={AGENT_ID}>
                <HeadlessInterruptPanel />
              </AgentScope>
              <LastReply />
            </div>
          ) : (
            <div className="grid h-full grid-cols-1 md:grid-cols-[1fr_420px]">
              <div className="p-8">
                <HeadlessInterruptPanelRaw />
              </div>
              <div className="min-h-0 border-l border-slate-200 dark:border-slate-800">
                <CopilotChat agentId={AGENT_ID} className="h-full" />
              </div>
            </div>
          )}
        </div>
      </div>
      {/* The page's panels are unstyled buttons; give them enough chrome to see. */}
      <style>{`
        .headless-hitl button { margin: 4px; padding: 6px 12px; border: 1px solid #94a3b8; border-radius: 6px; font-size: 13px; }
        .headless-hitl p { margin-bottom: 8px; }
      `}</style>
    </DemoFrame>
  );
}
