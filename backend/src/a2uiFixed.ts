/**
 * Agent backing the Fixed Schema A2UI route — the page's agent, as a
 * TypeScript reader would have to write it, and left broken where it breaks.
 *
 * https://docs.copilotkit.ai/deepagents/generative-ui/a2ui/fixed-schema
 *
 * The page prints this agent in Python only (steps 2 and 3). This file is that
 * Python translated line for line, nothing added:
 *
 *   from copilotkit import a2ui      →  import { a2ui } from "@copilotkit/sdk-js"
 *   a2ui.load_schema(Path(__file__).parent / "a2ui" / "schemas" / ...)
 *                                    →  a2ui.load_schema(new URL("./a2ui/schemas/...", import.meta.url))
 *   @tool def search_flights(...)    →  tool(..., { name: "search_flights", ... })
 *   create_deep_agent(tools=[search_flights, ...], ...)
 *                                    →  createDeepAgent({ tools: [searchFlights] })
 *
 * It does not work, and that is the finding:
 *
 * 1. `@copilotkit/sdk-js` 1.83.0 exports no `a2ui` (TS2305, pinned below with a
 *    `@ts-expect-error`). There is no TypeScript `load_schema`, `create_surface`,
 *    `update_components`, `update_data_model` or `render`.
 * 2. `flight_schema.json` is never printed — step 1 only names its path — so
 *    the file does not exist here either.
 *
 * The one substitution is `model: MODEL`, which every agent in this backend
 * takes so it runs on the configured OpenAI key; the page's registration step
 * elides everything after `tools` with `...`.
 */

//#region fixed-schema-agent
// The literal `import { a2ui } from "@copilotkit/sdk-js"` fails twice: TS2305
// at compile time, and at load time "does not provide an export named 'a2ui'"
// — which stops the LangGraph dev server from starting at all, taking every
// other graph down with it (measured 2026-10-30). Read off a namespace
// instead, so only this graph breaks. `a2ui` is still undefined.
import * as copilotkitSdk from "@copilotkit/sdk-js";
import { createDeepAgent } from "deepagents";
import { tool } from "langchain";
import { z } from "zod";

import { MODEL } from "./shared.js";

const Flight = z.object({
  id: z.string(),
  airline: z.string(),
  airlineLogo: z.string(),
  flightNumber: z.string(),
  origin: z.string(),
  destination: z.string(),
  date: z.string(),
  departureTime: z.string(),
  arrivalTime: z.string(),
  duration: z.string(),
  status: z.string(),
  statusIcon: z.string(),
  price: z.string(),
});

// @ts-expect-error -- TS2339: the namespace has no `a2ui` member either.
const a2ui = copilotkitSdk.a2ui;

const SURFACE_ID = "flight-search-results";
// The page loads this at module scope. Here that line would throw on load and,
// as above, stop the whole server; it runs when the tool runs instead.
const loadFlightSchema = () =>
  a2ui.load_schema(new URL("./a2ui/schemas/flight_schema.json", import.meta.url));

const searchFlights = tool(
  async ({ flights }) =>
    a2ui.render({
      operations: [
        a2ui.create_surface(SURFACE_ID),
        a2ui.update_components(SURFACE_ID, loadFlightSchema()),
        a2ui.update_data_model(SURFACE_ID, { flights }),
      ],
    }),
  {
    name: "search_flights",
    description: "Search for flights and display results as rich cards.",
    schema: z.object({ flights: z.array(Flight) }),
  },
);

export const agent = createDeepAgent({
  model: MODEL,
  tools: [searchFlights],
});
//#endregion
