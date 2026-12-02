import { RouteNotes } from "@/components/route-notes";

export default function Page() {
  return (
    <RouteNotes
      path="/human-in-the-loop"
      what={
        <p>
          The Overview&apos;s steps, verbatim: a Deep Agent whose{" "}
          <code>beforeModel</code> middleware hook calls <code>interrupt()</code>{" "}
          to ask for a name, and a <code>useInterrupt</code> form that resolves
          it. The page no longer prints the <code>useHumanInTheLoop</code>{" "}
          (Pattern 1) sample.
        </p>
      }
      tryIt={{
        prompts: ["Hi! What is your name?"],
        expect:
          "The question appears in the chat with a text field; submitting a name resumes the run and the agent uses that name.",
      }}
      findings={[
        {
          title: "Inspector callout points at Frontend Tools",
          body: (
            <p>
              &quot;See this in Inspector&quot; says your tool is under Frontend
              Tools. The only code on the page is an interrupt, which has no
              frontend tool.
            </p>
          ),
        },
      ]}
      sources={[
        { title: "useInterrupt", file: "frontend/src/app/human-in-the-loop/_shared/your-main-content.tsx", region: "your-main-content" },
        { title: "The agent", file: "backend/src/hitlAgentName.ts", region: "agent-name-middleware" },
      ]}
    />
  );
}
