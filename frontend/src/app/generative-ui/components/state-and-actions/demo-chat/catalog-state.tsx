// app/catalog.tsx — the page's *other* `shopUI`
// https://docs.copilotkit.ai/deepagents/generative-ui/components/state-and-actions
// "Show live app state", verbatim, with the `CartState` that uses it.
//
// The page declares `export const shopUI` in app/catalog.tsx twice, with
// different contents (this one with `state`, the one in ./catalog.tsx with
// `functions`). They cannot share a file, so this one has its own. It is for
// the compiler only — nothing imports it: `ProductCard` is used before any
// snippet defines it, and `Cart` is never defined, so loading it would throw.

/* eslint-disable */
//#region show-live-app-state
import { z } from "zod";
import { createGenerativeUI, useGenerativeUIState } from "@copilotkit/react-core/v2/generative-ui";

const cartSchema = z.object({
  items: z.array(z.object({ productId: z.string(), quantity: z.number() })),
});

export const shopUI = createGenerativeUI({
  id: "acme/shop@1",
  state: { cart: cartSchema },
  components: {
    ProductCard: {
      // @ts-expect-error -- TS2304: `ProductCard` is not defined in this snippet.
      component: ProductCard,
      props: z.object({ productId: z.string(), name: z.string(), inCart: z.number() }),
      bind: {
        inCart: (state, { productId }) =>
          state.cart.items.find((item) => item.productId === productId)?.quantity ?? 0,
      },
    },
  },
});
//#endregion

//#region cart-state
// @ts-expect-error -- TS2304: `Cart` is never defined on the page.
function CartState({ cart }: { cart: Cart }) {
  useGenerativeUIState(shopUI, "cart", { items: cart.items });
  return null;
}
//#endregion

void CartState;
