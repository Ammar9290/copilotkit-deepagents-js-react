"use client";

import {
  CopilotChat,
  CopilotChatReasoningMessage,
} from "@copilotkit/react-core/v2";
import { useState } from "react";

import { DemoFrame } from "@/components/demo-frame";
import { ReasoningBlock } from "@/app/generative-ui/reasoning/demo-chat/reasoning-block";

const AGENT_ID = "reasoning_agent";

/**
 * https://docs.copilotkit.ai/deepagents/custom-look-and-feel/reasoning-messages
 *
 * Every customisation level the page shows, one tab each. `CustomHeader`,
 * `CustomContent` and `MyReasoningLayout` are the page's, verbatim. The page's
 * "Fully Custom" snippet passes `ReasoningBlock`, which it never shows — it is
 * the component printed on the sibling Reasoning page, imported from there.
 */

//#region custom-header
function CustomHeader({
  isOpen,
  label,
  hasContent,
  isStreaming,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  isOpen?: boolean;
  label?: string;
  hasContent?: boolean;
  isStreaming?: boolean;
}) {
  return (
    <button
      className="flex w-full items-center gap-2 px-3 py-2 text-sm font-medium"
      {...props}
    >
      {isStreaming ? "🧠" : "💡"}
      <span>{label}</span>
      {hasContent && (
        <span className="ml-auto text-xs">{isOpen ? "Hide" : "Show"}</span>
      )}
    </button>
  );
}
//#endregion

//#region custom-content
function CustomContent({
  isStreaming,
  hasContent,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & {
  isStreaming?: boolean;
  hasContent?: boolean;
}) {
  if (!hasContent && !isStreaming) return null;

  return (
    <div className="px-4 pb-3 text-sm text-gray-500 font-mono" {...props}>
      {children}
      {isStreaming && <span className="animate-pulse ml-1">▊</span>}
    </div>
  );
}
//#endregion

//#region render-prop
function MyReasoningLayout(props: React.ComponentProps<typeof CopilotChatReasoningMessage>) {
  return (
    <CopilotChatReasoningMessage {...props}>
      {({ header, toggle }) => (
        <div className="rounded-lg border bg-yellow-50 my-2">
          {header}
          {toggle}
        </div>
      )}
    </CopilotChatReasoningMessage>
  );
}
//#endregion

// Each variant is the page's `<CopilotChat messageView=...>` as written, so a
// type error lands on the snippet that causes it.
const VARIANTS = {
  Default: () => <CopilotChat agentId={AGENT_ID} className="h-full" />,
  "Custom header": () => (
    <CopilotChat
      agentId={AGENT_ID}
      className="h-full"
      messageView={{
        reasoningMessage: { header: CustomHeader },
      }}
    />
  ),
  "Custom content": () => (
    <CopilotChat
      agentId={AGENT_ID}
      className="h-full"
      messageView={{
        reasoningMessage: { contentView: CustomContent },
      }}
    />
  ),
  "Fully custom": () => (
    <CopilotChat
      agentId={AGENT_ID}
      className="h-full"
      messageView={{
        reasoningMessage:
          ReasoningBlock as unknown as typeof CopilotChatReasoningMessage,
      }}
    />
  ),
  "Render-prop layout": () => (
    <CopilotChat
      agentId={AGENT_ID}
      className="h-full"
      messageView={{
        // @ts-expect-error -- TS2322, the page's render-prop snippet as
        // printed: a plain function component is missing the `Header`,
        // `Content` and `Toggle` statics the reasoningMessage slot type
        // requires. The page's own "Fully custom" example needs an
        // `as unknown as typeof CopilotChatReasoningMessage` cast for the
        // same reason; this one has none.
        reasoningMessage: MyReasoningLayout,
      }}
    />
  ),
} as const;

type Variant = keyof typeof VARIANTS;

export default function Page() {
  const [variant, setVariant] = useState<Variant>("Default");
  const Active = VARIANTS[variant];

  return (
    <DemoFrame
      parentPath="/custom-look-and-feel/reasoning-messages"
      subtitle={`agent: ${AGENT_ID}`}
    >
      <div className="flex h-full flex-col">
        <div className="flex flex-wrap gap-1 border-b border-slate-200 px-4 py-2 dark:border-slate-800">
          {(Object.keys(VARIANTS) as Variant[]).map((v) => (
            <button
              key={v}
              onClick={() => setVariant(v)}
              className={`rounded-md px-3 py-1 text-sm ${
                variant === v
                  ? "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900"
                  : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              }`}
            >
              {v}
            </button>
          ))}
        </div>
        <div key={variant} className="min-h-0 flex-1">
          <Active />
        </div>
      </div>
    </DemoFrame>
  );
}
