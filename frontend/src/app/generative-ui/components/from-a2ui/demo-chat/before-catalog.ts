// https://docs.copilotkit.ai/deepagents/generative-ui/components/from-a2ui
// "Convert a custom catalog" — the Before snippet, verbatim apart from one line.
//
// DEVIATION: `import { z } from "zod"` is added. The page uses `z` and never
// imports it; Zod is what it means (the Catalogs page prints the same import).
//
// `Airport` and `Arrow` are still used and never defined on the page. The
// types fail (pinned below), and loading this module throws:
// "Airport is not defined". The demo loads it lazily, inside an error box.

/* eslint-disable */
//#region before-catalog
import { z } from "zod"; // added — not on the page
import { createCatalog, DynamicStringSchema } from "@copilotkit/a2ui-renderer";

const definitions = {
  Airport: {
    props: z.object({ code: DynamicStringSchema, city: DynamicStringSchema }),
  },
  Arrow: { props: z.object({}) },
};
// @ts-expect-error -- TS2304 x2: `Airport` and `Arrow` are never defined on the page.
const renderers = { Airport, Arrow };
export const myCatalog = createCatalog(definitions, renderers, {
  catalogId: "acme/flights",
  includeBasicCatalog: true,
});
//#endregion
