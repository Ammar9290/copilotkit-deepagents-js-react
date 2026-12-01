"use client";

import { CopilotChat, CopilotKitProvider } from "@copilotkit/react-core/v2";
import { standardUI } from "@copilotkit/react-core/v2/generative-ui";
import { useState } from "react";

import { AgentScope } from "@/components/agent-scope";
import { DemoFrame } from "@/components/demo-frame";

import { appUI as omitUI } from "./omit";
import { appUI as overrideUI } from "./overrides";

/**
 * https://docs.copilotkit.ai/deepagents/generative-ui/components/standard-catalog
 *
 * The page's three runnable catalogs, a tab each, on the Quickstart's runtime
 * and Deep Agent: `standardUI` as it is, the `omit` copy without Map, Video and
 * HtmlView, and the `overrides` copy with `MyCard` in place of `Card`.
 */

const CATALOGS = {
  standardUI: standardUI,
  "omit Map / Video / HtmlView": omitUI,
  "overrides Card → MyCard": overrideUI,
} as const;

type Tab = keyof typeof CATALOGS;

export default function Page() {
  const [tab, setTab] = useState<Tab>("standardUI");

  return (
    <DemoFrame
      parentPath="/generative-ui/components/standard-catalog"
      subtitle="standard catalog"
    >
      <div className="flex h-full flex-col">
        <div className="flex flex-wrap gap-1 border-b border-slate-200 px-4 py-2 dark:border-slate-800">
          {(Object.keys(CATALOGS) as Tab[]).map((t) => (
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
        </div>
        <div key={tab} className="min-h-0 flex-1 [&>*]:h-full">
          <CopilotKitProvider
            runtimeUrl="/api/copilotkit"
            agentId="sample_agent"
            useSingleEndpoint={false}
            generativeUI={{ ui: CATALOGS[tab] }}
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
