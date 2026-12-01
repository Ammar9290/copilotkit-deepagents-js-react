"use client";

import { CopilotChat } from "@copilotkit/react-core/v2";
import { useEffect, useState } from "react";

import { DemoFrame } from "@/components/demo-frame";

const AGENT_ID = "sample_agent";

/**
 * https://docs.copilotkit.ai/deepagents/custom-look-and-feel/markdown
 *
 * The page's four snippets, a tab each, plus a fifth that registers the custom
 * tag the page says is refused twice — once by the type, once by the sanitizer.
 * The `@ts-expect-error` there is the first check; the second is visible in
 * the chat (the tag is stripped, its text kept, and the component never runs).
 */

//#region restyle-tags
function TagsChat() {
  return (
    <CopilotChat
      agentId={AGENT_ID}
      className="h-full"
      messageView={{
        assistantMessage: {
          markdownRenderer: {
            components: {
              a: ({ node, children, ...props }) => (
                <a {...props} className="my-link">
                  {children}
                </a>
              ),
              h2: ({ node, children, ...props }) => (
                <h2 {...props} className="my-heading">
                  {children}
                </h2>
              ),
            },
          },
        },
      }}
    />
  );
}
//#endregion

//#region restyle-block
function BlockChat() {
  return (
    <CopilotChat
      agentId={AGENT_ID}
      className="h-full"
      messageView={{
        assistantMessage: { markdownRenderer: "text-sm leading-7" },
      }}
    />
  );
}
//#endregion

//#region replace-renderer
const PlainText = ({ content }: { content: string }) => (
  <pre className="whitespace-pre-wrap">{content}</pre>
);

function PlainTextChat() {
  return (
    <CopilotChat
      agentId={AGENT_ID}
      className="h-full"
      messageView={{ assistantMessage: { markdownRenderer: PlainText } }}
    />
  );
}
//#endregion

//#region custom-tag
function CustomTagChat({ onChipRendered }: { onChipRendered: () => void }) {
  return (
    <CopilotChat
      agentId={AGENT_ID}
      className="h-full"
      messageView={{
        assistantMessage: {
          markdownRenderer: {
            components: {
              // @ts-expect-error -- TS2353, exactly as the page prints it:
              // '"reference-chip"' does not exist in type 'Components'.
              "reference-chip": function ReferenceChip({
                children,
              }: {
                children?: React.ReactNode;
              }) {
                useEffect(onChipRendered, []);
                return <span className="rounded bg-amber-200 px-1">{children}</span>;
              },
            },
          },
        },
      }}
    />
  );
}
//#endregion

const PROMPT_HINT: Record<string, string> = {
  tags: 'Reply with a "## Summary" heading and a link to https://copilotkit.ai',
  block: "Give me three short bullet points about deep agents.",
  plain: "Reply with a markdown table of two planets and their moons.",
  chip:
    'Reply with exactly: Hi <reference-chip id="42">Doc 42</reference-chip>. Press <kbd>Ctrl</kbd> and x<sup>2</sup>',
};

export default function Page() {
  const [tab, setTab] = useState<"tags" | "block" | "plain" | "chip">("tags");
  const [chipCalls, setChipCalls] = useState(0);

  const tabs = [
    ["tags", "Restyle tags"],
    ["block", "Class string"],
    ["plain", "Replace renderer"],
    ["chip", "Custom tag"],
  ] as const;

  return (
    <DemoFrame parentPath="/custom-look-and-feel/markdown" subtitle={`agent: ${AGENT_ID}`}>
      {/* The page's components add `my-link` / `my-heading`; it never styles
          them, so the demo does, loudly enough to see. */}
      <style>{`
        .my-link { color: #c026d3; font-weight: 700; text-decoration: wavy underline; }
        .my-heading { color: #0d9488; border-bottom: 2px solid #0d9488; }
      `}</style>
      <div className="flex h-full flex-col">
        <div className="flex flex-wrap items-center gap-1 border-b border-slate-200 px-4 py-2 dark:border-slate-800">
          {tabs.map(([id, label]) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`rounded-md px-3 py-1 text-sm ${
                tab === id
                  ? "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900"
                  : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              }`}
            >
              {label}
            </button>
          ))}
          <span className="ml-auto truncate text-xs text-slate-500">
            try: <code>{PROMPT_HINT[tab]}</code>
          </span>
        </div>
        {tab === "chip" && (
          <p
            data-testid="chip-calls"
            className="border-b border-slate-200 px-4 py-1 text-xs text-slate-500 dark:border-slate-800"
          >
            reference-chip component calls: {chipCalls}
          </p>
        )}
        <div key={tab} className="min-h-0 flex-1">
          {tab === "tags" && <TagsChat />}
          {tab === "block" && <BlockChat />}
          {tab === "plain" && <PlainTextChat />}
          {tab === "chip" && <CustomTagChat onChipRendered={() => setChipCalls((n) => n + 1)} />}
        </div>
      </div>
    </DemoFrame>
  );
}
