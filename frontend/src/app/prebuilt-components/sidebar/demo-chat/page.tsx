"use client";

import { CopilotSidebar, useConfigureSuggestions } from "@copilotkit/react-core/v2";

import { DemoFrame } from "@/components/demo-frame";

const AGENT_ID = "sample_agent";

/**
 * https://docs.copilotkit.ai/deepagents/prebuilt-components/sidebar — "Basic setup"
 *
 * The page's tree: `<MainContent />`, the sidebar, `<Suggestions />`. Neither
 * `MainContent` nor `Suggestions` is defined on the page, so both are written
 * here as the smallest thing their names describe. `agentId="prebuilt-sidebar"`
 * is a demo-gallery slug no Deep Agents setup registers; `sample_agent` stands
 * in.
 */

function MainContent() {
  return (
    <main className="h-full overflow-y-auto p-8">
      <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
        Main content
      </h2>
      <p className="mt-2 max-w-prose text-sm text-slate-600 dark:text-slate-400">
        This is the app the sidebar sits beside. Close the sidebar with its
        toggle and this column should reclaim the space; open it and the chat
        slides back in without the page reloading.
      </p>
    </main>
  );
}

function Suggestions() {
  useConfigureSuggestions({
    suggestions: [{ title: "Weather", message: "What's the weather in Oslo?" }],
    available: "always",
  });
  return null;
}

export default function Page() {
  return (
    <DemoFrame parentPath="/prebuilt-components/sidebar" subtitle={`agent: ${AGENT_ID}`}>
      {/* #region sidebar */}
      <MainContent />
      <CopilotSidebar agentId={AGENT_ID} defaultOpen={true} />
      <Suggestions />
      {/* #endregion */}
    </DemoFrame>
  );
}
