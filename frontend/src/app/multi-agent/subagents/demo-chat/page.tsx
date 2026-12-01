"use client";

import { CopilotChat, UseAgentUpdate, useAgent } from "@copilotkit/react-core/v2";

import { DemoFrame } from "@/components/demo-frame";

import { type Delegation, DelegationLog } from "./delegation-log";

const AGENT_ID = "subagents_agent";

/**
 * https://docs.copilotkit.ai/deepagents/multi-agent/subagents
 *
 * The page's prose for the wiring, since its page.tsx is not printed:
 * "Subscribe with `useAgent({ updates: [UseAgentUpdate.OnStateChanged,
 * UseAgentUpdate.OnRunStatusChanged] })`, read `agent.state.delegations`, and
 * render one card per entry."
 *
 * The run-count readout is not the page's. The page warns that an
 * `operator.add`-style reducer doubles the log when a thread continues, while
 * its own backend uses exactly that reducer; the backend here follows the
 * backend. Send a second message in the same thread and compare the count to
 * the number of sub-agent calls actually made.
 */
export default function Page() {
  //#region use-agent
  const { agent } = useAgent({
    agentId: AGENT_ID,
    updates: [UseAgentUpdate.OnStateChanged, UseAgentUpdate.OnRunStatusChanged],
  });
  const delegations = ((agent.state as { delegations?: Delegation[] })?.delegations ?? []);
  //#endregion

  const ids = new Set(delegations.map((d) => d.id));

  return (
    <DemoFrame parentPath="/multi-agent/subagents" subtitle={`agent: ${AGENT_ID}`}>
      <div className="grid h-full grid-cols-1 md:grid-cols-[1fr_420px]">
        <div className="flex min-h-0 flex-col gap-2 p-4">
          <p data-testid="delegation-dupes" className="text-xs text-slate-500">
            entries: {delegations.length} · unique ids: {ids.size}
            {ids.size !== delegations.length && (
              <span className="ml-2 font-semibold text-rose-600">duplicated entries in state</span>
            )}
          </p>
          <div className="min-h-0 flex-1">
            <DelegationLog delegations={delegations} isRunning={agent.isRunning} />
          </div>
        </div>
        <div className="min-h-0 border-l border-slate-200 dark:border-slate-800">
          <CopilotChat agentId={AGENT_ID} className="h-full" />
        </div>
      </div>
    </DemoFrame>
  );
}
