"use client";

import { CopilotChat, CopilotKit } from "@copilotkit/react-core/v2";
import { useState } from "react";

import { DemoFrame } from "@/components/demo-frame";

import { openGenUiSandboxFunctions } from "./sandbox-functions";

/**
 * https://docs.copilotkit.ai/deepagents/generative-ui/open-generative-ui
 *
 * The page's two cells, each with its own `<CopilotKit>` as the page writes
 * them — the provider is where `openGenerativeUI` goes, so the app-wide one
 * cannot stand in. Both point at this repo's runtime, where
 * `openGenerativeUI: { agents: [...] }` lists both keys.
 *
 * Minimal: the page passes `designSkill: VISUALIZATION_DESIGN_SKILL`, which it
 * never defines. The provider's types say a default skill applies when
 * omitted, so it is omitted.
 *
 * Advanced: the page's snippet stops mid-JSX (`</CopilotKit>` with no closing
 * `);` or `}`) and then prints `sandbox-functions.ts` with no heading. Its
 * `Chat` and `./suggestions` are never shown.
 */

//#region minimal
function MinimalCell() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit" agent="open_gen_ui_agent" useSingleEndpoint={false}>
      <CopilotChat agentId="open_gen_ui_agent" className="h-full" />
    </CopilotKit>
  );
}
//#endregion

//#region advanced
function AdvancedCell() {
  return (
    // Pass the sandbox-function array on the `openGenerativeUI` provider prop.
    // The built-in `OpenGenerativeUIActivityRenderer` wires these as callable
    // remotes inside the agent-authored iframe.
    <CopilotKit
      runtimeUrl="/api/copilotkit"
      agent="open_gen_ui_advanced_agent"
      useSingleEndpoint={false}
      openGenerativeUI={{ sandboxFunctions: openGenUiSandboxFunctions }}
    >
      <CopilotChat agentId="open_gen_ui_advanced_agent" className="h-full" />
    </CopilotKit>
  );
}
//#endregion

const PROMPTS = {
  minimal: "build me a simple greeting card",
  advanced:
    "Build a small card with a button. When I press it, call notifyHost with the message \"hi\".", // CHANGED: doc's sandbox functions are now notifyHost only
};

export default function Page() {
  const [tab, setTab] = useState<"minimal" | "advanced">("minimal");

  return (
    <DemoFrame parentPath="/generative-ui/open-generative-ui" subtitle="agent: open_gen_ui_agent">
      <div className="flex h-full flex-col">
        <div className="flex flex-wrap items-center gap-1 border-b border-slate-200 px-4 py-2 dark:border-slate-800">
          {(["minimal", "advanced"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`rounded-md px-3 py-1 text-sm ${
                tab === t
                  ? "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900"
                  : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              }`}
            >
              {t === "minimal" ? "Minimal" : "Advanced (sandbox functions)"}
            </button>
          ))}
          <span className="ml-auto truncate text-xs text-slate-500">
            try: <code>{PROMPTS[tab]}</code>
          </span>
        </div>
        <div key={tab} className="min-h-0 flex-1">
          {tab === "minimal" ? <MinimalCell /> : <AdvancedCell />}
        </div>
      </div>
    </DemoFrame>
  );
}
