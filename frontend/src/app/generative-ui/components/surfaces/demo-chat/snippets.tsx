// https://docs.copilotkit.ai/deepagents/generative-ui/components/surfaces
// "One target for each item", verbatim, for the compiler only. Nothing imports
// this file: `product` is never defined on the page, so rendering it would
// throw. The `@ts-expect-error`s are consumed by real errors, or tsc fails.

/* eslint-disable */
import { GenerativeUISurface } from "@copilotkit/react-core/v2/generative-ui";
import { shopUI } from "./catalog"; // ADDED: for "Limit the components"

//#region one-target-per-item
export const recommendations = (
  <GenerativeUISurface
    // @ts-expect-error -- TS2304: `product` is never defined on the page.
    key={product.id}
    // @ts-expect-error -- TS2304
    id={`recommendations-${product.id}`}
    // @ts-expect-error -- TS2304
    description={`The "You might also like" row under ${product.name}. Show related products here. Never include ${product.name} itself.`}
  />
);
//#endregion

// ADDED: "Limit the components", verbatim (new on the page).
//#region limit-components
export const limitComponents = <GenerativeUISurface id="featured" ui={shopUI} components={["ProductGrid", "ProductCard"]} />;
//#endregion
