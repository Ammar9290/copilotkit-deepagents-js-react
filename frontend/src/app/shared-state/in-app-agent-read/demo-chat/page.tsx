"use client";

import { CopilotChat, useAgent } from "@copilotkit/react-core/v2";

import { DemoFrame } from "@/components/demo-frame";

const AGENT_ID = "shared_state_agent";

//#region read-state
/**
 * The page's `YourMainContent`, read-only.
 *
 * No subscription, no effect — `agent.state` is reactive, so this re-renders
 * whenever a state delta arrives over AG-UI.
 */
function YourMainContent() {
  const { agent } = useAgent({
    agentId: AGENT_ID,
  });

  const language = (agent.state.language as string) ?? "english";

  return (
    <div className="p-6">
      <h1 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
        Your main content
      </h1>
      <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
        Language: <strong>{language}</strong>
      </p>

      <pre className="mt-4 overflow-x-auto rounded-lg bg-slate-100 p-3 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-400">
        {JSON.stringify(agent.state, null, 2)}
      </pre>
    </div>
  );
}
//#endregion

export default function Page() {
  return (
    <DemoFrame
      parentPath="/shared-state/in-app-agent-read"
      subtitle={`graph: ${AGENT_ID}`}
    >
      <div className="flex h-full flex-col">
        {/* Rows are capped to the viewport and the state panel scrolls on its
            own. Without that, agent.state's JSON (messages included) grows the
            row past the screen and pushes the chat input out of view. */}
        <div className="grid min-h-0 flex-1 grid-cols-1 grid-rows-[minmax(0,1fr)_minmax(0,1fr)] md:grid-cols-2 md:grid-rows-[minmax(0,1fr)]">
          <div className="min-h-0 overflow-y-auto">
            <YourMainContent />
          </div>
          <div className="min-h-0 border-t border-slate-200 md:border-l md:border-t-0 dark:border-slate-800">
            <CopilotChat agentId={AGENT_ID} className="h-full" />
          </div>
        </div>
      </div>
    </DemoFrame>
  );
}
