import { RouteNotes } from "@/components/route-notes";

import { REASONING_FINDINGS } from "@/app/generative-ui/reasoning/findings";

export default function Page() {
  return (
    <RouteNotes
      path="/custom-look-and-feel/reasoning-messages"
      what={
        <p>
          Every customisation level the page shows, one tab each: the default
          card, a custom header, custom content, a fully custom component, and
          the render-prop layout — all against a Deep Agent on a model that
          returns reasoning summaries.
        </p>
      }
      tryIt={{
        prompts: [
          "A bat and a ball cost 1.10 in total. The bat costs 1.00 more than the ball. How much is the ball? Then: how many primes are below 60?",
        ],
        expect:
          "A reasoning card per tab — 🧠/💡 header on Custom header, a yellow box on Render-prop layout. See the findings for what actually appears.",
      }}
      findings={[
        ...REASONING_FINDINGS,
        {
          title: "CustomHeader leaks a prop onto the DOM",
          tone: "warn",
          body: (
            <p>
              The page&apos;s own prop table lists <code>elapsedSeconds</code>,
              but its <code>CustomHeader</code> destructures only{" "}
              <code>isOpen</code>, <code>label</code>, <code>hasContent</code> and{" "}
              <code>isStreaming</code>, then spreads the rest onto a{" "}
              <code>&lt;button&gt;</code>. React logs &quot;does not recognize the{" "}
              <code>elapsedSeconds</code> prop on a DOM element&quot; on every
              reasoning message.
            </p>
          ),
        },
        {
          title: "The render-prop example does not compile",
          tone: "warn",
          body: (
            <p>
              <code>reasoningMessage: MyReasoningLayout</code> fails with TS2322: a
              plain function component lacks the <code>Header</code>,{" "}
              <code>Content</code> and <code>Toggle</code> statics the slot type
              requires. The page&apos;s &quot;Fully Custom&quot; snippet needs an{" "}
              <code>as unknown as typeof CopilotChatReasoningMessage</code> cast
              for the same reason; this one has none. It renders at runtime.
            </p>
          ),
        },
      ]}
      sources={[
        { title: "Custom header", file: "frontend/src/app/custom-look-and-feel/reasoning-messages/demo-chat/page.tsx", region: "custom-header" },
        { title: "Render-prop layout", file: "frontend/src/app/custom-look-and-feel/reasoning-messages/demo-chat/page.tsx", region: "render-prop" },
        { title: "The agent", file: "backend/src/reasoning.ts", region: "reasoning-agent" },
      ]}
    />
  );
}
