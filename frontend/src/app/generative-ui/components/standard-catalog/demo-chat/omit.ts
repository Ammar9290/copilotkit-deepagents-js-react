// https://docs.copilotkit.ai/deepagents/generative-ui/components/standard-catalog
// — "Drop components", verbatim. (The page names this `appUI` in every
// snippet; each lives in its own file here so they can coexist.)

//#region omit
import { createGenerativeUI, standardUI } from "@copilotkit/react-core/v2/generative-ui";

export const appUI = createGenerativeUI({
  id: "acme/app@1",
  extends: [standardUI.omit(["Map", "Video", "HtmlView"])],
  components: {},
});
//#endregion
