import { RouteNotes } from "@/components/route-notes";

export default function Page() {
  return (
    <RouteNotes
      path="/human-in-the-loop/useInterrupt"
      what={
        <p>
          The page&apos;s two steps, verbatim: a Deep Agent whose{" "}
          <code>beforeModel</code> middleware hook calls{" "}
          <code>interrupt(&quot;Before we start, what would you like to call me?&quot;)</code>,
          and a <code>useInterrupt</code> form that resolves it with a name. The
          name is kept in state as <code>agentName</code> and exposed to the model.
        </p>
      }
      tryIt={{
        prompts: ["Hi! What is your name?"],
        expect: "The question appears in the chat with a text field; submitting a name resumes the run and the agent uses that name.",
      }}
      findings={[
        {
          title: "Undefined helpers",
          body: (
            <p>
              <code>AskCard</code>, <code>ApproveCard</code>,{" "}
              <code>RequestAccessCard</code> and <code>lookupUserDepartment</code>{" "}
              are used in the later snippets and never shown.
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
