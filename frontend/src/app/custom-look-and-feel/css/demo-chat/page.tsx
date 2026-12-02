"use client";

import { CopilotChat } from "@copilotkit/react-core/v2";
import { useState } from "react";

import { DemoFrame } from "@/components/demo-frame";

//#region import-theme
import "./theme.css";
//#endregion

const AGENT_ID = "sample_agent";

/**
 * https://docs.copilotkit.ai/deepagents/custom-look-and-feel/css
 *
 * One chat, four scopes. Each tab wraps the same `<CopilotChat>` in a
 * different class from `theme.css`, so the only variable is which of the
 * page's CSS blocks applies.
 *
 * Not here, because it cannot be: the page's `CopilotKitCSSProperties` example
 * imports from `@copilotkit/react-ui`, the v1 package, which a v2 install does
 * not have. The page itself says the `--copilot-kit-*` variables it shows with
 * that helper style only v1 components.
 */

//#region labels
function LabelledChat() {
  return (
    <CopilotChat
      agentId={AGENT_ID}
      className="h-full"
      labels={{
        welcomeMessageText: "Hello! How can I help you today?",
        modalHeaderTitle: "My Copilot",
        chatInputPlaceholder: "Ask me anything!",
      }}
    />
  );
}
//#endregion

const YourOpenIconComponent = () => <span>▲</span>;
const YourCloseIconComponent = () => <span>▼</span>;

//#region icons
function IconChat() {
  return (
    <CopilotChat
      agentId={AGENT_ID}
      className="h-full"
      // @ts-expect-error -- the page's "Custom Icons" prop. v2 CopilotChat has
      // no `icons` prop; open/close icons are slots on the sidebar/popup
      // toggle button. An unused @ts-expect-error is itself an error (TS2578),
      // so this line building is the evidence.
      icons={{
        openIcon: <YourOpenIconComponent />,
        closeIcon: <YourCloseIconComponent />,
      }}
    />
  );
}
//#endregion

const TABS = [
  { id: "halcyon", label: "theme.css (HALCYON)", scope: "chat-css-demo-scope" },
  { id: "v2", label: "v2 tokens", scope: "chat-css-v2-tokens loud" },
  { id: "v2-primary", label: "v2 --primary (.my-chat)", scope: "my-chat" }, // ADDED: tab for the page's `.my-chat [data-copilotkit]` rule
  { id: "v1", label: "v1 class names", scope: "chat-css-v1-classes" },
  { id: "labels", label: "Labels & icons", scope: "" },
] as const;

export default function Page() {
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("halcyon");
  const active = TABS.find((t) => t.id === tab)!;

  return (
    <DemoFrame parentPath="/custom-look-and-feel/css" subtitle={`agent: ${AGENT_ID}`}>
      <div className="flex h-full flex-col">
        <div className="flex flex-wrap gap-1 border-b border-slate-200 px-4 py-2 dark:border-slate-800">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`rounded-md px-3 py-1 text-sm ${
                tab === t.id
                  ? "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900"
                  : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        {tab === "labels" ? (
          <div className="grid min-h-0 flex-1 grid-cols-1 md:grid-cols-2">
            <div className="min-h-0 border-r border-slate-200 dark:border-slate-800">
              <LabelledChat />
            </div>
            <div className="min-h-0">
              <IconChat />
            </div>
          </div>
        ) : (
          // `key` remounts the chat per tab so each scope is checked fresh.
          <div key={tab} className={`min-h-0 flex-1 ${active.scope}`}>
            <CopilotChat agentId={AGENT_ID} className="h-full" />
          </div>
        )}
      </div>
    </DemoFrame>
  );
}
