import { RouteNotes } from "@/components/route-notes";

import { COMPONENTS_SHARED_FINDINGS } from "./shared-findings";

export default function Page() {
  return (
    <RouteNotes
      path="/generative-ui/components"
      what={
        <p>
          Two tabs. <strong>Page&apos;s setup</strong> is the &quot;Try it&quot;
          steps as printed: a <code>BuiltInAgent</code> on TanStack AI with its
          own runtime (mounted at <code>/api/copilotkit-genui</code>), the
          provider with <code>standardUI</code>, and a bare{" "}
          <code>&lt;CopilotChat /&gt;</code>. <strong>Deep Agent</strong> follows
          the page&apos;s &quot;Already have CopilotKit running? Do step 3
          only&quot;: the Quickstart&apos;s Deep Agent with the provider&apos;s{" "}
          <code>generativeUI</code> prop added.
        </p>
      }
      tryIt={{
        prompts: ["Compare the Starter, Team, and Enterprise plans in a table"],
        expect:
          "Page's setup: an error — the run fails with \"chat() needs a threadId\". Deep Agent: either a table surface or a plain markdown table, depending on the run.",
      }}
      findings={[
        {
          title: "The page's Try it does not run",
          tone: "warn",
          body: (
            <p>
              Step 2&apos;s <code>chat(&#123; adapter, messages, systemPrompts,
              tools, abortController &#125;)</code> fails to compile against the{" "}
              <code>@tanstack/ai</code> its unpinned <code>npm install</code>{" "}
              resolves (1.0.1): TS2345, <code>threadId</code> is required. At
              runtime every run ends in{" "}
              <code>RUN_ERROR: chat() needs a threadId</code>. Left as printed.
            </p>
          ),
        },
        {
          title: "It is not a Deep Agent",
          tone: "warn",
          body: (
            <p>
              The Deep Agents page&apos;s only worked example is a{" "}
              <code>BuiltInAgent</code> calling OpenAI through TanStack AI, with{" "}
              <code>gpt-5.5</code>. No <code>createDeepAgent</code>, no
              LangGraph, no TypeScript agent-side instruction.
            </p>
          ),
        },
        ...COMPONENTS_SHARED_FINDINGS,
      ]}
      sources={[
        { title: "The page's runtime (verbatim, mount path changed)", file: "frontend/src/app/api/copilotkit-genui/[[...slug]]/route.ts", region: "genui-runtime" },
        { title: "Page's setup", file: "frontend/src/app/generative-ui/components/demo-chat/page.tsx", region: "page-setup" },
        { title: "Deep Agent, step 3 only", file: "frontend/src/app/generative-ui/components/demo-chat/page.tsx", region: "deep-agent-step-3" },
      ]}
    />
  );
}
