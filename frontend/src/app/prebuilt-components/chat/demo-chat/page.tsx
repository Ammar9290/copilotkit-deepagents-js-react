"use client";

import { CopilotChat, useConfigureSuggestions } from "@copilotkit/react-core/v2";

import { DemoFrame } from "@/components/demo-frame";

const AGENT_ID = "sample_agent";

/**
 * https://docs.copilotkit.ai/deepagents/prebuilt-components/chat — "Code example"
 *
 * The page's `Chat` component, with two substitutions it forces:
 *
 * - `agentId="agentic_chat"` → `sample_agent`. `agentic_chat` is a slug from
 *   CopilotKit's shared demo gallery; no Deep Agents setup on any page
 *   registers it.
 * - `useAgenticChatSuggestions()` is called but never defined or imported.
 *   `useConfigureSuggestions` — the public hook the HITL Overview uses for the
 *   same job — stands in for it.
 *
 * The provider is the app-wide `<CopilotKit>` in `components/providers.tsx`
 * rather than the page's `<CopilotKit agent="agentic_chat">`.
 */

//#region chat
function useAgenticChatSuggestions() {
  useConfigureSuggestions({
    suggestions: [
      { title: "Weather check", message: "What's the weather in Lisbon?" },
      { title: "Explain", message: "In one paragraph, what is a deep agent?" },
    ],
    available: "always",
  });
}

function Chat() {
  useAgenticChatSuggestions();
  return <CopilotChat agentId={AGENT_ID} />;
}
//#endregion

export default function Page() {
  return (
    <DemoFrame parentPath="/prebuilt-components/chat" subtitle={`agent: ${AGENT_ID}`}>
      <div className="h-full">
        <Chat />
      </div>
    </DemoFrame>
  );
}
