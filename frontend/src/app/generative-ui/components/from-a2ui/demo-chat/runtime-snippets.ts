// https://docs.copilotkit.ai/deepagents/generative-ui/components/from-a2ui
// "Runtime, before" and "Runtime, after", verbatim, for the compiler only.
// Nothing imports this file: `agents` is never defined in either snippet, and
// applied to this harness the Before option would change every route's runtime.

/* eslint-disable */
import { CopilotRuntime } from "@copilotkit/runtime/v2";

//#region runtime-before
const runtimeBefore = new CopilotRuntime({
  // @ts-expect-error -- TS18004: shorthand `agents` with no `agents` in scope.
  agents,
  a2ui: { injectA2UITool: false, agents: ["shop"] },
});
//#endregion

//#region runtime-after
// Nothing: a run that carries a catalog gets the render_ui tool and the guide.
// To force or limit it: generativeUI: true, or generativeUI: { agents: ["shop"] }.
// @ts-expect-error -- TS18004: shorthand `agents` with no `agents` in scope.
const runtime = new CopilotRuntime({ agents });
//#endregion

void [runtimeBefore, runtime];
