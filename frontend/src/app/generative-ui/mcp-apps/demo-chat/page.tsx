"use client";

import { CopilotChat } from "@copilotkit/react-core/v2";

import { DemoFrame } from "@/components/demo-frame";

/**
 * https://docs.copilotkit.ai/deepagents/generative-ui/mcp-apps
 *
 * "A plain `<CopilotChat />` is enough", says the page. The integration is
 * server-side: `mcpApps.servers` on the runtime in `lib/intelligence-runtime.ts`
 * (now `https://mcp.excalidraw.com/mcp`, so the old corrected-URL tab is gone),
 * bound to `mcp_apps_agent` over the Quickstart's `sample_agent` graph.
 */

const AGENT_ID = "mcp_apps_agent";

export default function Page() {
  return (
    <DemoFrame
      parentPath="/generative-ui/mcp-apps"
      subtitle={`agent: ${AGENT_ID} → sample_agent + mcpApps(excalidraw)`}
    >
      <CopilotChat agentId={AGENT_ID} className="h-full" />
    </DemoFrame>
  );
}
