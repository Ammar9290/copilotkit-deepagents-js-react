"use client";

import {
  CopilotChat,
  CopilotChatConfigurationProvider,
  CopilotThreadsDrawer,
  useCopilotChatConfiguration,
} from "@copilotkit/react-core/v2";
import { useEffect, useState } from "react";

import { DemoFrame } from "@/components/demo-frame";

/** The runtime id this demo binds to. Also shown in the demo header. */
const AGENT_ID = "sample_agent";

/**
 * https://docs.copilotkit.ai/deepagents/prebuilt-components/copilot-threads-drawer
 *
 * Two tabs, one per way the page wires a "New conversation" button of your
 * own, both inside one shared `CopilotChatConfigurationProvider`:
 *
 *   Uncontrolled  The page's "Add your own New conversation button": the
 *                 provider owns the active thread, and the button calls
 *                 `startNewThread()` from `useCopilotChatConfiguration()`.
 *   Controlled    The page's `ControlledChat`: `threadId` in app state,
 *                 passed to the provider, with the drawer's `onThreadSelect`
 *                 and `onNewThread` writing it back.
 *
 * `CopilotKitProvider` is not repeated; the app mounts one at the root. The
 * page's providers name no agent, which resolves to `"default"` — not
 * registered here — so `agentId` goes on the shared configuration provider,
 * the place the page's "Which agent's threads" section says to put it.
 *
 * One presentational departure: in a flex row `CopilotChat` collapses to
 * min-content without `flex: 1; min-width: 0`.
 */

//#region new-conversation-button
function NewConversationButton() {
  const configuration = useCopilotChatConfiguration(); // [!code highlight]

  return (
    <button
      type="button"
      onClick={() => configuration?.startNewThread()} // [!code highlight]
    >
      New conversation
    </button>
  );
}
//#endregion

// The provider mints a random threadId on the server and again on the
// client, so the readout waits for mount to avoid a hydration mismatch.
function ThreadIdReadout() {
  const configuration = useCopilotChatConfiguration();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return (
    <code data-testid="active-thread-id" className="text-xs text-slate-500">
      threadId: {mounted ? (configuration?.threadId ?? "—") : "…"}
    </code>
  );
}

function Uncontrolled() {
  return (
    <CopilotChatConfigurationProvider agentId={AGENT_ID}>
      <div style={{ display: "flex", height: "100%" }}>
        <CopilotThreadsDrawer />
        <main style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>
          <header className="flex items-center gap-4 border-b border-slate-200 px-4 py-2 text-sm dark:border-slate-800">
            <NewConversationButton />
            <ThreadIdReadout />
          </header>
          <div className="min-h-0 flex-1">
            <CopilotChat />
          </div>
        </main>
      </div>
    </CopilotChatConfigurationProvider>
  );
}

//#region controlled-chat
function ControlledChat() {
  const [threadId, setThreadId] = useState(() => crypto.randomUUID());
  const startNew = () => setThreadId(crypto.randomUUID());

  return (
    <CopilotChatConfigurationProvider threadId={threadId} agentId={AGENT_ID}>
      <div style={{ display: "flex", height: "100%" }}>
        <CopilotThreadsDrawer
          onThreadSelect={(id) => setThreadId(id)}
          onNewThread={startNew}
        />
        <main style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>
          <header className="flex items-center gap-4 border-b border-slate-200 px-4 py-2 text-sm dark:border-slate-800">
            <button type="button" onClick={startNew}>
              New conversation
            </button>
            <ThreadIdReadout />
          </header>
          <div className="min-h-0 flex-1">
            <CopilotChat />
          </div>
        </main>
      </div>
    </CopilotChatConfigurationProvider>
  );
}
//#endregion

export default function Page() {
  const [controlled, setControlled] = useState(false);

  return (
    <DemoFrame
      parentPath="/prebuilt-components/copilot-threads-drawer"
      subtitle={`agent: ${AGENT_ID} · CopilotThreadsDrawer + CopilotChat`}
    >
      <div className="flex h-full flex-col">
        <div className="flex gap-1 border-b border-slate-200 px-4 py-2 dark:border-slate-800">
          {[false, true].map((c) => (
            <button
              key={String(c)}
              onClick={() => setControlled(c)}
              className={`rounded-md px-3 py-1 text-sm ${
                controlled === c
                  ? "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900"
                  : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              }`}
            >
              {c ? "Controlled threadId" : "Provider-owned thread"}
            </button>
          ))}
        </div>
        <div key={String(controlled)} className="min-h-0 flex-1">
          {controlled ? <ControlledChat /> : <Uncontrolled />}
        </div>
      </div>
    </DemoFrame>
  );
}
