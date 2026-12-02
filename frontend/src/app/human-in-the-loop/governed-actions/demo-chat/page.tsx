"use client";

import {
  CopilotChat,
  useHumanInTheLoop,
  useInterrupt,
} from "@copilotkit/react-core/v2";
import { useEffect } from "react";
import { z } from "zod";

import { DemoFrame } from "@/components/demo-frame";
const SINGLE_AGENT_ID = "interrupt_agent";

/**
 * Governed Action Approval UI — both of the page's variants, mounted together.
 *
 * `useHumanInTheLoop` (the tool-call variant) is the one that fires here: the
 * model calls `approve_governed_action` and the card renders.
 *
 * `useInterrupt` (the page's lead variant) is mounted verbatim but cannot fire.
 * The page publishes only the consuming half — no backend that pauses a run
 * and attaches `interrupt.metadata.action` — and no agent in this repo does.
 * Two further gaps sit behind that one, both left as published:
 *   - The snippet passes no `agentId` and this repo's provider names none, so
 *     the hook resolves to the `"default"` agent, which does not exist here.
 *   - The page now also reads `event.value` (the LangGraph custom-event
 *     shape) via `parseInterruptValue`. Its backend is a Python
 *     `send_email` tool only; no TypeScript agent here emits that action.
 * See the route page.
 *
 * The page is byte-identical under all five framework prefixes, so this is the
 * same implementation Agno-react and Mastra-react carry, with the one
 * translation each repo's zod version forces.
 */

// [1] governed actions: the action envelope
// [!code highlight]
type GovernedAction = {
  id: string;
  summary: string;
  tool: string;
  reference: string;
  verdict: "allow" | "deny" | "require_approval";
  arguments: Record<string, unknown>;
};

const governedActionSchema = z.object({
  id: z.string(),
  summary: z.string(),
  tool: z.string(),
  reference: z.string(),
  verdict: z.enum(["allow", "deny", "require_approval"]),
  arguments: z.record(z.unknown()),
});

// [2] governed actions: the approval card
// [!code highlight]
function GovernedActionCard({
  action,
  onApprove,
  onReject,
  onBlock,
}: {
  action: GovernedAction;
  onApprove: () => void;
  onReject: () => void;
  onBlock: () => void;
}) {
  // Published with this dependency array. `onApprove` and `onBlock` are called
  // and neither is listed. Kept verbatim, warning and all: the omission is the
  // finding, and silencing it would hide what a reader copying this page gets.
  useEffect(() => {
    if (action.verdict === "allow") onApprove();
    if (action.verdict === "deny") onBlock();
  }, [action.id, action.verdict]);

  const status =
    action.verdict === "allow"
      ? "Allowed by policy"
      : action.verdict === "deny"
        ? "Blocked by policy"
        : "User approval required";

  return (
    <section className="my-2 rounded-lg border border-slate-200 p-4 shadow-sm dark:border-slate-700">
      <div className="space-y-1">
        <p className="text-sm font-medium">{status}</p>
        <h3 className="text-base font-semibold">{action.summary}</h3>
        <p className="text-sm text-slate-500">Tool: {action.tool}</p>
        <p className="text-sm text-slate-500">Reference: {action.reference}</p>
      </div>

      <pre className="mt-3 overflow-auto rounded bg-slate-950 p-3 text-xs text-slate-100">
        {JSON.stringify(action.arguments, null, 2)}
      </pre>

      {action.verdict === "require_approval" && (
        <div className="mt-4 flex gap-2">
          <button
            type="button"
            onClick={onApprove}
            className="rounded-md bg-[var(--harness-accent)] px-3 py-1.5 text-sm font-medium text-white"
          >
            Approve and run
          </button>
          <button
            type="button"
            onClick={onReject}
            className="rounded-md border border-slate-300 px-3 py-1.5 text-sm font-medium dark:border-slate-600"
          >
            Reject
          </button>
        </div>
      )}
    </section>
  );
}

// [4] governed actions: inline approval with useInterrupt
// [!code highlight]
function GovernedActionApproval() {
  useInterrupt({
    agentId: SINGLE_AGENT_ID,
    // @ts-expect-error -- TS2322, the page's code as printed: `render` returns
    // `null` when there is no action, and the prop is typed to return a
    // ReactElement. An unused annotation would itself fail (TS2578).
    render: ({ event, interrupt, resolve, cancel }) => {
      const action = (interrupt?.metadata?.action ??
        parseInterruptValue(event.value)?.action) as GovernedAction | undefined;

      if (!action) {
        return null;
      }

      return (
        <GovernedActionCard
          action={action}
          onApprove={() =>
            resolve({
              approved: true,
              actionId: action.id,
              reference: action.reference,
            })
          }
          onReject={() =>
            resolve({
              approved: false,
              actionId: action.id,
              reference: action.reference,
            })
          }
          onBlock={() => cancel()}
        />
      );
    },
  });

  return null;
}

// A custom-event interrupt can send its value as a JSON string.
function parseInterruptValue(value: unknown): { action?: unknown } | undefined {
  if (typeof value !== "string") return value as { action?: unknown } | undefined;
  try {
    return JSON.parse(value);
  } catch {
    return undefined;
  }
}

export default function Page() {
  // The generic is supplied explicitly: this hook does not infer its arg type
  // from `parameters`, it defaults to `Record<string, unknown>`, which makes
  // every `args.` access unusable in JSX.
  // [3] governed actions: register the approval tool
  // [!code highlight]
  useHumanInTheLoop<GovernedAction>({
    name: "approve_governed_action",
    description:
      "Ask the user to approve a governed side-effect action before it runs.",
    parameters: governedActionSchema,
    render: ({ args, status, respond }) => {
      if (status !== "executing" || !respond) {
        return <></>;
      }

      return (
        <GovernedActionCard
          action={args}
          onApprove={() =>
            respond({
              approved: true,
              actionId: args.id,
              reference: args.reference,
            })
          }
          onReject={() =>
            respond({
              approved: false,
              actionId: args.id,
              reference: args.reference,
            })
          }
          onBlock={() =>
            respond({
              approved: false,
              actionId: args.id,
              reference: args.reference,
            })
          }
        />
      );
    },
  });

  return (
    <DemoFrame
      parentPath="/human-in-the-loop/governed-actions"
      subtitle="approve_governed_action — the run waits on your verdict"
    >
      {/* The page does not say where to mount this; it renders nothing itself. */}
      <GovernedActionApproval />
      <CopilotChat
        agentId="sample_agent"
        labels={{
          welcomeMessageText:
            'Try "Send an invoice reminder to acme@example.com — ask me to approve it first."',
        }}
      />
    </DemoFrame>
  );
}
