import { RouteNotes } from "@/components/route-notes";

import { A2UI_TS_FINDING } from "../a2ui-findings";

export default function Page() {
  return (
    <RouteNotes
      path="/generative-ui/a2ui/dynamic-schema"
      what={
        <p>
          A Deep Agent with <code>copilotkitMiddleware</code> and the page&apos;s
          system prompt, on a runtime with <code>injectA2UITool: true</code>. The
          middleware injects <code>generate_a2ui</code>; a secondary call writes a{" "}
          <code>render_a2ui</code> surface that streams in card by card.
        </p>
      }
      tryIt={{
        prompts: ["Show a KPI dashboard for an online store: revenue, orders, conversion rate."],
        expect:
          "A building skeleton, then a surface with a title and three metrics, then a one-sentence reply. Measured: 19 a2ui-surface activity snapshots from 'building' to painted.",
      }}
      findings={[
        A2UI_TS_FINDING,
        {
          title: "myCatalog is undefined and its guide link escapes the site",
          body: (
            <p>
              <code>&lt;CopilotKit a2ui=&#123;&#123; catalog: myCatalog &#125;&#125;&gt;</code>{" "}
              never defines <code>myCatalog</code>, and &quot;Bring Your Own
              Catalog&quot; links to{" "}
              <code>../../../../generative-ui/a2ui/dynamic-schema</code>, a
              relative path that climbs out of <code>/deepagents</code>. Omitting{" "}
              <code>catalog</code> falls back to the basic catalog, which is what
              runs here.
            </p>
          ),
        },
      ]}
      sources={[
        { title: "The agent", file: "backend/src/a2ui.ts", region: "dynamic-agent" },
        { title: "Runtime switch", file: "frontend/src/lib/intelligence-runtime.ts", region: "runtime-features" },
      ]}
    />
  );
}
