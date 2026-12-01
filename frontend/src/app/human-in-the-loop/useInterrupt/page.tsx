import { RouteNotes } from "@/components/route-notes";

export default function Page() {
  return (
    <RouteNotes
      path="/human-in-the-loop/useInterrupt"
      what={
        <p>
          The page&apos;s <code>useInterrupt</code> render prop, verbatim, against
          a Deep Agent whose <code>schedule_meeting</code> tool calls{" "}
          <code>interrupt(&#123; topic, attendee, slots &#125;)</code>. The run
          freezes until the picker resolves, then resumes with the choice as the
          interrupt&apos;s return value.
        </p>
      }
      tryIt={{
        prompts: ["Book an intro call with the sales team to discuss pricing."],
        expect: "The picker appears in the chat; picking 'Tomorrow 10:00 AM' resumes the run and the agent confirms that time.",
      }}
      findings={[
        {
          title: "The backend is Python, and not a Deep Agent",
          tone: "warn",
          body: (
            <p>
              The only backend is <code>src/agents/interrupt_agent.py</code>,
              built with <code>langchain.agents.create_agent</code> — not{" "}
              <code>create_deep_agent</code>, on the Deep Agents docs. The
              TypeScript translation (with <code>interrupt</code> from{" "}
              <code>@langchain/langgraph</code> inside a <code>tool()</code>) works
              once written; it is in <code>backend/src/hitl.ts</code>.
            </p>
          ),
        },
        {
          title: "The enabled example reads .type off a string",
          tone: "warn",
          body: (
            <p>
              The page&apos;s own main example says &quot;the AG-UI adapter
              JSON-stringifies interrupt values, so parse when needed&quot; —
              measured: the <code>on_interrupt</code> event&apos;s value arrives as
              a JSON string. Its multi-interrupt section then gates on{" "}
              <code>enabled: (event) =&gt; event.value.type === &quot;ask&quot;</code>{" "}
              with no parse. On a string, <code>.type</code> is{" "}
              <code>undefined</code>, so neither predicate ever enables.
            </p>
          ),
        },
        {
          title: "Undefined helpers",
          body: (
            <p>
              <code>TimePickerCard</code>, <code>generateFallbackSlots</code>,{" "}
              <code>useGenUiInterruptSuggestions</code>, <code>AskCard</code>,{" "}
              <code>ApproveCard</code>, <code>RequestAccessCard</code> and{" "}
              <code>lookupUserDepartment</code> are all used and never shown.
            </p>
          ),
        },
      ]}
      sources={[
        { title: "useInterrupt", file: "frontend/src/app/human-in-the-loop/useInterrupt/demo-chat/page.tsx", region: "use-interrupt" },
        { title: "The agent (TypeScript translation)", file: "backend/src/hitl.ts", region: "schedule-meeting-tool" },
      ]}
    />
  );
}
