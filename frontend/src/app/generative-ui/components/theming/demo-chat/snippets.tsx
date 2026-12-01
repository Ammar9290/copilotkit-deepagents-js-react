// https://docs.copilotkit.ai/deepagents/generative-ui/components/theming
// The two snippets the demo does not mount, verbatim, for the compiler only.
// The color-scheme script belongs in the app's root <head>; mounting it would
// change every route in the harness, so it is compiled here and not run.

/* eslint-disable */
import type { GenerativeUITheme } from "@copilotkit/react-core/v2/generative-ui";

//#region theme-file
export const theme: GenerativeUITheme = { "--a2ui-color-accent": "#d97706" };
//#endregion

//#region color-scheme-script
const colorSchemeScript = `(() => {
  const media = matchMedia("(prefers-color-scheme: dark)");
  const apply = () => document.documentElement.classList.toggle("dark", media.matches);
  apply();
  media.addEventListener("change", apply);
})();`;

export const head = (
<head>
  <script dangerouslySetInnerHTML={{ __html: colorSchemeScript }} />
</head>
);
//#endregion
