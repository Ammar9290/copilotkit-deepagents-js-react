// https://docs.copilotkit.ai/deepagents/generative-ui/components/from-a2ui
// "Convert a custom catalog" — the After snippet, verbatim apart from one line.
//
// DEVIATION: `import { z } from "zod"` is added. The page uses `z` and never
// imports it; Zod is what it means (the Catalogs page prints the same import).
//
// `Airport` and `Arrow` are still used and never defined on the page. The
// types fail (pinned below), and loading this module throws:
// "Airport is not defined". The demo loads it lazily, inside an error box.

/* eslint-disable */
//#region after-catalog
import { z } from "zod"; // added — not on the page
import {
  createGenerativeUI,
  standardUI,
} from "@copilotkit/react-core/v2/generative-ui";

export const appUI = createGenerativeUI({
  id: "acme/flights@1",
  extends: [standardUI],
  components: {
    Airport: {
      // @ts-expect-error -- TS2304: `Airport` is never defined on the page.
      component: Airport,
      description: "An airport by IATA code, with its city under it.",
      props: z.object({ code: z.string(), city: z.string() }),
    },
    // @ts-expect-error -- TS2304: `Arrow` is never defined on the page.
    Arrow: { component: Arrow, description: "An arrow between two airports." },
  },
});
//#endregion
