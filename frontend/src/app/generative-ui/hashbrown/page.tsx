import { RouteNotes } from "@/components/route-notes";

export default function Page() {
  return (
    <RouteNotes
      path="/generative-ui/hashbrown"
      what={
        <p>
          The page&apos;s three files verbatim on the versions it pins (
          <code>@hashbrownai/*</code> 0.5.0-beta.4): a UI kit of metric, pie
          chart, bar chart, deal card and Markdown, and an assistant-message slot
          that parses the streaming reply with <code>useJsonParser</code> and
          renders it with <code>kit.render</code>.
        </p>
      }
      tryIt={{
        prompts: ["Show me a Q4 sales summary dashboard."],
        expect: "Markdown headings, a metric, charts and deal cards filling in as the JSON streams.",
        fail: "An empty assistant turn means the reply did not match the kit schema — each component's fields must sit under props.",
      }}
      findings={[
        {
          title: "The agent is not on the page",
          tone: "warn",
          body: (
            <p>
              The renderer&apos;s header names{" "}
              <code>src/agents/byoc_hashbrown_agent.py</code> — a Python file, not
              shown. The page describes the envelope only. First attempt at a
              prompt from that description produced components without the{" "}
              <code>props</code> wrapper, which the parser rejects and renders as
              nothing; the page&apos;s example is what made it reliable.
            </p>
          ),
        },
        {
          title: "The chat names no agent",
          body: (
            <p>
              <code>chat.tsx</code>&apos;s <code>&lt;CopilotChat&gt;</code> has no{" "}
              <code>agentId</code>; it works only under the page&apos;s own{" "}
              <code>&lt;CopilotKit agent=…&gt;</code>. Dropped into an app whose
              provider names no agent, it resolves to <code>&quot;default&quot;</code>.
              This route keeps the page&apos;s nested provider for that reason.
            </p>
          ),
        },
      ]}
      sources={[
        { title: "page.tsx", file: "frontend/src/app/generative-ui/hashbrown/demo-chat/page.tsx", region: "page" },
        { title: "The UI kit", file: "frontend/src/app/generative-ui/hashbrown/demo-chat/hashbrown-renderer.tsx", region: "ui-kit" },
        { title: "The message renderer", file: "frontend/src/app/generative-ui/hashbrown/demo-chat/hashbrown-renderer.tsx", region: "render-message" },
        { title: "The agent", file: "backend/src/declarative.ts", region: "hashbrown-agent" },
      ]}
    />
  );
}
