"use client";

import { CopilotChat, useAgent } from "@copilotkit/react-core/v2";

import { DemoFrame } from "@/components/demo-frame";

const AGENT_ID = "state_rendering_agent";

//#region searches-panel
/**
 * https://docs.copilotkit.ai/deepagents/generative-ui/state-rendering
 * — `ui/app/page.tsx`, verbatim (2026-12-02).
 */
function YourMainContent() {
  const { agent } = useAgent({
    agentId: AGENT_ID, // CHANGED: page's "sample_agent" -> this harness's graph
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
    </div>
  );
}
//#endregion

//#region chat-children
/** The page's `<CopilotChat messageView={{ children }}>` snippet, verbatim. */
function Chat() {
  // ADDED: the snippet reads `state` without defining it.
  const { agent } = useAgent({ agentId: AGENT_ID });
  const state = agent.state as { searches?: { query: string; done: boolean }[] };

  return (
    <CopilotChat
      agentId={AGENT_ID} // CHANGED: page's "sample_agent"
      className="h-full" // ADDED: layout
      messageView={{
        children: ({ messageElements, interruptElement }) => (
          <div>
            {messageElements}
            {state.searches?.map((search, index) => (
              <div key={index}>{search.done ? "✅" : "❌"} {search.query}</div>
            ))}
            {interruptElement}
          </div>
        ),
      }}
    />
  );
}
//#endregion

export default function Page() {
  return (
    <DemoFrame
      parentPath="/generative-ui/state-rendering"
      subtitle={`graph: ${AGENT_ID}`}
    >
      <div className="grid h-full grid-cols-1 md:grid-cols-2">
        <YourMainContent />
        <div className="min-h-0 border-t border-slate-200 md:border-l md:border-t-0 dark:border-slate-800">
          <Chat />
        </div>
      </div>
    </DemoFrame>
  );
}
