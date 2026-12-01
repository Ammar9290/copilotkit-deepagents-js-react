import { RouteNotes } from "@/components/route-notes";

export default function Page() {
  return (
    <RouteNotes
      path="/prebuilt-components/chat"
      what={
        <p>
          The base chat surface with nothing docked or floating: it fills its
          container. The page&apos;s <code>Chat</code> component, against the
          Quickstart&apos;s agent, with the suggestion pills it registers.
        </p>
      }
      tryIt={{
        prompts: ["What's the weather in Lisbon?"],
        expect: "A streamed reply saying Lisbon is sunny, with two suggestion pills under the welcome screen.",
        fail: "An error banner — the agent server on :8125 is down or the agent id is not registered.",
      }}
      findings={[
        {
          title: "The agent slug is from another demo set",
          tone: "warn",
          body: (
            <p>
              Both snippets name <code>agentic_chat</code>, a slug from
              CopilotKit&apos;s shared demo gallery. Nothing in the Deep Agents
              Quickstart registers it; copied as printed, the chat errors on the
              first message. This route uses <code>sample_agent</code>.
            </p>
          ),
        },
        {
          title: "useAgenticChatSuggestions is never defined",
          body: (
            <p>
              The code example calls it and nothing on the page defines or
              imports it. <code>useConfigureSuggestions</code> — the public hook
              the HITL Overview uses for the same job — stands in.
            </p>
          ),
        },
        {
          title: "Provider spelling disagrees with the Quickstart",
          body: (
            <p>
              This page wraps the app in <code>&lt;CopilotKit agent=…&gt;</code>.
              The Quickstart was changed in this sync to{" "}
              <code>&lt;CopilotKitProvider agentId=…&gt;</code>. Both exist; the
              docs now teach one on the Quickstart and the other on every
              prebuilt page, without saying why. This harness stays on{" "}
              <code>&lt;CopilotKit&gt;</code> because State streaming needs the
              listeners only it mounts.
            </p>
          ),
        },
      ]}
      sources={[
        { title: "The demo", file: "frontend/src/app/prebuilt-components/chat/demo-chat/page.tsx", region: "chat" },
      ]}
    />
  );
}
