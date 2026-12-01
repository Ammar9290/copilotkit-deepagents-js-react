"use client";

import { CopilotChat } from "@copilotkit/react-core/v2";
import { useState } from "react";

import { DemoFrame } from "@/components/demo-frame";

/**
 * https://docs.copilotkit.ai/deepagents/generative-ui/mcp-apps
 *
 * "No changes to your agent code or frontend are needed", says the page, and
 * none are made: a plain chat. The integration is server-side —
 * `MCPAppsMiddleware` on a `LangGraphAgent` in `lib/intelligence-runtime.ts`,
 * over the Quickstart's `sample_agent` graph, as the page's snippet registers.
 *
 * Two tabs, one variable:
 *
 *   Page's config  `url: "https://mcp.excalidraw.com"`, as printed. That URL
 *                  answers 308 → /mcp, the MCP client refuses the redirect,
 *                  and the agent runs with no MCP tools. Nothing in the browser
 *                  says so; the agent improvises with its own file tools.
 *   Corrected URL  The same config pointed at `/mcp`. Excalidraw's
 *                  `read_me` / `create_view` tools arrive and the app renders.
 */

const AGENTS = {
  page: { id: "mcp_apps_agent", label: "Page's config (mcp.excalidraw.com)" },
  fixed: { id: "mcp_apps_fixed_agent", label: "Corrected URL (/mcp)" },
} as const;

export default function Page() {
  const [which, setWhich] = useState<keyof typeof AGENTS>("page");
  const agentId = AGENTS[which].id;

  return (
    <DemoFrame
      parentPath="/generative-ui/mcp-apps"
      subtitle={`agent: ${agentId} → sample_agent + MCPAppsMiddleware(excalidraw)`}
    >
      <div className="flex h-full flex-col">
        <div className="flex gap-1 border-b border-slate-200 px-4 py-2 dark:border-slate-800">
          {(Object.keys(AGENTS) as (keyof typeof AGENTS)[]).map((k) => (
            <button
              key={k}
              onClick={() => setWhich(k)}
              className={`rounded-md px-3 py-1 text-sm ${
                which === k
                  ? "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900"
                  : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              }`}
            >
              {AGENTS[k].label}
            </button>
          ))}
        </div>
        <div key={which} className="min-h-0 flex-1">
          <CopilotChat agentId={agentId} className="h-full" />
        </div>
      </div>
    </DemoFrame>
  );
}
