// app/page.tsx
// https://docs.copilotkit.ai/deepagents/generative-ui/components/surfaces
// — "Add a page target", verbatim.
//
// `Product` and `ProductRow` are used and never defined on the page. They are
// left undefined: the types fail (pinned below), and at runtime the fallback
// throws "ProductRow is not defined" the moment this renders.
"use client";

//#region featured-products
import { GenerativeUISurface } from "@copilotkit/react-core/v2/generative-ui";
import { shopUI } from "./catalog";

// @ts-expect-error -- TS2304: `Product` is never defined on the page.
export function FeaturedProducts({ products }: { products: Product[] }) {
  return (
    <GenerativeUISurface
      id="featured"
      ui={shopUI}
      description="The Featured Products row of the home page. When the customer asks to see products here, show them as a ProductGrid with one ProductCard for each product. When they ask for the featured products again, delete this surface."
      components={["ProductGrid", "ProductCard"]}
      // @ts-expect-error -- TS2304: `ProductRow` is never defined on the page.
      fallback={<ProductRow products={products} />}
    />
  );
}
//#endregion
