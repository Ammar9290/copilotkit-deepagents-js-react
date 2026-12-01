"use client";

import { CopilotChat } from "@copilotkit/react-core/v2";

import { DemoFrame } from "@/components/demo-frame";

const AGENT_ID = "a2ui_dynamic_agent";

/**
 * https://docs.copilotkit.ai/deepagents/generative-ui/a2ui/dynamic-schema
 *
 * Frontend: a plain chat. The page's provider snippet is
 * `<CopilotKit a2ui={{ catalog: myCatalog }}>` with `myCatalog` never defined,
 * linking to a catalog guide at a relative path that resolves outside the
 * Deep Agents docs. Omitting `catalog` falls back to the renderer's basic
 * catalog (per the provider's own type docs), which is what runs here — no
 * prop needed, since the app-wide provider already renders A2UI activity.
 *
 * Runtime: `a2ui: { agents: ["a2ui_dynamic_agent"], injectA2UITool: true }`
 * in `lib/intelligence-runtime.ts`. Agent: `backend/src/a2ui.ts`.
 */
export default function Page() {
  return (
    <DemoFrame
      parentPath="/generative-ui/a2ui/dynamic-schema"
      subtitle={`agent: ${AGENT_ID} · injectA2UITool: true`}
    >
      <CopilotChat agentId={AGENT_ID} className="h-full" />
    </DemoFrame>
  );
}
