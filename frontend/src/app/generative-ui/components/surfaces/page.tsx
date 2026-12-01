import { RouteNotes } from "@/components/route-notes";

import { COMPONENTS_SHARED_FINDINGS } from "../shared-findings";

export default function Page() {
  return (
    <RouteNotes
      path="/generative-ui/components/surfaces"
      what={
        <p>
          The page&apos;s <code>FeaturedProducts</code> target and its
          standalone <code>sidebar-notes</code> target beside a chat, under the
          page&apos;s &quot;When a component fails&quot; provider config.
        </p>
      }
      tryIt={{
        prompts: ["Show me three cheap running shoes in the featured products area"],
        expect:
          "Broken as printed: the featured target shows \"ReferenceError: ProductRow is not defined\" before any prompt; the agent has no product data to render.",
      }}
      findings={[
        {
          title: "The main snippet crashes as printed",
          tone: "warn",
          body: (
            <p>
              <code>FeaturedProducts</code> takes <code>products: Product[]</code>{" "}
              and renders <code>&lt;ProductRow products=&#123;products&#125; /&gt;</code>{" "}
              as its fallback. Neither <code>Product</code> nor{" "}
              <code>ProductRow</code> exists on any page: TS2304 twice, and at
              runtime <code>ReferenceError: ProductRow is not defined</code> the
              moment it mounts. Where <code>products</code> comes from is never
              shown either.
            </p>
          ),
        },
        {
          title: "\"One target for each item\" uses an undefined product",
          body: (
            <p>
              <code>product.id</code> / <code>product.name</code> with no{" "}
              <code>product</code> in scope (TS2304). Compiled only.
            </p>
          ),
        },
        {
          title: "Nothing to render into the targets",
          body: (
            <p>
              The catalog&apos;s ProductCard says to copy values &quot;from a
              product of a tool result&quot;. No page gives the agent a product
              tool; asked for shoes, the agent said it had no product data.
            </p>
          ),
        },
        ...COMPONENTS_SHARED_FINDINGS,
      ]}
      sources={[
        { title: "FeaturedProducts (verbatim)", file: "frontend/src/app/generative-ui/components/surfaces/demo-chat/featured.tsx", region: "featured-products" },
        { title: "Provider (the page's error-boundary config)", file: "frontend/src/app/generative-ui/components/surfaces/demo-chat/page.tsx", region: "provider" },
        { title: "One target for each item (compile only)", file: "frontend/src/app/generative-ui/components/surfaces/demo-chat/snippets.tsx", region: "one-target-per-item" },
      ]}
    />
  );
}
