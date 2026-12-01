import { RouteNotes } from "@/components/route-notes";

export default function Page() {
  return (
    <RouteNotes
      path="/human-in-the-loop"
      what={
        <p>
          The Overview&apos;s two pause patterns with one shared picker card.
          Pattern 1 is the page&apos;s <code>useHumanInTheLoop</code> block
          verbatim: the LLM chooses to call <code>book_call</code>, a frontend
          tool. Pattern 2 is <code>useInterrupt</code> against a graph whose{" "}
          <code>schedule_meeting</code> tool calls <code>interrupt()</code>.
        </p>
      }
      tryIt={{
        prompts: ["Please book an intro call with the sales team to discuss pricing."],
        expect:
          "A picker with four slots. Picking one shows 'Booked: …' and the agent confirms the time — in both tabs.",
      }}
      findings={[
        {
          title: "Pattern 1 has no backend on the page",
          body: (
            <p>
              Its source says <em>setup skipped: human-in-the-loop-setup is not
              bundled for deepagents</em>. The frontend tool only reaches the
              model through <code>copilotkitMiddleware</code>; <code>hitl_agent</code>{" "}
              is that plus a scheduling prompt.
            </p>
          ),
        },
        {
          title: "TimePickerCard is imported and never shown",
          body: (
            <p>
              The card is the whole UI of the pattern. It is written here to the
              props both snippets pass and the resolve payload the backend reads.
            </p>
          ),
        },
        {
          title: "Inspector callout points at the wrong tab for Pattern 2",
          body: (
            <p>
              &quot;See this in Inspector&quot; says your tool is under Frontend
              Tools. That is true for Pattern 1 only; Pattern 2 has no frontend
              tool.
            </p>
          ),
        },
      ]}
      sources={[
        { title: "Pattern 1: useHumanInTheLoop", file: "frontend/src/app/human-in-the-loop/demo-chat/page.tsx", region: "use-human-in-the-loop" },
        { title: "Pattern 1 agent", file: "backend/src/hitl.ts", region: "hitl-agent" },
        { title: "Pattern 2 agent", file: "backend/src/hitl.ts", region: "schedule-meeting-tool" },
      ]}
    />
  );
}
