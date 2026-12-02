"use client";

// #region basic-setup-imports (the page's only code block, 2026-12-02)
import { CopilotKit, CopilotPopup } from "@copilotkit/react-core/v2";
import "@copilotkit/react-core/v2/styles.css";
// #endregion
import { useConfigureSuggestions } from "@copilotkit/react-core/v2"; // ADDED: page's demo hook stand-in
// CHANGED: `CopilotKit` is the app-wide provider in components/providers.tsx; kept imported as printed.
void CopilotKit;

import { DemoFrame } from "@/components/demo-frame";

const AGENT_ID = "sample_agent";

/**
 * https://docs.copilotkit.ai/deepagents/prebuilt-components/popup — "Basic setup"
 *
 * The page's popup, props verbatim apart from the agent slug
 * (`prebuilt-popup` → `sample_agent`). `MainContent` and `Suggestions` are
 * undefined on the page and written here as placeholders.
 */

function MainContent() {
  return (
    <main className="h-full overflow-y-auto p-8">
      <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
        Main content
      </h2>
      <p className="mt-2 max-w-prose text-sm text-slate-600 dark:text-slate-400">
        The popup overlays this page rather than reflowing it. Close it and a
        launcher bubble stays in the corner.
      </p>
    </main>
  );
}

function Suggestions() {
  useConfigureSuggestions({
    suggestions: [{ title: "Weather", message: "What's the weather in Cairo?" }],
    available: "always",
  });
  return null;
}

export default function Page() {
  return (
    <DemoFrame parentPath="/prebuilt-components/popup" subtitle={`agent: ${AGENT_ID}`}>
      {/* #region popup */}
      <MainContent />
      <CopilotPopup
        agentId={AGENT_ID}
        defaultOpen={true}
        labels={{
          chatInputPlaceholder: "Ask the popup anything...",
        }}
      />
      <Suggestions />
      {/* #endregion */}
    </DemoFrame>
  );
}
