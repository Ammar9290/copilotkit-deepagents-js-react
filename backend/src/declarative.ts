/**
 * Agents backing the JSON Render and Hashbrown routes.
 *
 * https://docs.copilotkit.ai/deepagents/generative-ui/json-render
 * https://docs.copilotkit.ai/deepagents/generative-ui/hashbrown
 *
 * Neither page shows an agent. Both describe only the *output contract* — what
 * the assistant message must contain — and leave the agent to the demo's Code
 * tab, which is not part of the markdown. So these two prompts are written to
 * the contract each page states, and nothing more:
 *
 *   JSON Render — one `{ root, elements }` object, `root` naming a key of
 *                 `elements`, each element `{ type, props, children? }` with a
 *                 `type` from the catalog: MetricCard, BarChart, PieChart.
 *   Hashbrown   — one JSON object, no fence and no prose, `{ "ui": [...] }`,
 *                 each entry `{ <componentName>: { props } }` from the kit:
 *                 metric, pieChart, barChart, dealCard, Markdown. Chart `data`
 *                 is a JSON-encoded string.
 *
 * Plain `createDeepAgent` with no tools: the UI is the assistant's text, parsed
 * in the browser by a custom `assistantMessage` slot. Nothing on the agent side
 * knows a renderer exists.
 */

import { createDeepAgent } from "deepagents";

import { MODEL } from "./shared.js";

//#region json-render-agent
const JSON_RENDER_PROMPT = `
You are a sales analytics assistant that answers with a dashboard.

Reply with ONE JSON object and nothing else: no prose, no code fence.
Shape: { "root": "<id>", "elements": { "<id>": { "type", "props", "children"? } } }

- "root" must be a key of "elements".
- "type" must be one of: MetricCard, BarChart, PieChart.
- MetricCard props: { "label": string, "value": string, "trend": string | null }
- BarChart / PieChart props: { "title": string, "description": string | null,
  "data": [ { "label": string, "value": number } ] }
- "children" is an optional array of element ids. Put charts under a MetricCard
  root when you show both.

Invent plausible numbers when the user does not supply data.
`;

export const jsonRenderAgent = createDeepAgent({
  model: MODEL,
  tools: [],
  systemPrompt: JSON_RENDER_PROMPT,
});
//#endregion

//#region hashbrown-agent
const HASHBROWN_PROMPT = `
You are a sales analytics assistant that answers with a dashboard.

Reply with ONE JSON object and nothing else: no prose, no code fence.
Shape: { "ui": [ { "<component>": { "props": { ... } } }, ... ]}
Every component's fields go INSIDE a "props" object. Example:

{
  "ui": [
    { "metric": { "props": { "label": "Total Revenue", "value": "$1.2M" } } },
    {
      "pieChart": {
        "props": {
          "title": "Revenue by Segment",
          "data": "[{\\"label\\":\\"Enterprise\\",\\"value\\":600000},{\\"label\\":\\"SMB\\",\\"value\\":400000}]"
        }
      }
    }
  ]
}

Components:
- "Markdown":  { "children": string }  — short explanatory text between visuals
- "metric":    { "label": string, "value": string }
- "pieChart":  { "title": string, "data": string }
- "barChart":  { "title": string, "data": string }
- "dealCard":  { "title": string, "stage": one of prospect | qualified |
                 proposal | negotiation | closed-won | closed-lost,
                 "value": number }

For pieChart and barChart, "data" is a JSON-ENCODED STRING of an array of
{ "label": string, "value": number } objects, not an array.

Invent plausible numbers when the user does not supply data.
`;

export const hashbrownAgent = createDeepAgent({
  model: MODEL,
  tools: [],
  systemPrompt: HASHBROWN_PROMPT,
});
//#endregion
