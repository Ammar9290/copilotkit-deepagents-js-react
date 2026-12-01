import type { Finding } from "@/components/route-notes";

/** Findings that hold for every page under Components and surfaces. */
export const COMPONENTS_SHARED_FINDINGS: Finding[] = [
  {
    title: "The generative-ui import breaks the whole Next app without maplibre-gl",
    tone: "warn",
    body: (
      <>
        <p>
          Importing <code>@copilotkit/react-core/v2/generative-ui</code> — every
          snippet on these pages does — fails the Next.js 16 dev build with{" "}
          <code>Module not found: Can&apos;t resolve &apos;maplibre-gl&apos;</code>.
          Measured: with that one unresolved module, <em>every</em> route in the
          app returned 500, Quickstart included.
        </p>
        <p className="mt-2">
          The Components page&apos;s install step lists four packages and not
          this one. The Standard catalog page calls it optional (&quot;Without
          it, the map shows a list of the places&quot;). It is not optional in a
          Next app. This repo installs <code>maplibre-gl</code> — the command
          the Standard catalog page prints — so the rest of the app stays up.
        </p>
      </>
    ),
  },
  {
    title: "No page shows a Deep Agent, or a TypeScript agent of any kind",
    tone: "warn",
    body: (
      <p>
        The only setup is a <code>BuiltInAgent</code> on TanStack AI. For agents
        the pages say only &quot;For a LangGraph Python agent, add{" "}
        <code>CopilotKitMiddleware</code>&quot;. The demos here use the
        Quickstart&apos;s TypeScript Deep Agent unchanged, which already has{" "}
        <code>copilotkitMiddleware</code>: measured, it is offered{" "}
        <code>render_ui</code> and uses it in some runs (a real table, a real
        ProductCard) and answers in plain markdown in others.
      </p>
    ),
  },
  {
    title: "Links that drop the /deepagents prefix",
    body: (
      <p>
        Several links point at <code>/generative-ui/components/standard-catalog</code>{" "}
        (and its <code>#replace-a-component</code> / <code>#drop-components</code>{" "}
        anchors) without <code>/deepagents</code>, leaving the Deep Agents docs.
      </p>
    ),
  },
  {
    title: "Harness glue on these routes",
    body: (
      <p>
        Each demo nests the page&apos;s <code>&lt;CopilotKitProvider&gt;</code>{" "}
        inside this app&apos;s root <code>&lt;CopilotKit&gt;</code>, whose chat
        configuration resolves to agent <code>&quot;default&quot;</code> and
        outranks the nested provider&apos;s <code>agentId</code> — every demo
        crashed with &quot;Agent &apos;default&apos; not found&quot; until an{" "}
        <code>AgentScope</code> restated the agent. The page puts its provider
        at the app root, where this does not arise. Snippets with undefined names
        are compiled with pinned <code>@ts-expect-error</code>s and never run;
        a snippet that crashes when mounted is shown inside an error box.
      </p>
    ),
  },
];
