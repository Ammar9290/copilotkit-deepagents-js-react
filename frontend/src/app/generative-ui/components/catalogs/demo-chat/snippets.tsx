// https://docs.copilotkit.ai/deepagents/generative-ui/components/catalogs
// The page's remaining snippets, verbatim, for the compiler only.
//
// Nothing imports this file. Each snippet uses a name the page never defines,
// so loading it in the browser would throw on the first undefined value.
// `tsc` still checks it: each `@ts-expect-error` below is consumed by a real
// error, or the build fails (TS2578).

/* eslint-disable */
import { z } from "zod";
import { createGenerativeUI, standardUI, exportA2UICatalog } from "@copilotkit/react-core/v2/generative-ui";
import type { GenerativeUIComponentProps } from "@copilotkit/react-core/v2/generative-ui";

import { shopUI } from "./catalog";

//#region type-your-components
function ProductCard(props: GenerativeUIComponentProps<typeof shopUI, "ProductCard">) {
  props.price; // number
  // @ts-expect-error -- TS2339, which is the page's point: "type error: not a prop of ProductCard"
  props.color; // type error: not a prop of ProductCard
}
//#endregion

//#region combine-catalogs
export const appUI = createGenerativeUI({
  id: "acme/app@1",
  // @ts-expect-error -- TS2304: `cartUI` is never defined on the page.
  extends: [standardUI, cartUI],
  // @ts-expect-error -- TS2304: `Hero` is never defined on the page.
  components: { Hero: { component: Hero, props: z.object({ title: z.string() }) } },
});
//#endregion

//#region export-catalog
const catalog = exportA2UICatalog(appUI, { title: "Acme app" });
// @ts-expect-error -- TS2304: `fs` is never imported on the page.
fs.writeFileSync("acme-catalog.json", JSON.stringify(catalog, null, 2));
//#endregion

//#region parameter-order
const ui = createGenerativeUI({
  id: "acme/panel@1",
  components: {
    Panel: {
      // @ts-expect-error -- TS2304: `Panel` is never defined on the page.
      component: Panel,
      props: z.object({ title: z.string(), color: z.string().optional() }),
      slots: { children: "multiple" },
      parameterOrder: ["title", "children"],
    },
  },
});
//#endregion

// ADDED: "Who may call a function" moved here from State and actions. The page
// prints it as a bare `functions: {...}` fragment; it sits inside a `const`
// object literal, the minimum syntax to compile it, and is otherwise unchanged.
//#region who-may-call
const whoMayCall = {
  functions: {
    addToCart: { parameters: z.object({ productId: z.string() }), allowedCallers: "rendererOrAgent", returnType: "object" },
    track: { parameters: z.object({ event: z.string() }), returnType: "void" },
    reload: { parameters: z.object({}), allowedCallers: "agentOnly" },
  },
};
//#endregion

void ProductCard;
void ui;
void whoMayCall; // ADDED
