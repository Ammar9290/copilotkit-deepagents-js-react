"use client";

import { CopilotChat, CopilotKitProvider } from "@copilotkit/react-core/v2";
import { standardUI } from "@copilotkit/react-core/v2/generative-ui";
import { useState } from "react";

import { AgentScope } from "@/components/agent-scope";
import { DemoFrame } from "@/components/demo-frame";

/**
 * https://docs.copilotkit.ai/deepagents/generative-ui/components
 *
 * Two tabs, one per path the page gives:
 *
 *   Page's setup     Steps 2–3 as printed: the page's runtime (a BuiltInAgent
 *                    on TanStack AI, mounted at /api/copilotkit-genui), its
 *                    provider, and its `<CopilotChat />`. Only `runtimeUrl`
 *                    differs — the mount path.
 *   Deep Agent       "Already have CopilotKit running? Do step 3 only." The
 *                    Quickstart's provider (runtime, `agentId`,
 *                    `useSingleEndpoint`) with step 3's `generativeUI` prop
 *                    added, nothing else. The agent is the Quickstart's Deep
 *                    Agent, unchanged.
 */

//#region page-setup
function PageSetup() {
  return (
    <CopilotKitProvider
      runtimeUrl="/api/copilotkit-genui"
      generativeUI={{ ui: standardUI }}
    >
      <CopilotChat />
    </CopilotKitProvider>
  );
}
//#endregion

//#region deep-agent-step-3
function DeepAgentStep3() {
  return (
    <CopilotKitProvider
      runtimeUrl="/api/copilotkit"
      agentId="sample_agent"
      useSingleEndpoint={false}
      generativeUI={{ ui: standardUI }}
    >
      <AgentScope agentId="sample_agent">
        <CopilotChat />
      </AgentScope>
    </CopilotKitProvider>
  );
}
//#endregion

export default function Page() {
  const [tab, setTab] = useState<"page" | "deep">("page");

  return (
    <DemoFrame parentPath="/generative-ui/components" subtitle="standardUI">
      <div className="flex h-full flex-col">
        <div className="flex flex-wrap items-center gap-1 border-b border-slate-200 px-4 py-2 dark:border-slate-800">
          {(
            [
              ["page", "Page's setup (BuiltInAgent + TanStack)"],
              ["deep", "Deep Agent (step 3 only)"],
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
          <span className="ml-auto text-xs text-slate-500">
            try:{" "}
            <code>
              Compare the Starter, Team, and Enterprise plans in a table
            </code>
          </span>
        </div>
        <div key={tab} className="min-h-0 flex-1 [&>*]:h-full">
          {tab === "page" ? <PageSetup /> : <DeepAgentStep3 />}
        </div>
      </div>
    </DemoFrame>
  );
}
