// https://docs.copilotkit.ai/deepagents/generative-ui/components/state-and-actions
// The page's remaining snippets, verbatim, for the compiler only. Nothing
// imports this file: `CartActions` takes a `Cart` the page never defines, so
// it cannot be mounted. Every `@ts-expect-error` is consumed by a real error,
// or tsc fails (TS2578). The live-state catalog and `CartState` are in
// ./catalog-state.tsx.
//
// The page prints three of these as bare object-property fragments
// (`functions: {...}`, `events: {...}`, `CheckoutForm: {...}`), which are not
// valid on their own. Each sits inside a `const` object literal — the minimum
// syntax to compile them — and is otherwise unchanged.

/* eslint-disable */
import { z } from "zod";
import {
  useGenerativeUIFunction,
  type GenerativeUIComponentProps,
} from "@copilotkit/react-core/v2/generative-ui";

import { shopUI } from "./catalog";

//#region cart-actions
// @ts-expect-error -- TS2304: `Cart` is never defined on the page.
function CartActions({ cart }: { cart: Cart }) {
  useGenerativeUIFunction(shopUI, "addToCart", ({ productId, quantity }) => {
    cart.addItem(productId, quantity);
    return { added: productId };
  });
  return null;
}
//#endregion

//#region who-may-call
const whoMayCall = {
  functions: {
    addToCart: { parameters: z.object({ productId: z.string() }), allowedCallers: "rendererOrAgent", returnType: "object" },
    track: { parameters: z.object({ event: z.string() }), returnType: "void" },
    reload: { parameters: z.object({}), allowedCallers: "agentOnly" },
  },
};
//#endregion

//#region send-click-to-agent
const sendClick = {
  events: {
    onChoose: {
      description: "The user picked a plan",
      parameters: z.object({ plan: z.string() }),
    },
  },
};
//#endregion

//#region keep-what-user-types
const keepWhatUserTypes = {
  CheckoutForm: {
    component: CheckoutForm,
    props: z.object({ email: z.string().optional() }),
    writable: ["email"],
  },
};

// @ts-expect-error -- TS2344: `CheckoutForm` is not a component of the page's `shopUI`.
function CheckoutForm({ email, setEmail }: GenerativeUIComponentProps<typeof shopUI, "CheckoutForm">) {
  return <input value={email ?? ""} onChange={(event) => setEmail(event.target.value)} />;
}
//#endregion

void [CartActions, whoMayCall, sendClick, keepWhatUserTypes];
