"use client";

import { CopilotChat, CopilotKitProvider } from "@copilotkit/react-core/v2";
import { standardUI } from "@copilotkit/react-core/v2/generative-ui";
import { useState } from "react";

import { AgentScope } from "@/components/agent-scope";
import { DemoFrame } from "@/components/demo-frame";

/**
 * https://docs.copilotkit.ai/deepagents/generative-ui/components/transports
 *
 * The page's three provider configs, a tab each, on the Quickstart's runtime
 * and Deep Agent: the tool transport (the default), the markdown transport, and
 * `agentIds: ["shop"]`. No agent here is called "shop" — the page's id — so
 * on that tab this agent is one of "the other agents" and gets no UI.
 *
 * The page's runtime option (`generativeUI: true`) is not applied: it would
 * give every agent in this harness the render_ui tool. Left out, the page
 * says the tool is added "for every run that carries a tool-transport
 * catalog", which is the default these tabs run on. See ./snippets.ts.
 */

const CONFIGS = {
  //#region tool
  "Tool (default)": { ui: standardUI },
  //#endregion
  //#region markdown
  Markdown: { ui: standardUI, transport: "markdown" as const },
  //#endregion
  //#region agent-ids
  'agentIds: ["shop"]': { ui: standardUI, agentIds: ["shop"] },
  //#endregion
};

type Tab = keyof typeof CONFIGS;

export default function Page() {
  const [tab, setTab] = useState<Tab>("Tool (default)");

  return (
    <DemoFrame
      parentPath="/generative-ui/components/transports"
      subtitle="standardUI"
    >
      <div className="flex h-full flex-col">
        <div className="flex flex-wrap items-center gap-1 border-b border-slate-200 px-4 py-2 dark:border-slate-800">
          {(Object.keys(CONFIGS) as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`rounded-md px-3 py-1 text-sm ${
                tab === t
                  ? "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900"
                  : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              }`}
            >
              {t}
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
          <CopilotKitProvider
            runtimeUrl="/api/copilotkit"
            agentId="sample_agent"
            useSingleEndpoint={false}
            generativeUI={CONFIGS[tab]}
          >
            <AgentScope agentId="sample_agent">
              <CopilotChat />
            </AgentScope>
          </CopilotKitProvider>
        </div>
      </div>
    </DemoFrame>
  );
}
