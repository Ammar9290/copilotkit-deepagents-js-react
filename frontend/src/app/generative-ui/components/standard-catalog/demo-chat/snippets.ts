// https://docs.copilotkit.ai/deepagents/generative-ui/components/standard-catalog
// "Add your own components", verbatim, for the compiler only. Nothing imports
// this file: `ProductCard` and `productSchema` are never defined on the page.

/* eslint-disable */
//#region add-your-own
import { createGenerativeUI, standardUI } from "@copilotkit/react-core/v2/generative-ui";

export const appUI = createGenerativeUI({
  id: "acme/app@1",
  extends: [standardUI],
  components: {
    // @ts-expect-error -- TS2304 x2: `ProductCard` and `productSchema` are never defined on the page.
    ProductCard: { component: ProductCard, props: productSchema },
  },
});
//#endregion
