import { RouteNotes } from "@/components/route-notes";

export default function Page() {
  return (
    <RouteNotes
      path="/generative-ui/open-generative-ui"
      what={
        <p>
          The page&apos;s two cells. Minimal: <code>openGenerativeUI</code> on the
          runtime, a plain chat, and the agent&apos;s HTML/CSS/JS streaming into a
          sandboxed iframe. Advanced: the same, plus the page&apos;s{" "}
          <code>sandboxFunctions</code> on the provider so generated JS can call
          the host.
        </p>
      }
      tryIt={{
        prompts: [
          "build me a simple greeting card",
          "Build a small calculator with digit buttons, + and =. When I press =, call Websandbox.connection.remote.evaluateExpression({ expression }) on the host and show the returned value.",
        ],
        expect:
          "Minimal: a styled card in the chat. Advanced: a calculator; pressing 1 + 2 = logs '[open-gen-ui/advanced] evaluateExpression 1+2 = 3' in the host console.",
        fail: "No iframe at all means generateSandboxedUi never reached the model — the middleware warning on the page.",
      }}
      findings={[
        {
          title: "The host function's description lies about its return",
          tone: "warn",
          body: (
            <p>
              <code>evaluateExpression</code> is described to the model as
              returning &quot;the numeric result&quot;; its handler returns{" "}
              <code>&#123; ok: true, value &#125;</code>. The model writes the
              iframe JS from the description, so the calculator displayed{" "}
              <code>[object Object]</code> — while the host log shows the call
              succeeded with <code>1+2 = 3</code>.
            </p>
          ),
        },
        {
          title: "The advanced snippet is cut and spliced",
          body: (
            <p>
              It stops after <code>&lt;/CopilotKit&gt;</code> with no closing{" "}
              <code>);</code> or <code>&#125;</code> and runs straight into{" "}
              <code>sandbox-functions.ts</code> with no heading. Its{" "}
              <code>Chat</code> and <code>./suggestions</code> are never shown.
            </p>
          ),
        },
        {
          title: "VISUALIZATION_DESIGN_SKILL is undefined",
          body: (
            <p>
              The minimal cell passes it as <code>designSkill</code>. The
              provider&apos;s types document a default when omitted, so it is
              omitted.
            </p>
          ),
        },
        {
          title: "The middleware remedy works for createDeepAgent",
          body: (
            <p>
              The warning lists <code>createAgent</code> and hand-built graphs.
              <code> createDeepAgent</code> takes the same{" "}
              <code>middleware</code> array, and{" "}
              <code>copilotkitMiddleware</code> there is enough.
            </p>
          ),
        },
      ]}
      sources={[
        { title: "Both cells", file: "frontend/src/app/generative-ui/open-generative-ui/demo-chat/page.tsx" },
        { title: "sandbox-functions.ts", file: "frontend/src/app/generative-ui/open-generative-ui/demo-chat/sandbox-functions.ts", region: "sandbox-functions" },
        { title: "The agent", file: "backend/src/openGenUi.ts", region: "open-gen-ui-agent" },
      ]}
    />
  );
}
