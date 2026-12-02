"use client";

import type { AssistantMessage } from "@ag-ui/core";
import {
  CopilotChat,
  CopilotChatToolCallsView,
  useAgent,
  useComponent,
  useCopilotKit,
  useFrontendTool,
} from "@copilotkit/react-core/v2";
import { useState } from "react";
import { Bar, BarChart as RBarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { z } from "zod";

import { DemoFrame } from "@/components/demo-frame";

const AGENT_ID = "tool_based_agent";

/**
 * https://docs.copilotkit.ai/deepagents/generative-ui/tool-based
 *
 * The page's `useComponent` call is verbatim. It references
 * `barChartPropsSchema` and `BarChart` without defining either; both are
 * written here from what the page says about them — a title and a `data`
 * array of `{label, value}`, drawn with Recharts.
 *
 * Second tab: the page's "Rendering in a headless chat" section — the same
 * registration, painted by `CopilotChatToolCallsView` inside a hand-rolled
 * message list instead of `<CopilotChat>`.
 */

// `bar-chart.tsx` schema, verbatim from the page (2026-12-02).
const barChartPropsSchema = z.object({ // CHANGED: no `export` (Next.js page files may only export the page)
  title: z.string().describe("Chart title"),
  description: z.string().describe("Brief description or subtitle"),
  data: z.array(
    z.object({
      label: z.string(),
      value: z.number(),
    }),
  ),
});

function BarChart({ title, description, data }: Partial<z.infer<typeof barChartPropsSchema>>) {
  return (
    <div
      data-testid="bar-chart"
      className="my-2 w-full rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900"
    >
      <p className="mb-2 text-sm font-semibold">{title ?? "…"}</p>
      {description && <p className="mb-2 text-xs text-slate-500">{description}</p>}
      <div style={{ width: "100%", height: 220 }}>
        <ResponsiveContainer>
          <RBarChart data={data ?? []}>
            <XAxis dataKey="label" fontSize={12} />
            <YAxis fontSize={12} />
            <Tooltip />
            <Bar dataKey="value" fill="#6366f1" radius={[4, 4, 0, 0]} />
          </RBarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function useBarChartComponent() {
  //#region use-component
  useComponent({
    name: "render_bar_chart",
    description: "Display a bar chart with labeled numeric values.",
    parameters: barChartPropsSchema,
    render: BarChart,
  });
  //#endregion
}

function HeadlessList() {
  const { agent } = useAgent({ agentId: AGENT_ID });
  const { copilotkit } = useCopilotKit();
  const [input, setInput] = useState("");
  const allMessages = agent.messages;

  return (
    <div className="flex h-full flex-col">
      <div className="min-h-0 flex-1 space-y-3 overflow-y-auto p-4">
        {allMessages.map((m) => {
          if (m.role === "user")
            return (
              <p key={m.id} className="text-right text-sm">
                {String(m.content)}
              </p>
            );
          if (m.role !== "assistant") return null;
          const assistantMessage = m as AssistantMessage;
          return (
            <div key={m.id} className="text-sm">
              {assistantMessage.content && <p>{assistantMessage.content}</p>}
              {/* #region headless-tool-calls */}
              <CopilotChatToolCallsView message={assistantMessage} messages={allMessages} />
              {/* #endregion */}
            </div>
          );
        })}
      </div>
      <form
        className="flex gap-2 border-t border-slate-200 p-3 dark:border-slate-800"
        onSubmit={(e) => {
          e.preventDefault();
          if (!input.trim() || agent.isRunning) return;
          agent.addMessage({ id: crypto.randomUUID(), role: "user", content: input });
          setInput("");
          void copilotkit.runAgent({ agent });
        }}
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask for a chart…"
          className="flex-1 rounded-md border border-slate-300 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
        />
        <button className="rounded-md bg-slate-900 px-4 text-sm text-white dark:bg-slate-100 dark:text-slate-900">
          Send
        </button>
      </form>
    </div>
  );
}

// The page's "Register a tool in the browser" snippet (2026-12-02), verbatim
// inside its `Page` body.
function useSayHelloTool() {
  //#region say-hello
  useFrontendTool({
    name: "sayHello",
    description: "Say hello to the user",
    parameters: z.object({
      name: z.string().describe("The name of the user to say hello to"),
    }),
    handler: async ({ name }) => {
      alert(`Hello, ${name}!`);
      return `Said hello to ${name}!`;
    },
  });
  //#endregion
}

export default function Page() {
  useSayHelloTool(); // ADDED: wraps the page's useFrontendTool call
  useBarChartComponent();
  const [headless, setHeadless] = useState(false);

  return (
    <DemoFrame parentPath="/generative-ui/tool-based" subtitle={`agent: ${AGENT_ID}`}>
      <div className="flex h-full flex-col">
        <div className="flex gap-1 border-b border-slate-200 px-4 py-2 dark:border-slate-800">
          {[false, true].map((h) => (
            <button
              key={String(h)}
              onClick={() => setHeadless(h)}
              className={`rounded-md px-3 py-1 text-sm ${
                headless === h
                  ? "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900"
                  : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              }`}
            >
              {h ? "Headless (CopilotChatToolCallsView)" : "CopilotChat"}
            </button>
          ))}
        </div>
        <div className="min-h-0 flex-1">
          {headless ? <HeadlessList /> : <CopilotChat agentId={AGENT_ID} className="h-full" />}
        </div>
      </div>
    </DemoFrame>
  );
}
