import { RouteNotes } from "@/components/route-notes";

import { COMPONENTS_SHARED_FINDINGS } from "../shared-findings";

export default function Page() {
  return (
    <RouteNotes
      path="/generative-ui/components/standard-catalog"
      what={
        <p>
          Three tabs: <code>standardUI</code> as it is, the page&apos;s{" "}
          <code>omit([&quot;Map&quot;, &quot;Video&quot;, &quot;HtmlView&quot;])</code>{" "}
          copy, and its <code>overrides: &#123; Card: MyCard &#125;</code> copy —
          each verbatim, on the Quickstart&apos;s Deep Agent.
        </p>
      }
      tryIt={{
        prompts: ["Compare the Starter, Team, and Enterprise plans in a table"],
        expect: "standardUI tab: a real table surface with three plan rows (measured).",
      }}
      findings={[
        {
          title: "standardUI renders from a TypeScript Deep Agent",
          body: (
            <p>
              Measured on the first tab: a table surface with Plan / Price /
              Features columns. On the overrides tab the model answered with a
              markdown image tag (&quot;[Image blocked: Card]&quot;) instead of{" "}
              <code>render_ui</code> — run-to-run variance, not a config error.
            </p>
          ),
        },
        {
          title: "\"Add your own components\" uses undefined names",
          body: (
            <p>
              <code>ProductCard: &#123; component: ProductCard, props:
              productSchema &#125;</code> — neither is defined on the page
              (TS2304). Compiled only.
            </p>
          ),
        },
        ...COMPONENTS_SHARED_FINDINGS,
      ]}
      sources={[
        { title: "omit (verbatim)", file: "frontend/src/app/generative-ui/components/standard-catalog/demo-chat/omit.ts", region: "omit" },
        { title: "overrides (verbatim)", file: "frontend/src/app/generative-ui/components/standard-catalog/demo-chat/overrides.tsx", region: "overrides" },
        { title: "Add your own (compile only)", file: "frontend/src/app/generative-ui/components/standard-catalog/demo-chat/snippets.ts", region: "add-your-own" },
      ]}
    />
  );
}
