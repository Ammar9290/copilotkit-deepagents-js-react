import { RouteNotes } from "@/components/route-notes";

export default function Page() {
  return (
    <RouteNotes
      path="/generative-ui/tool-based"
      what={
        <p>
          A Recharts bar chart registered with <code>useComponent</code> as{" "}
          <code>render_bar_chart</code>; the agent has no such tool and gets it
          forwarded by <code>copilotkitMiddleware</code>. Second tab: the
          page&apos;s headless section — the same registration painted by{" "}
          <code>CopilotChatToolCallsView</code> in a hand-rolled list.
        </p>
      }
      tryIt={{
        prompts: ["Chart the populations of the 4 largest US cities."],
        expect: "A titled bar chart with four bars appears inline, in both tabs.",
        fail: "Prose and no chart means the model never saw the tool — the middleware or the system prompt is missing.",
      }}
      findings={[
        {
          title: "Backend steps are Python only",
          tone: "warn",
          body: (
            <p>
              Both backend steps are <code>agent.py</code>:{" "}
              <code>create_deep_agent</code> with <code>CopilotKitMiddleware()</code>{" "}
              and a <code>SYSTEM_PROMPT</code>. The TypeScript translation —{" "}
              <code>copilotkitMiddleware</code> from{" "}
              <code>@copilotkit/sdk-js/langgraph</code> — is not named anywhere on
              the page. It works once written.
            </p>
          ),
        },
        {
          title: "barChartPropsSchema and BarChart are never shown",
          body: (
            <p>
              The printed <code>useComponent</code> call is the only code. The
              schema and the Recharts component are written here from the
              page&apos;s description of the tool.
            </p>
          ),
        },
      ]}
      sources={[
        { title: "useComponent", file: "frontend/src/app/generative-ui/tool-based/demo-chat/page.tsx", region: "use-component" },
        { title: "Headless rendering", file: "frontend/src/app/generative-ui/tool-based/demo-chat/page.tsx", region: "headless-tool-calls" },
        { title: "The agent (TypeScript, written by this repo)", file: "backend/src/toolBased.ts", region: "tool-based-agent" },
      ]}
    />
  );
}
