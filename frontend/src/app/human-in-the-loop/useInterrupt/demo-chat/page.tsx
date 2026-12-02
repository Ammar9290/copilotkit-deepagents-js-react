"use client";

import { CopilotChat } from "@copilotkit/react-core/v2";

import { AgentScope } from "@/components/agent-scope";
import { DemoFrame } from "@/components/demo-frame";

import { YourMainContent } from "../../_shared/your-main-content";

/**
 * https://docs.copilotkit.ai/deepagents/human-in-the-loop/useInterrupt
 *
 * The page's backend and frontend steps, the same ones the HITL Overview
 * prints: `hitl_name_agent` (backend/src/hitlAgentName.ts) asks for a name
 * with `interrupt()` in a `beforeModel` hook, and `YourMainContent`
 * (../../_shared/your-main-content.tsx) answers it with `useInterrupt`.
 * The page's other snippets are in ./snippets.tsx, for the compiler only.
 *
 * The page no longer prints the `schedule_meeting` tool or the
 * `gen-ui-interrupt` chat, so the harness no longer runs them here.
 *
 * ADDED: harness glue. `useInterrupt` passes no `agentId`, so `AgentScope`
 * selects the agent, and a `CopilotChat` shows the run and the interrupt.
 */

const AGENT_ID = "hitl_name_agent";

export default function Page() {
  return (
    <DemoFrame parentPath="/human-in-the-loop/useInterrupt" subtitle={`agent: ${AGENT_ID}`}>
      <AgentScope agentId={AGENT_ID}>
        <YourMainContent />
        <CopilotChat agentId={AGENT_ID} className="h-full" />
      </AgentScope>
    </DemoFrame>
  );
}
