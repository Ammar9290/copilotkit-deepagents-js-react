import { RouteNotes } from "@/components/route-notes";

import { COMPONENTS_SHARED_FINDINGS } from "../shared-findings";

export default function Page() {
  return (
    <RouteNotes
      path="/generative-ui/components/markdown-mode"
      what={
        <p>
          The markdown transport, verbatim, and the page&apos;s{" "}
          <code>sendContext: false</code> variant — on the Quickstart&apos;s Deep
          Agent, which the page does not cover (it names the built-in agent and
          LangGraph Python only).
        </p>
      }
      tryIt={{
        prompts: ["Give me a plan estimate I can play with: a seat slider and the monthly price"],
        expect:
          "Varies run to run (1 of 4 measured runs fully worked): a live seat slider and total — or a partial surface, an invalid-props error, or nothing at all. sendContext: false: nothing renders.",
      }}
      findings={[
        {
          title: "Works one time in four; fails three different ways",
          tone: "warn",
          body: (
            <>
              <p>
                Four runs of the same prompt on the same config:
              </p>
              <ul className="mt-1 list-disc pl-5">
                <li>
                  <strong>Worked:</strong> a seat slider, &quot;US$29.00&quot;, and a
                  live &quot;Total: US$290.00&quot; computed with <code>calc</code>.
                </li>
                <li>
                  <strong>Invalid props:</strong> &quot;Couldn&apos;t display this
                  part: invalid props (text: Invalid input)&quot;, then &quot;Part
                  of this UI couldn&apos;t be shown.&quot;
                </li>
                <li>
                  <strong>Partial:</strong> the price rendered as{" "}
                  <code>$145&#125;</code>, the rest replaced by &quot;Part of this
                  UI couldn&apos;t be shown&quot;, no slider.
                </li>
                <li>
                  <strong>Silent drop:</strong> the model escaped every quote (
                  <code>&#123;\&quot;version\&quot;:…</code>), so no line was valid
                  JSON — and the block vanished with no error and no fallback text,
                  unlike the partial failures. It also used inline children without
                  ids and an invented <code>updatePrice</code> function.
                </li>
              </ul>
              <p className="mt-2">
                The transport itself works; the model&apos;s output is unreliable
                under the guide it is given, and a block that cannot be parsed
                fails silently.
              </p>
            </>
          ),
        },
        {
          title: "No guidance for a TypeScript agent",
          tone: "warn",
          body: (
            <p>
              The page covers the built-in agent, LangGraph Python, and &quot;any
              other agent needs one thing: put the run&apos;s context entries
              into its system prompt&quot;. It does not say whether the TS{" "}
              <code>copilotkitMiddleware</code> does that. Measured: enough reaches
              the model to attempt a block.
            </p>
          ),
        },
        {
          title: "sendContext: false has a Python-only backend half",
          body: (
            <p>
              The page&apos;s reader for <code>forwardedProps.copilotkit.ui</code>{" "}
              is Python. With no TypeScript counterpart, nothing renders on that
              tab — and the agent still claimed it had built the UI.
            </p>
          ),
        },
        ...COMPONENTS_SHARED_FINDINGS,
      ]}
      sources={[
        { title: "Markdown transport (verbatim)", file: "frontend/src/app/generative-ui/components/markdown-mode/demo-chat/page.tsx", region: "markdown" },
        { title: "sendContext: false (verbatim)", file: "frontend/src/app/generative-ui/components/markdown-mode/demo-chat/page.tsx", region: "send-context-false" },
      ]}
    />
  );
}
