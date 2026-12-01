import { RouteNotes } from "@/components/route-notes";

export default function Page() {
  return (
    <RouteNotes
      path="/prebuilt-components/chat-controls"
      what={
        <>
          <p>
            Three tabs, one per section of the page. <strong>Controlled</strong>:{" "}
            <code>open</code> + <code>onOpenChange</code> on the sidebar, driven by
            a button outside it. <strong>Context</strong>: the page&apos;s{" "}
            <code>OpenChatButton</code>, rendered as a sibling of a popup with{" "}
            <code>defaultOpen=&#123;false&#125;</code>. <strong>Feedback</strong>:
            thumbs on the assistant message slot, logged to a panel.
          </p>
        </>
      }
      tryIt={{
        prompts: ["Say hi in five words."],
        expect:
          "Controlled: 'Ask the assistant' opens the sidebar. Feedback: 👍 under a reply logs 'feedback: up on resp_…'. Context: see the finding below — the popup starts open.",
        fail: "No thumbs buttons means the handlers did not reach the assistant message slot.",
      }}
      findings={[
        {
          title: "defaultOpen={false} is ignored in development",
          tone: "warn",
          body: (
            <>
              <p>
                The popup opens on first render anyway. Measured: with React
                StrictMode off (<code>reactStrictMode: false</code>) it starts
                closed; with Next&apos;s default (StrictMode on in{" "}
                <code>next dev</code>) it starts open.
              </p>
              <p className="mt-2">
                Cause, read from react-core 1.83.0: with an explicit default the
                configuration provider starts at <code>false</code>, but an effect
                then adopts the <em>parent</em> provider&apos;s{" "}
                <code>isModalOpen</code> (default <code>true</code>). It skips its
                first run with a ref, and StrictMode&apos;s double effect
                invocation spends that skip, so the second run copies{" "}
                <code>true</code> in.
              </p>
            </>
          ),
        },
        {
          title: "A sibling OpenChatButton disagrees with the popup",
          tone: "warn",
          body: (
            <p>
              The page says to call <code>setModalOpen</code> &quot;from anywhere
              inside the provider&quot;. Under <code>&lt;CopilotKit&gt;</code> a
              sibling does find a provider and does drive the popup — but it reads
              the root one. With StrictMode off, the popup is closed while the
              button says <em>Close chat</em>; the first click is a visible
              no-op, and only the second opens it. The two states only line up
              after the first write.
            </p>
          ),
        },
        {
          title: "analytics is undefined",
          body: (
            <p>
              The feedback snippet calls <code>analytics.track(...)</code>. A
              stand-in writes to the panel instead. The handlers themselves work
              as documented and receive the assistant message.
            </p>
          ),
        },
      ]}
      sources={[
        { title: "Controlled open state", file: "frontend/src/app/prebuilt-components/chat-controls/demo-chat/page.tsx", region: "controlled" },
        { title: "OpenChatButton", file: "frontend/src/app/prebuilt-components/chat-controls/demo-chat/page.tsx", region: "open-chat-button" },
        { title: "Feedback handlers", file: "frontend/src/app/prebuilt-components/chat-controls/demo-chat/page.tsx", region: "feedback" },
      ]}
    />
  );
}
