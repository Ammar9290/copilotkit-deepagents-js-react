"use client";

import { CopilotChat, useAgent, useCopilotKit } from "@copilotkit/react-core/v2";

import { DemoFrame } from "@/components/demo-frame";

//#region read-write
function YourMainContent() {
  const { agent } = useAgent({
    agentId: "shared_state_overview_agent", // CHANGED: doc "sample_agent"; this route's own graph
  });

  const language = (agent.state.language as string) ?? "english";

  const toggleLanguage = () => {
    agent.setState({ language: language === "english" ? "spanish" : "english" });
  };

  return (
    // style excluded for brevity
    <div>
      <h1>Your main content</h1>
      <p>Language: {language}</p>
      <button onClick={toggleLanguage}>Toggle Language</button>
      <RunWithHint />
    </div>
  );
}
//#endregion

//#region run-agent
// ADDED: wrapper component; the doc prints this block bare, with `newLanguage` undefined.
function RunWithHint() {
  const { agent } = useAgent({ agentId: "shared_state_overview_agent" }); // ADDED
  const newLanguage = "spanish"; // ADDED: doc never defines newLanguage
  const run = async () => { // ADDED
const { copilotkit } = useCopilotKit();

agent.setState({ language: newLanguage });
agent.addMessage({
  id: crypto.randomUUID(),
  role: "user",
  content: `the language has been updated to ${newLanguage}`,
});
await copilotkit.runAgent({ agent });
  }; // ADDED
  return <button onClick={run}>Set Spanish and run</button>; // ADDED
}
//#endregion

export default function Page() {
  return (
    <DemoFrame parentPath="/shared-state" subtitle="graph: shared_state_overview_agent">
      <div className="grid h-full grid-cols-1 md:grid-cols-2">
        <div className="min-h-0 overflow-y-auto p-6 [&_button]:mr-2 [&_button]:mt-3 [&_button]:rounded [&_button]:border [&_button]:px-3 [&_button]:py-1">
          <YourMainContent />
        </div>
        <div className="min-h-0 border-t border-slate-200 md:border-l md:border-t-0 dark:border-slate-800">
          <CopilotChat agentId="shared_state_overview_agent" className="h-full" />
        </div>
      </div>
    </DemoFrame>
  );
}
