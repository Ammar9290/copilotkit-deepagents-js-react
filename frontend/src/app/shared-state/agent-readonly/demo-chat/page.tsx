"use client";

/**
 * ADDED (whole file): the Deep Agents "Agent Read-Only Context" page prints no
 * code at all ("Not available for Langchain DeepAgents yet"). This demo follows
 * the page's prose only: `useAgentContext({ description, value })` with a
 * `userName`, and its "Try it" ("What is my name?").
 */

import { useState } from "react";
import { CopilotChat, useAgentContext } from "@copilotkit/react-core/v2";

import { DemoFrame } from "@/components/demo-frame";

//#region context
function UserContext() {
  const [userName, setUserName] = useState("Ada Lovelace"); // ADDED
  useAgentContext({ description: "The name of the logged-in user", value: userName }); // ADDED
  return (
    <label className="text-sm">
      userName:{" "}
      <input className="rounded border px-2 py-1" value={userName} onChange={(e) => setUserName(e.target.value)} />
    </label>
  );
}
//#endregion

export default function Page() {
  return (
    <DemoFrame parentPath="/shared-state/agent-readonly" subtitle="graph: sample_agent">
      <div className="grid h-full grid-cols-1 md:grid-cols-2">
        <div className="min-h-0 overflow-y-auto p-6">
          <UserContext />
        </div>
        <div className="min-h-0 border-t border-slate-200 md:border-l md:border-t-0 dark:border-slate-800">
          <CopilotChat agentId="sample_agent" className="h-full" />
        </div>
      </div>
    </DemoFrame>
  );
}
