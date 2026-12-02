"use client";

// #region reasoning-imports (the page's only code block, 2026-12-02)
import type { CopilotChatReasoningMessage } from "@copilotkit/react-core/v2";
import { CopilotKit, CopilotChat } from "@copilotkit/react-core/v2";
import { ReasoningBlock } from "./reasoning-block";
// #endregion
import { useConfigureSuggestions } from "@copilotkit/react-core/v2"; // ADDED: suggestion stand-in
import { useState } from "react";

import { DemoFrame } from "@/components/demo-frame";

// CHANGED: `CopilotKit` is the app-wide provider in components/providers.tsx; kept imported as printed.
void CopilotKit;

/**
 * https://docs.copilotkit.ai/deepagents/generative-ui/reasoning
 *
 * The page's two `Chat` components — default card, and `ReasoningBlock` in the
 * `reasoningMessage` slot — behind a toggle. `AGENT_ID` is the page's
 * `"reasoning-default"` / `"reasoning-custom"`, neither of which a Deep Agents
 * setup registers; both point at `reasoning_agent`, whose model is configured
 * for reasoning summaries (see `backend/src/reasoning.ts` — the page does not
 * say that is needed). `useReasoning*Suggestions` are undefined on the page;
 * one `useConfigureSuggestions` stands in for both.
 */

const AGENT_ID = "reasoning_agent";

function useReasoningSuggestions() {
  useConfigureSuggestions({
    suggestions: [
      {
        title: "Logic puzzle",
        message:
          "A bat and a ball cost $1.10 in total. The bat costs $1.00 more than the ball. How much is the ball?",
      },
    ],
    available: "always",
  });
}

//#region default
function DefaultChat() {
  useReasoningSuggestions();
  return <CopilotChat agentId={AGENT_ID} className="h-full rounded-2xl" />;
}
//#endregion

//#region custom
function CustomChat() {
  useReasoningSuggestions();
  return (
    <CopilotChat
      agentId={AGENT_ID}
      className="h-full rounded-2xl"
      messageView={{
        reasoningMessage:
          ReasoningBlock as unknown as typeof CopilotChatReasoningMessage,
      }}
    />
  );
}
//#endregion

export default function Page() {
  const [custom, setCustom] = useState(false);

  return (
    <DemoFrame parentPath="/generative-ui/reasoning" subtitle={`agent: ${AGENT_ID}`}>
      <div className="flex h-full flex-col">
        <div className="flex gap-1 border-b border-slate-200 px-4 py-2 dark:border-slate-800">
          {[false, true].map((c) => (
            <button
              key={String(c)}
              onClick={() => setCustom(c)}
              className={`rounded-md px-3 py-1 text-sm ${
                custom === c
                  ? "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900"
                  : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              }`}
            >
              {c ? "Custom (ReasoningBlock)" : "Default card"}
            </button>
          ))}
        </div>
        <div key={String(custom)} className="min-h-0 flex-1">
          {custom ? <CustomChat /> : <DefaultChat />}
        </div>
      </div>
    </DemoFrame>
  );
}
