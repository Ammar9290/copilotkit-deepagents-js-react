"use client";

import type { Message, ToolMessage } from "@ag-ui/core";
import {
  useAgent,
  useCopilotKit,
  useRenderActivityMessage,
  useRenderTool,
  useRenderToolCall,
} from "@copilotkit/react-core/v2";
import React, { useMemo, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { z } from "zod";

import { DemoFrame } from "@/components/demo-frame";

const AGENT_ID = "sample_agent";

/**
 * https://docs.copilotkit.ai/deepagents/custom-look-and-feel/headless-ui
 *
 * Two tabs: the page's "Minimal example" and its "Complete example". No
 * `<CopilotChat>`, no slots — every pixel below the tab bar is this file.
 *
 * What the page leaves out and this file had to supply:
 * - `visible` in the minimal list is never defined; it is `agent.messages`
 *   filtered to user/assistant here.
 * - `Avatar`, `AvatarFallback`, `Bot`, `User`, `cn`, `AttachmentChip`,
 *   `MultimodalPart` and `Attachment` are used by the bubbles and never
 *   imported. They are shadcn/lucide pieces from the demo gallery; tiny
 *   stand-ins are defined at the bottom of this file.
 * - The minimal snippet logs `[langgraph-python:headless-simple]` — a tag
 *   copied from the Python LangGraph demo onto a Deep Agents TS page.
 */

// So the sample agent's get_weather call has something to paint through
// `useRenderToolCall` — the page's hook only renders *registered* tools.
function useWeatherRenderer() {
  useRenderTool({
    name: "get_weather",
    parameters: z.object({ location: z.string() }),
    render: ({ status, parameters }) => (
      <div className="rounded-md border border-sky-300 bg-sky-50 px-3 py-1.5 text-xs text-sky-900 dark:border-sky-800 dark:bg-sky-950/40 dark:text-sky-200">
        🌤 get_weather({parameters.location}) — {status}
      </div>
    ),
  });
}

// ── Minimal example ─────────────────────────────────────────────────────────

function SimpleChat() {
  //#region headless-simple
  const { agent } = useAgent({ agentId: AGENT_ID });
  const { copilotkit } = useCopilotKit();
  const [input, setInput] = useState("");

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || agent.isRunning) return;
    agent.addMessage({
      id: crypto.randomUUID(),
      role: "user",
      content: trimmed,
    });
    setInput("");
    void copilotkit.runAgent({ agent }).catch((err) => {
      // The Headless Simple demo is the canonical "two hooks, your
      // design system" example users copy-paste as a starting point.
      // Silently swallowing errors here would model broken practice;
      // log so a network failure / runtime error / transport disconnect
      // surfaces in the console for the developer.
      console.error("[langgraph-python:headless-simple] runAgent failed", err);
    });
  };
  //#endregion

  const visible = agent.messages.filter((m) => m.role === "user" || m.role === "assistant");

  return (
    <Shell input={input} setInput={setInput} send={send} running={agent.isRunning}>
      {/* #region headless-simple-list */}
      {visible.map((m) =>
        m.role === "user" ? (
          <UserBubble key={m.id} content={m.content as string} />
        ) : (
          <AssistantBubble key={m.id} content={m.content as string} />
        ),
      )}
      {/* #endregion */}
    </Shell>
  );
}

// ── Complete example ────────────────────────────────────────────────────────

function MessageList({ messages }: { messages: Message[] }) {
  //#region use-rendered-messages
  const renderToolCall = useRenderToolCall();
  const { renderActivityMessage } = useRenderActivityMessage();

  // Index tool results by their originating tool-call id so each tool-call
  // card can hand the matching ToolMessage to `useRenderToolCall`.
  // Without this the renderer can't see a result and the card stays in the
  // "in-progress" state forever.
  const toolMessagesByCallId = useMemo(() => {
    const map = new Map<string, ToolMessage>();
    for (const m of messages) {
      if (m.role === "tool" && "toolCallId" in m && m.toolCallId) {
        map.set(m.toolCallId, m as ToolMessage);
      }
    }
    return map;
  }, [messages]);
  //#endregion

  return (
    <>
      {/* #region per-role-dispatch */}
      {messages.map((m) => {
        if (m.role === "user") {
          // Cast through the local input shape — UserBubble accepts a
          // simplified version of the ag-ui content union.
          return (
            <UserBubble
              key={m.id}
              content={m.content as Parameters<typeof UserBubble>[0]["content"]}
            />
          );
        }

        if (m.role === "assistant") {
          const toolCalls =
            "toolCalls" in m && Array.isArray(m.toolCalls) ? m.toolCalls : [];
          return (
            <AssistantBubble
              key={m.id}
              content={typeof m.content === "string" ? m.content : undefined}
            >
              {toolCalls.map((tc) => {
                const toolMessage = toolMessagesByCallId.get(tc.id);
                const node = renderToolCall({
                  toolCall: tc,
                  toolMessage,
                });
                return node ? <div key={tc.id}>{node}</div> : null;
              })}
            </AssistantBubble>
          );
        }

        if (m.role === "activity") {
          const node = renderActivityMessage(m);
          if (!node) return null;
          return <ActivityWrapper key={m.id}>{node}</ActivityWrapper>;
        }

        return null;
      })}
      {/* #endregion */}
    </>
  );
}

function CompleteChat() {
  const { agent } = useAgent({ agentId: AGENT_ID });
  const { copilotkit } = useCopilotKit();
  const [input, setInput] = useState("");

  const send = (text: string) => {
    if (!text.trim() || agent.isRunning) return;
    agent.addMessage({ id: crypto.randomUUID(), role: "user", content: text.trim() });
    setInput("");
    void copilotkit.runAgent({ agent }).catch((err) => console.error(err));
  };

  return (
    <Shell input={input} setInput={setInput} send={send} running={agent.isRunning}>
      <MessageList messages={agent.messages} />
    </Shell>
  );
}

// ── Bubble chrome (the page's, with stand-ins for its UI kit) ───────────────

//#region bubbles
export function AssistantBubble({
  content,
  children,
}: {
  content?: string;
  children?: React.ReactNode;
}) {
  const hasText = typeof content === "string" && content.trim().length > 0;
  const hasChildren = React.Children.count(children) > 0;
  if (!hasText && !hasChildren) return null;

  return (
    <div
      data-testid="headless-message-assistant"
      data-message-role="assistant"
      className="flex w-full items-start gap-3"
    >
      <Avatar className="h-8 w-8 shrink-0 border bg-muted text-muted-foreground">
        <AvatarFallback className="bg-muted text-muted-foreground">
          <Bot className="h-4 w-4" />
        </AvatarFallback>
      </Avatar>

      <div className="flex max-w-[calc(100%-2.75rem)] flex-1 flex-col items-start gap-2">
        {hasText && (
          <div
            className={cn(
              "max-w-[90%] rounded-2xl rounded-tl-sm px-4 py-2.5 text-sm leading-relaxed shadow-sm",
              "bg-muted text-foreground",
            )}
          >
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{content as string}</ReactMarkdown>
          </div>
        )}
        {hasChildren && (
          <div className="flex w-full max-w-full flex-col gap-2">{children}</div>
        )}
      </div>
    </div>
  );
}

export function UserBubble({ content }: { content: string | MultimodalPart[] }) {
  const { text, attachments } = splitContent(content);
  const hasText = text.trim().length > 0;
  const hasAttachments = attachments.length > 0;
  if (!hasText && !hasAttachments) return null;

  return (
    <div
      data-testid="headless-message-user"
      data-message-role="user"
      className="flex w-full items-start gap-3 flex-row-reverse"
    >
      <Avatar className="h-8 w-8 shrink-0 border bg-primary text-primary-foreground">
        <AvatarFallback className="bg-primary text-primary-foreground">
          <User className="h-4 w-4" />
        </AvatarFallback>
      </Avatar>

      <div className="flex max-w-[80%] flex-col items-end gap-2">
        {hasAttachments && (
          <div className="flex flex-wrap justify-end gap-2">
            {attachments.map((a) => (
              <AttachmentChip key={a.id} attachment={a} />
            ))}
          </div>
        )}
        {hasText && (
          <div
            className={cn(
              "rounded-2xl rounded-tr-sm px-4 py-2.5 text-sm leading-relaxed shadow-sm",
              "bg-primary text-primary-foreground",
            )}
          >
            <p className="whitespace-pre-wrap break-words">{text}</p>
          </div>
        )}
      </div>
    </div>
  );
}

function splitContent(content: string | MultimodalPart[]): {
  text: string;
  attachments: Attachment[];
} {
  if (typeof content === "string") {
    return { text: content, attachments: [] };
  }
  let text = "";
  const attachments: Attachment[] = [];
  let i = 0;
  for (const part of content) {
    if (part.type === "text") {
      text += part.text;
      continue;
    }
    const meta = (part.metadata ?? {}) as {
      filename?: string;
      size?: number;
    };
    attachments.push({
      id: `${part.type}-${i++}`,
      type: part.type,
      source: part.source,
      filename: meta.filename,
      size: meta.size,
      status: "ready",
    });
  }
  return { text, attachments };
}
//#endregion

// ── Stand-ins for what the page imports from its demo UI kit ────────────────

type MultimodalPart = { type: string; text?: string; source?: unknown; metadata?: unknown };
type Attachment = {
  id: string;
  type: string;
  source?: unknown;
  filename?: string;
  size?: number;
  status: "ready";
};
const cn = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");
const Avatar = ({ className, children }: { className?: string; children: React.ReactNode }) => (
  <div className={cn("flex items-center justify-center rounded-full", className)}>{children}</div>
);
const AvatarFallback = ({ children }: { className?: string; children: React.ReactNode }) => (
  <>{children}</>
);
const Bot = (_: { className?: string }) => <span>🤖</span>;
const User = (_: { className?: string }) => <span>🙂</span>;
const AttachmentChip = ({ attachment }: { attachment: Attachment }) => (
  <span className="rounded border px-2 py-0.5 text-xs">{attachment.filename ?? attachment.type}</span>
);
const ActivityWrapper = ({ children }: { children: React.ReactNode }) => (
  <div className="w-full">{children}</div>
);

function Shell({
  children,
  input,
  setInput,
  send,
  running,
}: {
  children: React.ReactNode;
  input: string;
  setInput: (v: string) => void;
  send: (t: string) => void;
  running: boolean;
}) {
  return (
    <div className="flex h-full flex-col">
      <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-6">{children}</div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="flex gap-2 border-t border-slate-200 p-3 dark:border-slate-800"
      >
        <input
          data-testid="headless-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message…"
          className="flex-1 rounded-md border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
        />
        <button
          type="submit"
          disabled={running}
          className="rounded-md bg-slate-900 px-4 py-2 text-sm text-white disabled:opacity-50 dark:bg-slate-100 dark:text-slate-900"
        >
          {running ? "…" : "Send"}
        </button>
      </form>
    </div>
  );
}

export default function Page() {
  useWeatherRenderer();
  const [tab, setTab] = useState<"simple" | "complete">("simple");

  return (
    <DemoFrame parentPath="/custom-look-and-feel/headless-ui" subtitle={`agent: ${AGENT_ID}`}>
      <div className="flex h-full flex-col">
        <div className="flex gap-1 border-b border-slate-200 px-4 py-2 dark:border-slate-800">
          {(["simple", "complete"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`rounded-md px-3 py-1 text-sm ${
                tab === t
                  ? "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900"
                  : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              }`}
            >
              {t === "simple" ? "Minimal" : "Complete"}
            </button>
          ))}
        </div>
        <div className="min-h-0 flex-1">
          {tab === "simple" ? <SimpleChat /> : <CompleteChat />}
        </div>
      </div>
    </DemoFrame>
  );
}
