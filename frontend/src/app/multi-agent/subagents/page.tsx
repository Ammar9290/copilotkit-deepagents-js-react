import { RouteNotes } from "@/components/route-notes";

export default function Page() {
  return (
    <RouteNotes
      path="/multi-agent/subagents"
      what={
        <p>
          A supervisor delegating to research, writing and critique sub-agents,
          each wrapped as a tool that returns a <code>Command</code> appending to
          a <code>delegations</code> list in shared state. The page&apos;s{" "}
          <code>DelegationLog</code> renders it live from{" "}
          <code>useAgent(&#123; updates: [...] &#125;)</code>.
        </p>
      }
      tryIt={{
        prompts: ["Write a short paragraph about why octopuses are smart.", "(then, in the same thread) Now two sentences about wasps."],
        expect:
          "Three cards — researcher, writer, critic — appear while the supervisor runs. After the second message, compare the entry count with the unique-id count above the log.",
      }}
      findings={[
        {
          title: "The page's backend doubles the log, as its own callout warns",
          tone: "warn",
          body: (
            <p>
              The backend uses <code>Annotated[list, operator.add]</code>; a
              callout lower on the same page says exactly that reducer
              &quot;concatenates the entries the client just echoed&quot; and the
              log doubles. Measured with the client&apos;s echo: turn 1 leaves 3
              delegations with 3 unique ids; turn 2 leaves <strong>8 entries with
              5 unique ids</strong> — turn 1&apos;s three, twice. The page ships
              the bug it warns about.
            </p>
          ),
        },
        {
          title: "In TypeScript on zod 3, the reducer silently disappears",
          tone: "warn",
          body: (
            <p>
              langchain 1.6 honours a middleware field&apos;s reducer only for zod
              4 or a <code>ReducedValue</code> in a <code>StateSchema</code>. A zod
              3 <code>withLangGraph(...)</code> reducer — the documented zod-3 way —
              is dropped with no warning and the channel becomes last-write-wins:
              only the critique survived a three-sub-agent run. sdk-js still
              peer-requires zod 3, so this repo declares that one field with zod 4
              through a <code>zod4</code> alias.
            </p>
          ),
        },
        {
          title: "Python only, not a Deep Agent, and ignores Deep Agents' own sub-agents",
          tone: "warn",
          body: (
            <p>
              Every backend line is Python on <code>create_agent</code>.{" "}
              <code>createDeepAgent</code> has its own sub-agent mechanism (
              <code>subagents</code>, run through the built-in <code>task</code>{" "}
              tool), which this Deep Agents page never mentions.{" "}
              <code>HeaderForwardingMiddleware</code> is imported from a module the
              page never shows; its comment says it only forwards test-mock
              headers, so it is left out.
            </p>
          ),
        },
      ]}
      sources={[
        { title: "Shared state (zod 4 reducer)", file: "backend/src/subagents.ts", region: "subagents-state" },
        { title: "Delegation tools", file: "backend/src/subagents.ts", region: "subagents-tools" },
        { title: "Reading the log", file: "frontend/src/app/multi-agent/subagents/demo-chat/page.tsx", region: "use-agent" },
      ]}
    />
  );
}
