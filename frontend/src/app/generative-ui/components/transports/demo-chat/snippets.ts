// https://docs.copilotkit.ai/deepagents/generative-ui/components/transports
// The page's runtime snippet (app/api/copilotkit/route.ts), verbatim, for the
// compiler only. Nothing imports it: `agent` is never defined in the snippet,
// and applied to this harness's runtime it would give every agent render_ui.

/* eslint-disable */
//#region runtime-option
import { CopilotRuntime } from "@copilotkit/runtime/v2";

const runtime = new CopilotRuntime({
  // @ts-expect-error -- TS2304: `agent` is never defined in this snippet.
  agents: { default: agent },
  generativeUI: true,
});
//#endregion

void runtime;
