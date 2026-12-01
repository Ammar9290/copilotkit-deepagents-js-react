"use client";

import type { Message } from "@ag-ui/core";
import {
  CopilotChat,
  CopilotPopup,
  CopilotSidebar,
  useCopilotChatConfiguration,
} from "@copilotkit/react-core/v2";
import { useState } from "react";

import { DemoFrame } from "@/components/demo-frame";

const AGENT_ID = "sample_agent";

/**
 * https://docs.copilotkit.ai/deepagents/prebuilt-components/chat-controls
 *
 * The page's three sections, one tab each:
 *
 *   Controlled     `open` + `onOpenChange` on `<CopilotSidebar>`, button in a
 *                  `<nav>` outside it. Verbatim.
 *   Context        `OpenChatButton` reading `useCopilotChatConfiguration()`
 *                  and calling `setModalOpen`. Verbatim, rendered as a SIBLING
 *                  of `<CopilotPopup>`, which is where the page's prose puts
 *                  it ("from anywhere inside the provider"). The page's own
 *                  guard returns `null` when no provider in the tree owns modal
 *                  state, so if the button is missing, that is what happened.
 *   Feedback       `onThumbsUp` / `onThumbsDown` on the assistant message slot.
 *                  The page calls `analytics.track(...)`, never defined; a
 *                  stand-in `analytics` writes to the panel instead.
 */

//#region controlled
function Layout() {
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <>
      <nav>
        <button onClick={() => setChatOpen(true)}>Ask the assistant</button>
      </nav>

      <CopilotSidebar open={chatOpen} onOpenChange={setChatOpen} agentId={AGENT_ID} />
    </>
  );
}
//#endregion

//#region open-chat-button
function OpenChatButton() {
  const config = useCopilotChatConfiguration();

  // setModalOpen is only present when a provider in the tree owns modal state
  // (the prebuilt CopilotPopup / CopilotSidebar create it for you).
  if (!config?.setModalOpen) return null;

  return (
    <button onClick={() => config.setModalOpen(!config.isModalOpen)}>
      {config.isModalOpen ? "Close chat" : "Open chat"}
    </button>
  );
}
//#endregion

function FeedbackDemo() {
  const [events, setEvents] = useState<string[]>([]);
  const analytics = {
    track: (name: string, props: { messageId: string; value: string }) =>
      setEvents((e) => [...e, `${name}: ${props.value} on ${props.messageId}`]),
  };

  return (
    <div className="grid h-full grid-cols-1 md:grid-cols-[1fr_320px]">
      <div className="min-h-0">
        {/* #region feedback */}
        <CopilotSidebarlessChat
          onThumbsUp={(message) => {
            analytics.track("feedback", { messageId: message.id, value: "up" });
          }}
          onThumbsDown={(message) => {
            analytics.track("feedback", { messageId: message.id, value: "down" });
          }}
        />
        {/* #endregion */}
      </div>
      <aside className="border-l border-slate-200 p-4 dark:border-slate-800">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          analytics.track(...)
        </p>
        {events.length === 0 ? (
          <p className="mt-2 text-sm text-slate-400">
            Send a message, then press 👍 or 👎 under the reply.
          </p>
        ) : (
          <ul className="mt-2 space-y-1 font-mono text-xs">
            {events.map((e, i) => (
              <li key={i} data-testid="feedback-event">{e}</li>
            ))}
          </ul>
        )}
      </aside>
    </div>
  );
}

// The page's feedback snippet is a `<CopilotChat messageView={...}>`; it is
// split into a component here only so the handlers can close over the panel.
function CopilotSidebarlessChat({
  onThumbsUp,
  onThumbsDown,
}: {
  onThumbsUp: (message: Message) => void;
  onThumbsDown: (message: Message) => void;
}) {
  return (
    <CopilotChat
      agentId={AGENT_ID}
      className="h-full"
      messageView={{
        assistantMessage: { onThumbsUp, onThumbsDown },
      }}
    />
  );
}

const TABS = ["Controlled", "Context", "Feedback"] as const;

export default function Page() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Controlled");

  return (
    <DemoFrame
      parentPath="/prebuilt-components/chat-controls"
      subtitle={`agent: ${AGENT_ID}`}
    >
      <div className="flex h-full flex-col">
        <div className="flex gap-1 border-b border-slate-200 px-4 py-2 dark:border-slate-800">
          {TABS.map((t) => (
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
        </div>

        <div className="demo-controls min-h-0 flex-1 p-4">
          {tab === "Controlled" && <Layout />}
          {tab === "Context" && (
            <>
              <p className="mb-3 text-sm text-slate-500">
                <code>OpenChatButton</code> is rendered next to the popup. If no
                button appears below, <code>setModalOpen</code> was not on the
                configuration it could see.
              </p>
              <div data-testid="open-chat-button-slot">
                <OpenChatButton />
              </div>
              <CopilotPopup agentId={AGENT_ID} defaultOpen={false} />
            </>
          )}
          {tab === "Feedback" && <FeedbackDemo />}
        </div>
      </div>
    </DemoFrame>
  );
}
