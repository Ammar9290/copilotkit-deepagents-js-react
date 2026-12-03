"use client";

import { CopilotChat, useAgent } from "@copilotkit/react-core/v2";

import { DemoFrame } from "@/components/demo-frame";

//#region render-state
function YourMainContent() {
  const { agent } = useAgent({
    agentId: "predictive_state_streaming_agent", // CHANGED: doc "sample_agent"; graph from backend/src/stateStreaming.ts
  });

  const state = (agent.state ?? {}) as {
    searches?: { query: string; done: boolean }[];
  };
  const searches = state.searches ?? [];

  return (
    <div>
      {searches.map((search, index) => (
        <div key={index}>
          {search.done ? "✅" : "⏳"} {search.query}
        </div>
      ))}
    </div>
  );
}
//#endregion

export default function Page() {
  return (
    <DemoFrame parentPath="/shared-state/streaming" subtitle="graph: predictive_state_streaming_agent">
      <div className="grid h-full grid-cols-1 md:grid-cols-2">
        <div className="min-h-0 overflow-y-auto p-6">
          <YourMainContent />
        </div>
        <div className="min-h-0 border-t border-slate-200 md:border-l md:border-t-0 dark:border-slate-800">
          <CopilotChat agentId="predictive_state_streaming_agent" className="h-full" />
        </div>
      </div>
    </DemoFrame>
  );
}
