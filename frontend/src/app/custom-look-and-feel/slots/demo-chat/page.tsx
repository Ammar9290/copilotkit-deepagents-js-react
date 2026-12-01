"use client";

import {
  CopilotChat,
  CopilotChatToolCallsView,
  type CopilotChatAssistantMessage,
  type CopilotChatInput,
  type CopilotChatToolCallsViewProps,
  type CopilotChatView,
} from "@copilotkit/react-core/v2";
import { useState } from "react";

import { DemoFrame } from "@/components/demo-frame";

const AGENT_ID = "sample_agent";

/**
 * https://docs.copilotkit.ai/deepagents/custom-look-and-feel/slots
 *
 * Every snippet on the page, one tab each.
 *
 * The page's first three snippets are one file, `slot-overrides.snippet.tsx`,
 * printed three times and cut off mid-function each time. They `declare const`
 * the three custom components instead of defining them and never show the
 * `<CopilotChat>` the locals are passed to, so the components and the final
 * JSX in the "Page's extracts" tab are this repo's. The casts
 * (`as unknown as typeof ...`) are the page's.
 */

// ── The page's extracts ─────────────────────────────────────────────────────

const CustomWelcomeScreen = ({
  input,
  suggestionView,
}: {
  input?: React.ReactNode;
  suggestionView?: React.ReactNode;
}) => (
  <div className="flex h-full flex-col items-center justify-center gap-4 bg-gradient-to-br from-indigo-50 to-fuchsia-50 p-8 dark:from-indigo-950 dark:to-fuchsia-950">
    <span className="rounded-full bg-fuchsia-600 px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-white">
      welcomeScreen slot
    </span>
    <p className="text-lg font-semibold">Custom welcome screen</p>
    <div className="w-full max-w-2xl">{input}</div>
    {suggestionView}
  </div>
);

const CustomAssistantMessage = (
  props: React.ComponentProps<typeof CopilotChatAssistantMessage>,
) => {
  const text = typeof props.message.content === "string" ? props.message.content : "";
  return (
    <div className="my-2 rounded-lg border border-indigo-300 bg-indigo-50 p-3 text-sm dark:border-indigo-800 dark:bg-indigo-950/40">
      <span className="mb-1 inline-block rounded bg-indigo-600 px-1.5 py-0.5 text-[10px] font-bold uppercase text-white">
        slot
      </span>
      <p className="whitespace-pre-wrap">{text}</p>
    </div>
  );
};

const CustomDisclaimer = () => (
  <p className="py-1 text-center text-xs text-fuchsia-700 dark:text-fuchsia-300">
    [disclaimer slot] Responses come from a test agent.
  </p>
);

//#region page-extracts
function ChatSlotsTeachingExtracts() {
  const welcomeScreen =
    CustomWelcomeScreen as unknown as typeof CopilotChatView.WelcomeScreen;

  const messageView = {
    assistantMessage:
      CustomAssistantMessage as unknown as typeof CopilotChatAssistantMessage,
  };

  const input = {
    disclaimer:
      CustomDisclaimer as unknown as typeof CopilotChatInput.Disclaimer,
  };

  return (
    <CopilotChat
      agentId={AGENT_ID}
      className="h-full"
      welcomeScreen={welcomeScreen}
      messageView={messageView}
      input={input}
    />
  );
}
//#endregion

// ── Tailwind classes ────────────────────────────────────────────────────────

//#region tailwind
function TailwindChat() {
  return (
    <CopilotChat
      agentId={AGENT_ID}
      messageView="bg-gray-50 dark:bg-gray-900 p-4"
      input="border-2 border-blue-400 rounded-xl"
    />
  );
}
//#endregion

// ── Props override ──────────────────────────────────────────────────────────

function PropsOverrideChat() {
  return (
    //#region props-override
    <CopilotChat
      agentId={AGENT_ID}
      messageView={{
        className: "my-custom-messages",
        // @ts-expect-error -- TS2353: the page's "Props Override" example.
        // `data-testid` is not a known prop of the messageView slot's type.
        "data-testid": "message-view",
      }}
      input={{ autoFocus: true }}
    />
    //#endregion
  );
}

// ── Custom component ────────────────────────────────────────────────────────

//#region custom-message-view
// @ts-expect-error -- the page's component, verbatim: `messages` and
// `isRunning` are untyped, so both are implicit `any` under `strict` (TS7031).
const CustomMessageView = ({ messages, isRunning }) => (
  <div className="space-y-4 p-6">
    {/* @ts-expect-error -- TS7006: `msg` is implicitly `any`, same cause. */}
    {messages?.map((msg) => (
      <div key={msg.id} className={msg.role === "user" ? "text-right" : "text-left"}>
        {msg.content}
      </div>
    ))}
    {isRunning && <div className="animate-pulse">Thinking...</div>}
  </div>
);

function CustomComponentChat() {
  return (
    <CopilotChat
      agentId={AGENT_ID}
      // @ts-expect-error -- TS2322: a plain function component is not
      // assignable to the messageView slot — it lacks the `Cursor` static
      // the slot type requires. The page's own demo extracts dodge this with
      // `as unknown as typeof ...` casts; this example does not.
      messageView={CustomMessageView}
    />
  );
}
//#endregion

// ── Nested slots ────────────────────────────────────────────────────────────

//#region nested
function NestedChat() {
  return (
    <CopilotChat
      agentId={AGENT_ID}
      messageView={{
        assistantMessage: {
          copyButton: ({ onClick }) => (
            <button onClick={onClick}>Copy</button>
          ),
        },
      }}
    />
  );
}
//#endregion

//#region tool-calls-view
const CustomToolCallsView = (props: CopilotChatToolCallsViewProps) => (
  <div className="rounded-lg border border-dashed p-2">
    <CopilotChatToolCallsView {...props} />
  </div>
);

function ToolCallsChat() {
  return (
    <CopilotChat
      agentId={AGENT_ID}
      messageView={{
        assistantMessage: { toolCallsView: CustomToolCallsView },
      }}
    />
  );
}
//#endregion

// ── Labels ──────────────────────────────────────────────────────────────────

//#region labels
function LabelsChat() {
  return (
    <CopilotChat
      agentId={AGENT_ID}
      labels={{
        chatInputPlaceholder: "Ask your agent anything...",
        welcomeMessageText: "How can I help you today?",
        chatDisclaimerText: "AI responses may be inaccurate.",
      }}
    />
  );
}
//#endregion

const TABS = {
  "Page's extracts": ChatSlotsTeachingExtracts,
  "Tailwind classes": TailwindChat,
  "Props override": PropsOverrideChat,
  "Custom component": CustomComponentChat,
  "Copy button (3 deep)": NestedChat,
  "Tool calls view": ToolCallsChat,
  Labels: LabelsChat,
} as const;

type TabName = keyof typeof TABS;

export default function Page() {
  const [tab, setTab] = useState<TabName>("Page's extracts");
  const Active = TABS[tab];

  return (
    <DemoFrame parentPath="/custom-look-and-feel/slots" subtitle={`agent: ${AGENT_ID}`}>
      <div className="flex h-full flex-col">
        <div className="flex flex-wrap gap-1 border-b border-slate-200 px-4 py-2 dark:border-slate-800">
          {(Object.keys(TABS) as TabName[]).map((t) => (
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
        <div key={tab} className="min-h-0 flex-1 [&>*]:h-full">
          <Active />
        </div>
      </div>
    </DemoFrame>
  );
}
