"use client";

import { CopilotChat } from "@copilotkit/react-core/v2";
import { lazy, Suspense, useState } from "react";

import { AgentScope } from "@/components/agent-scope";
import { DemoFrame } from "@/components/demo-frame";
import { ErrorBox } from "@/components/error-box";

/**
 * https://docs.copilotkit.ai/deepagents/generative-ui/components/from-a2ui
 *
 * The page's "Before" (A2UI v0.9: `a2ui={{ catalog }}` on `<CopilotKit>`) and
 * "After" (A2UI 1.0: `generativeUI={{ ui }}` on `<CopilotKitProvider>`), each
 * provider with the catalog the page converts, a tab each.
 *
 * Neither catalog can load: both use `z`, `Airport` and `Arrow`, which the page
 * never imports or defines. Each provider module is loaded lazily inside an
 * error box, so the load error is what the tab shows — nothing stands in for
 * the missing components.
 */

const BeforeProvider = lazy(() => import("./before-provider"));
const AfterProvider = lazy(() => import("./after-provider"));

const TABS = {
  "Before (A2UI v0.9)": BeforeProvider,
  "After (A2UI 1.0)": AfterProvider,
} as const;

type Tab = keyof typeof TABS;

export default function Page() {
  const [tab, setTab] = useState<Tab>("Before (A2UI v0.9)");
  const Provider = TABS[tab];

  return (
    <DemoFrame
      parentPath="/generative-ui/components/from-a2ui"
      subtitle="catalog: acme/flights"
    >
      <div className="flex h-full flex-col">
        <div className="flex flex-wrap gap-1 border-b border-slate-200 px-4 py-2 dark:border-slate-800">
          {(Object.keys(TABS) as Tab[]).map((t) => (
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
        <div key={tab} className="min-h-0 flex-1 p-4 [&>*]:h-full">
          <ErrorBox label={`The page's ${tab} provider and catalog`}>
            <Suspense fallback={<p className="text-sm text-slate-500">Loading…</p>}>
              <Provider>
                <AgentScope agentId="sample_agent">
                  <CopilotChat />
                </AgentScope>
              </Provider>
            </Suspense>
          </ErrorBox>
        </div>
      </div>
    </DemoFrame>
  );
}
