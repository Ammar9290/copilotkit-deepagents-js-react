import { RouteNotes } from "@/components/route-notes";

import { COMPONENTS_SHARED_FINDINGS } from "../shared-findings";

export default function Page() {
  return (
    <RouteNotes
      path="/generative-ui/components/state-and-actions"
      what={
        <p>
          The page&apos;s one complete catalog — <code>addToCart</code> declared
          as a function and ProductCard with an <code>onAddToCart</code> event —
          on the Quickstart&apos;s Deep Agent. The handler (
          <code>CartActions</code>) is not mounted: it needs a <code>Cart</code>{" "}
          the page never defines.
        </p>
      }
      tryIt={{
        prompts: ["Show a product card for the Trail Runner shoe, product id tr-1"],
        expect:
          "A ProductCard with an Add to cart button. Pressing it shows the page's error path: \"addToCart is declared, but no useGenerativeUIFunction handler is mounted for it\" (measured).",
      }}
      findings={[
        {
          title: "The page declares shopUI twice",
          tone: "warn",
          body: (
            <p>
              &quot;Show live app state&quot; and &quot;Run your code on a
              click&quot; both put <code>export const shopUI</code> in{" "}
              <code>app/catalog.tsx</code>, with different contents. They cannot
              share a file, and the page never shows them merged. The state
              version also uses <code>ProductCard</code> before any snippet
              defines it (TS2304).
            </p>
          ),
        },
        {
          title: "Cart is never defined",
          tone: "warn",
          body: (
            <p>
              <code>CartState</code> and <code>CartActions</code> take{" "}
              <code>&#123; cart: Cart &#125;</code> and call{" "}
              <code>cart.addItem</code>; there is no <code>Cart</code> on the page
              (TS2304). So the &quot;run your code on a click&quot; handler cannot
              be mounted from the page alone.
            </p>
          ),
        },
        {
          title: "Fragments, not files",
          body: (
            <p>
              The &quot;Who may call&quot;, &quot;Send a click&quot; and
              &quot;Keep what the user types&quot; snippets are bare object
              properties. <code>CheckoutForm</code> is typed against a{" "}
              <code>shopUI</code> that has no such component (TS2344).
            </p>
          ),
        },
        {
          title: "What does work",
          body: (
            <p>
              The functions catalog and its ProductCard render from a TypeScript
              Deep Agent, and the event&apos;s error result reaches the card as
              the page describes.
            </p>
          ),
        },
        ...COMPONENTS_SHARED_FINDINGS,
      ]}
      sources={[
        { title: "Functions catalog (verbatim)", file: "frontend/src/app/generative-ui/components/state-and-actions/demo-chat/catalog.tsx", region: "functions-catalog" },
        { title: "ProductCard (verbatim)", file: "frontend/src/app/generative-ui/components/state-and-actions/demo-chat/catalog.tsx", region: "product-card" },
        { title: "Live-state catalog (compile only)", file: "frontend/src/app/generative-ui/components/state-and-actions/demo-chat/catalog-state.tsx", region: "show-live-app-state" },
        { title: "CartActions (compile only)", file: "frontend/src/app/generative-ui/components/state-and-actions/demo-chat/snippets.tsx", region: "cart-actions" },
      ]}
    />
  );
}
