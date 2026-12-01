"use client";

import { CopilotChat, CopilotKitProvider } from "@copilotkit/react-core/v2";
import { standardUI } from "@copilotkit/react-core/v2/generative-ui";
import { useState } from "react";

import { AgentScope } from "@/components/agent-scope";
import { DemoFrame } from "@/components/demo-frame";

/**
 * https://docs.copilotkit.ai/deepagents/generative-ui/components/markdown-mode
 *
 * The page's two provider configs, a tab each, on the Quickstart's runtime and
 * Deep Agent:
 *
 *   transport: "markdown"   "Turn it on", verbatim.
 *   sendContext: false      "Build your own prompt", verbatim. The page's
 *                           backend half for this is Python reading
 *                           `forwarded_props`; there is no TypeScript version,
 *                           so this agent reads nothing.
 *
 * The page says: the built-in agent puts the context into its prompt; "for a
 * LangGraph Python agent, add CopilotKitMiddleware"; any other agent must put
 * the run's context entries into its system prompt. A TypeScript Deep Agent is
 * none of those, and nothing is added for it.
 */

const CONFIGS = {
  //#region markdown
  'transport: "markdown"': { ui: standardUI, transport: "markdown" as const },
  //#endregion
  //#region send-context-false
  "sendContext: false": {
    ui: standardUI,
    transport: "markdown" as const,
    sendContext: false,
  },
  //#endregion
};

type Tab = keyof typeof CONFIGS;

export default function Page() {
  const [tab, setTab] = useState<Tab>('transport: "markdown"');

  return (
    <DemoFrame
      parentPath="/generative-ui/components/markdown-mode"
      subtitle="standardUI, markdown transport"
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
          <span className="ml-auto truncate text-xs text-slate-500">
            try:{" "}
            <code>
              Give me a plan estimate I can play with: a seat slider and the
              monthly price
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
