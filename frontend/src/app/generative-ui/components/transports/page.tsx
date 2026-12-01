import { RouteNotes } from "@/components/route-notes";

import { COMPONENTS_SHARED_FINDINGS } from "../shared-findings";

export default function Page() {
  return (
    <RouteNotes
      path="/generative-ui/components/transports"
      what={
        <p>
          The page&apos;s three provider configs: the tool transport (default),{" "}
          <code>transport: &quot;markdown&quot;</code>, and{" "}
          <code>agentIds: [&quot;shop&quot;]</code> — on the Quickstart&apos;s
          Deep Agent.
        </p>
      }
      tryIt={{
        prompts: ["Compare the Starter, Team, and Enterprise plans in a table"],
        expect:
          "Markdown tab: a rendered surface (measured). agentIds tab: plain text, because no agent here is called \"shop\". Tool tab: a surface or a plain markdown table, depending on the run.",
      }}
      findings={[
        {
          title: "Both transports reach a TypeScript Deep Agent",
          body: (
            <p>
              Measured: the markdown tab rendered a surface, and{" "}
              <code>agentIds: [&quot;shop&quot;]</code> kept UI away from this
              agent exactly as described. On the tool tab, this run answered with
              a markdown table instead of calling <code>render_ui</code>.
            </p>
          ),
        },
        {
          title: "The runtime snippet's agent is undefined",
          body: (
            <p>
              <code>agents: &#123; default: agent &#125;</code> with no{" "}
              <code>agent</code> (TS2304). Compiled only — applied to this
              harness, <code>generativeUI: true</code> would hand every agent the
              tool.
            </p>
          ),
        },
        ...COMPONENTS_SHARED_FINDINGS,
      ]}
      sources={[
        { title: "Provider configs (verbatim)", file: "frontend/src/app/generative-ui/components/transports/demo-chat/page.tsx", region: "markdown" },
        { title: "Runtime option (compile only)", file: "frontend/src/app/generative-ui/components/transports/demo-chat/snippets.ts", region: "runtime-option" },
      ]}
    />
  );
}
