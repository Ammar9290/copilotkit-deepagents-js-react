"use client";

import { useEffect } from "react";
import { CopilotChat, useAgent } from "@copilotkit/react-core/v2";

import { DemoFrame } from "@/components/demo-frame";

const AGENT_ID = "rendering_in_app_agent";

type CanvasItem = { id: string; label: string; done: boolean };
type CanvasState = { title: string; items: CanvasItem[] };

const INITIAL_CANVAS_STATE: CanvasState = {
  title: "Project launch",
  items: [
    { id: "research", label: "Research user needs", done: true },
    { id: "prototype", label: "Build a prototype", done: false },
  ],
};

//#region canvas
/**
 * The doc's `Canvas`: a main view that reads `agent.state` directly. It seeds
 * the initial values only where the agent has not written them yet, so the
 * canvas is visible before the first run. Toggling a task writes back with
 * `agent.setState`, which the agent sees on its next turn.
 */
function Canvas() {
  const { agent, isReady } = useAgent({ agentId: AGENT_ID });

  const state = (agent.state ?? {}) as Partial<CanvasState>;

  useEffect(() => {
    if (!isReady) return;
    const updates: Partial<CanvasState> = {};
    if (state.title === undefined) updates.title = INITIAL_CANVAS_STATE.title;
    if (state.items === undefined) updates.items = INITIAL_CANVAS_STATE.items;
    if (Object.keys(updates).length > 0) {
      agent.setState({ ...(agent.state ?? {}), ...updates });
    }
  }, [agent, isReady, state.title, state.items]);

  const items = state.items ?? [];

  const toggleItem = (id: string) => {
    agent.setState({
      ...(agent.state ?? {}),
      items: items.map((it) => (it.id === id ? { ...it, done: !it.done } : it)),
    });
  };

  return (
    <div className="flex h-full flex-col p-6">
      <h1 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
        {state.title ?? "Untitled"}
      </h1>

      {items.length > 0 ? (
        <ul className="mt-3 space-y-2">
          {items.map((item) => (
            <li
              key={item.id}
              data-done={item.done}
              className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
            >
              <input
                type="checkbox"
                checked={item.done}
                onChange={() => toggleItem(item.id)}
              />
              <span className={item.done ? "line-through opacity-60" : ""}>
                {item.label}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-3 text-sm text-slate-500">
          No tasks yet. Ask the agent to add one.
        </p>
      )}

      <pre className="mt-auto overflow-x-auto rounded-lg bg-slate-100 p-3 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-400">
        {JSON.stringify(agent.state, null, 2)}
      </pre>
    </div>
  );
}
//#endregion

export default function Page() {
  return (
    <DemoFrame
      parentPath="/shared-state/rendering-in-app"
      subtitle={`graph: ${AGENT_ID}`}
    >
      <div className="grid h-full grid-cols-1 md:grid-cols-2">
        <div className="min-h-0 overflow-y-auto">
          <Canvas />
        </div>
        <div className="min-h-0 border-t border-slate-200 md:border-l md:border-t-0 dark:border-slate-800">
          <CopilotChat agentId={AGENT_ID} className="h-full" />
        </div>
      </div>
    </DemoFrame>
  );
}
