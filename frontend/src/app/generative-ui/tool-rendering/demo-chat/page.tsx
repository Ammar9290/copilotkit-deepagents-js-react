"use client";

import { CopilotChat, CopilotKit } from "@copilotkit/react-core/v2";

import { DemoFrame } from "@/components/demo-frame";

import { ToolRenderers } from "./tool-renderers";

const AGENT_ID = "tool_rendering_agent";

/**
 * https://docs.copilotkit.ai/deepagents/generative-ui/tool-rendering
 * — `app/page.tsx`, verbatim (2026-12-02) inside the harness frame.
 *
 * The page registers `get_weather` and `search_flights` renderers. The Deep
 * Agents backend on the page defines only `get_weather`, so the flight card
 * never renders here.
 */
//#region page
function DocPage() {
  return (
    // Use the agent name you registered on CopilotRuntime
    // CHANGED: agent "default" -> this harness's key; ADDED: useSingleEndpoint={false} (REST mount)
    <CopilotKit runtimeUrl="/api/copilotkit" agent={AGENT_ID} useSingleEndpoint={false}>
      <ToolRenderers />
      <CopilotChat agentId={AGENT_ID} className="h-full" />
    </CopilotKit>
  );
}
//#endregion

export default function Page() {
  return (
    <DemoFrame
      parentPath="/generative-ui/tool-rendering"
      subtitle={`graph: ${AGENT_ID}`}
    >
      <DocPage />
    </DemoFrame>
  );
}
