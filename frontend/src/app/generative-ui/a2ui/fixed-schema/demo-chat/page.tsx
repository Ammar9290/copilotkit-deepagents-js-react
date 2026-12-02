"use client";

import { CopilotChat, CopilotKit } from "@copilotkit/react-core/v2";

import { DemoFrame } from "@/components/demo-frame";

const AGENT_ID = "a2ui-fixed-schema"; // CHANGED: runtime key from the page's runtime snippet

/**
 * https://docs.copilotkit.ai/deepagents/generative-ui/a2ui/fixed-schema
 *
 * A nested provider pointed at `/api/copilotkit-a2ui-fixed`, the mount with
 * `a2ui: { injectA2UITool: false }` the page's TypeScript step prescribes. It
 * has to be its own runtime: Dynamic Schema on the main mount needs the
 * opposite setting, and `a2ui` is one object per runtime.
 *
 * The page shows no frontend for this approach at all. Button clicks
 * (`book_flight`) are "forwarded to the agent" per the page; handling them is
 * deferred to an Advanced page outside this repo's scope.
 */
export default function Page() {
  return (
    <DemoFrame
      parentPath="/generative-ui/a2ui/fixed-schema"
      subtitle={`agent: ${AGENT_ID} · injectA2UITool: false`}
    >
      <CopilotKit runtimeUrl="/api/copilotkit-a2ui-fixed" useSingleEndpoint={false}>
        <CopilotChat agentId={AGENT_ID} className="h-full" />
      </CopilotKit>
    </DemoFrame>
  );
}
