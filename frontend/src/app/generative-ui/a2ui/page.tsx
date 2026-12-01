import { RouteNotes } from "@/components/route-notes";

import { A2UI_TS_FINDING } from "./a2ui-findings";

export default function Page() {
  return (
    <RouteNotes
      path="/generative-ui/a2ui"
      what={
        <>
          <p>
            The overview has no demo of its own: it is the runtime switch (
            <code>a2ui: true</code> or <code>a2ui: &#123; injectA2UITool &#125;</code>
            ) and the three operations every surface is built from. Both
            approaches it links to are live:
          </p>
          <ul className="list-disc pl-5">
            <li>
              <a className="text-[var(--accent)] underline" href="/generative-ui/a2ui/dynamic-schema">
                Dynamic Schema A2UI
              </a>{" "}
              — on the main runtime, scoped with <code>agents: [&quot;a2ui_dynamic_agent&quot;]</code>.
            </li>
            <li>
              <a className="text-[var(--accent)] underline" href="/generative-ui/a2ui/fixed-schema">
                Fixed Schema A2UI
              </a>{" "}
              — on its own mount, because it needs the opposite{" "}
              <code>injectA2UITool</code>.
            </li>
          </ul>
        </>
      }
      findings={[
        A2UI_TS_FINDING,
        {
          title: "A third approach is listed with no page of its own",
          body: (
            <p>
              &quot;Fixed Schema (Streaming)&quot; links to the same{" "}
              <code>./fixed-schema</code> page as Fixed Schema, which never
              mentions streaming.
            </p>
          ),
        },
        {
          title: "a2ui is one object per runtime",
          body: (
            <p>
              Dynamic needs <code>injectA2UITool: true</code>, fixed needs{" "}
              <code>false</code>. The overview presents them as options of one
              runtime; serving both from one app needs two runtimes. This repo
              mounts the second at <code>/api/copilotkit-a2ui-fixed</code>.
            </p>
          ),
        },
      ]}
      sources={[{ title: "Main runtime features", file: "frontend/src/lib/intelligence-runtime.ts", region: "runtime-features" }]}
    />
  );
}
