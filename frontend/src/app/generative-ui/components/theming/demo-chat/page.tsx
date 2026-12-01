"use client";

import { CopilotChat, CopilotKitProvider } from "@copilotkit/react-core/v2";
import { standardUI } from "@copilotkit/react-core/v2/generative-ui";
import { useState } from "react";

import { AgentScope } from "@/components/agent-scope";
import { DemoFrame } from "@/components/demo-frame";

/**
 * https://docs.copilotkit.ai/deepagents/generative-ui/components/theming
 *
 * The page's theme configs, a tab each, on the Quickstart's runtime and Deep
 * Agent:
 *
 *   theme        The page's first `theme` object, verbatim.
 *   dark mode    The page's "Colors for each mode" `theme`, inside an element
 *                with the `dark` class — the page's rule is "an ancestor has
 *                the `dark` class".
 *   map styles   The page's `mapStyle` theme, verbatim, URLs included
 *                (tiles.example.com). `maplibre-gl` is not installed; the page
 *                says a Map then shows a list of places.
 *   CSS          The page's `.a2ui-surface` rule, scoped to this tab.
 */

const THEMES = {
  theme: {
    //#region theme
    "--a2ui-color-accent": "#d97706",
    "--a2ui-font-family": "Inter, sans-serif",
    "--a2ui-radius-md": "10px",
    //#endregion
  },
  "dark mode": {
    //#region dark
    "--a2ui-color-accent": "#d97706",
    dark: {
      "--a2ui-color-panel": "#1f2937",
      "--a2ui-color-surface": "#111827",
    },
    //#endregion
  },
  "map styles": {
    //#region map
    mapStyle: "https://tiles.example.com/light.json",
    dark: { mapStyle: "https://tiles.example.com/dark.json" },
    //#endregion
  },
  CSS: undefined,
} as const;

type Tab = keyof typeof THEMES;

const PROMPT: Record<Tab, string> = {
  theme: "Show a card with a title, a short paragraph and a primary button",
  "dark mode":
    "Show a card with a title, a short paragraph and a primary button",
  "map styles": "Show a map of three landmarks in Paris",
  CSS: "Show a card with a title, a short paragraph and a primary button",
};

export default function Page() {
  const [tab, setTab] = useState<Tab>("theme");

  return (
    <DemoFrame
      parentPath="/generative-ui/components/theming"
      subtitle="standardUI + theme"
    >
      {/* The page's "Set variables in CSS" rule, scoped to the CSS tab. */}
      <style>{`
        .theming-css-tab .a2ui-surface {
          --a2ui-color-accent: #d97706;
        }
      `}</style>
      <div className="flex h-full flex-col">
        <div className="flex flex-wrap items-center gap-1 border-b border-slate-200 px-4 py-2 dark:border-slate-800">
          {(Object.keys(THEMES) as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`rounded-md px-3 py-1 text-sm ${
                tab === t
                  ? "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900"
                  : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              }`}
            >
              {t}
            </button>
          ))}
          <span className="ml-auto truncate text-xs text-slate-500">
            try: <code>{PROMPT[tab]}</code>
          </span>
        </div>
        <div
          key={tab}
          className={`min-h-0 flex-1 [&>*]:h-full ${tab === "dark mode" ? "dark bg-slate-950" : ""} ${
            tab === "CSS" ? "theming-css-tab" : ""
          }`}
        >
          <CopilotKitProvider
            runtimeUrl="/api/copilotkit"
            agentId="sample_agent"
            useSingleEndpoint={false}
            generativeUI={{ ui: standardUI, theme: THEMES[tab] }}
          >
            <AgentScope agentId="sample_agent">
              <CopilotChat />
            </AgentScope>
          </CopilotKitProvider>
        </div>
      </div>
    </DemoFrame>
  );
}
