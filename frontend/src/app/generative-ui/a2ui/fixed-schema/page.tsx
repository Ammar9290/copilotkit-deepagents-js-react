import { RouteNotes } from "@/components/route-notes";

import { A2UI_TS_FINDING } from "../a2ui-findings";

export default function Page() {
  return (
    <RouteNotes
      path="/generative-ui/a2ui/fixed-schema"
      what={
        <p>
          What a TypeScript reader gets by following this page: its Python agent
          translated line for line, on the runtime the page prints in
          TypeScript (<code>a2ui: &#123; injectA2UITool: false &#125;</code>, on
          its own mount). Nothing is added to make it work, so it doesn&apos;t.
        </p>
      }
      tryIt={{
        prompts: ["Find me flights from SFO to JFK next Friday"],
        expect:
          "This page is broken as printed: the agent calls search_flights, then an error banner reads \"Cannot read properties of undefined (reading 'render')\". No cards.",
        fail: "Flight cards appearing would mean someone has supplied the A2UI helpers and schema the page leaves out.",
      }}
      findings={[
        {
          title: "There is no TypeScript way to build this agent",
          tone: "warn",
          body: (
            <>
              <p>
                Steps 2 and 3 are Python only and rest on{" "}
                <code>from copilotkit import a2ui</code> —{" "}
                <code>load_schema</code>, <code>create_surface</code>,{" "}
                <code>update_components</code>, <code>update_data_model</code>,{" "}
                <code>render</code>. <code>@copilotkit/sdk-js</code> 1.83.0
                exports none of them. Translated literally, the import fails twice:
                TS2305 at compile time, and at load time &quot;does not provide an
                export named &apos;a2ui&apos;&quot;.
              </p>
              <p className="mt-2">
                Measured: that load failure stops the LangGraph dev server from
                starting at all, so every other agent in the app goes down with
                it. To keep the other routes up, this repo reads <code>a2ui</code>{" "}
                off a namespace import and calls <code>load_schema</code> inside
                the tool instead of at module scope. Both are still undefined;
                the run ends in <code>RUN_ERROR</code> the moment the tool runs.
              </p>
            </>
          ),
        },
        {
          title: "flight_schema.json is never printed",
          tone: "warn",
          body: (
            <p>
              Step 1 names the file&apos;s path and the next steps load it, but the
              only part of it shown is one button. The file does not exist in this
              repo either.
            </p>
          ),
        },
        A2UI_TS_FINDING,
        {
          title: "No frontend is shown",
          body: (
            <p>
              The page covers the agent and the runtime only. The demo is a plain
              chat on a provider pointed at the fixed-schema mount.
            </p>
          ),
        },
      ]}
      sources={[
        { title: "The agent (literal translation, broken)", file: "backend/src/a2uiFixed.ts", region: "fixed-schema-agent" },
        { title: "Runtime mount (the page's TypeScript step)", file: "frontend/src/app/api/copilotkit-a2ui-fixed/[[...slug]]/route.ts", region: "fixed-schema-runtime" },
      ]}
    />
  );
}
