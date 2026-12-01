import { RouteNotes } from "@/components/route-notes";

import { COMPONENTS_SHARED_FINDINGS } from "../shared-findings";

export default function Page() {
  return (
    <RouteNotes
      path="/generative-ui/components/catalogs"
      what={
        <p>
          The page&apos;s <code>shopUI</code> catalog — ProductGrid and
          ProductCard, verbatim — given to the provider, on the Quickstart&apos;s
          Deep Agent. The page&apos;s other snippets are compiled but not run.
        </p>
      }
      tryIt={{
        prompts: ["Show me three running shoes as product cards in a grid"],
        expect: "Measured: an empty assistant turn — no cards, no text, no error.",
      }}
      findings={[
        {
          title: "The catalog compiles; the agent rendered nothing",
          tone: "warn",
          body: (
            <p>
              <code>catalog.tsx</code> type-checks and mounts as printed. Asked
              for product cards, the Deep Agent returned an empty turn. The
              ProductCard description tells the model to copy values &quot;from a
              product of a tool result&quot;, and no page provides one.
            </p>
          ),
        },
        {
          title: "The other snippets use undefined names",
          body: (
            <p>
              <code>extends: [standardUI, cartUI]</code> and{" "}
              <code>Hero</code> (TS2304 ×2), <code>fs.writeFileSync</code> with no
              import (TS2304), and <code>component: Panel</code> (TS2304). The
              typing example&apos;s <code>props.color</code> is the type error the
              page means to show. All pinned in <code>snippets.tsx</code>.
            </p>
          ),
        },
        ...COMPONENTS_SHARED_FINDINGS,
      ]}
      sources={[
        { title: "catalog.tsx (verbatim)", file: "frontend/src/app/generative-ui/components/catalogs/demo-chat/catalog.tsx", region: "catalog" },
        { title: "Combine catalogs (compile only)", file: "frontend/src/app/generative-ui/components/catalogs/demo-chat/snippets.tsx", region: "combine-catalogs" },
        { title: "Export the catalog (compile only)", file: "frontend/src/app/generative-ui/components/catalogs/demo-chat/snippets.tsx", region: "export-catalog" },
      ]}
    />
  );
}
