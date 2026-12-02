"use client";

import { CopilotChat } from "@copilotkit/react-core/v2";

import { AgentScope } from "@/components/agent-scope";
import { DemoFrame } from "@/components/demo-frame";

import { YourMainContent } from "../_shared/your-main-content";

/**
 * https://docs.copilotkit.ai/deepagents/human-in-the-loop/index
 *
 * The page's three steps: `hitl_name_agent` (backend/src/hitlAgentName.ts)
 * calls `interrupt()` from a `beforeModel` middleware hook to ask for a name,
 * and `YourMainContent` (../_shared/your-main-content.tsx) answers it with
 * `useInterrupt`.
 *
 * The page no longer prints the Pattern 1 `useHumanInTheLoop` sample, so the
 * harness no longer runs it.
 *
 * ADDED: harness glue. The page's `useInterrupt` passes no `agentId` ("When
 * your app already selects an agent in its CopilotKit provider, useInterrupt
 * uses that agent"), so `AgentScope` selects it, and a `CopilotChat` shows
 * the run and the interrupt.
 */

const AGENT_ID = "hitl_name_agent";

export default function Page() {
  return (
    <DemoFrame parentPath="/human-in-the-loop" subtitle={`agent: ${AGENT_ID}`}>
      <AgentScope agentId={AGENT_ID}>
        <YourMainContent />
        <CopilotChat agentId={AGENT_ID} className="h-full" />
      </AgentScope>
    </DemoFrame>
  );
}
