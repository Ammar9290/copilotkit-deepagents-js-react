import { RouteNotes } from "@/components/route-notes";

export default function Page() {
  return (
    <RouteNotes
      path="/generative-ui/mcp-apps"
      what={
        <p>
          <code>MCPAppsMiddleware</code> attached with <code>agent.use()</code> to
          a <code>LangGraphAgent</code> over the Quickstart&apos;s graph — the
          page&apos;s snippet — and a plain chat. Two tabs: the page&apos;s server
          URL as printed, and the same config with the path its redirect points
          to.
        </p>
      }
      tryIt={{
        prompts: ["Draw a simple flowchart in Excalidraw: Start -> Process -> End."],
        expect: "Corrected URL tab: Excalidraw's read_me and create_view run, and the diagram renders in the chat after a few seconds.",
        fail: "Page's config tab: the agent writes a .excalidraw file with its own filesystem tool and links a sandbox: path — no app appears.",
      }}
      findings={[
        {
          title: "The page's server URL yields no tools",
          tone: "warn",
          body: (
            <>
              <p>
                <code>url: &quot;https://mcp.excalidraw.com&quot;</code> answers{" "}
                <code>308 → /mcp</code>. The MCP client refuses the redirect, so
                the runtime logs <code>MCP tool discovery failed … unexpected
                redirect</code> and the agent runs with zero MCP tools. The
                browser shows no error; the Deep Agent improvises with{" "}
                <code>write_file</code> and claims it drew the chart.
              </p>
              <p className="mt-2">
                With <code>/mcp</code> appended, <code>read_me</code> and{" "}
                <code>create_view</code> arrive, an <code>mcp-apps</code> activity
                is emitted and the diagram renders. That one path segment is the
                whole difference between the two tabs.
              </p>
            </>
          ),
        },
        {
          title: "Step 1 links to another framework",
          body: (
            <p>
              &quot;Getting Started&quot; goes to <code>/langgraph/quickstart</code>{" "}
              and the starter is <code>coagents-starter</code>, not the Deep
              Agents Quickstart.
            </p>
          ),
        },
        {
          title: "Two harmless console warnings per call",
          body: (
            <p>
              &quot;The agent called the tool read_me / create_view, and no
              renderer is registered for it&quot; — the app renders through the
              activity, not the tool call, so these are noise.
            </p>
          ),
        },
      ]}
      sources={[
        { title: "The page's runtime config", file: "frontend/src/lib/intelligence-runtime.ts", region: "mcp-apps-runtime" },
        { title: "The demo", file: "frontend/src/app/generative-ui/mcp-apps/demo-chat/page.tsx" },
      ]}
    />
  );
}
