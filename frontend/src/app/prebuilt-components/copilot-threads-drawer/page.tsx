import { RouteNotes } from "@/components/route-notes";

export default function Page() {
  return (
    <RouteNotes
      path="/prebuilt-components/copilot-threads-drawer"
      what={
        <p>
          The drawer and a chat inside one{" "}
          <code>CopilotChatConfigurationProvider</code>, plus the section this
          sync added: a &quot;New conversation&quot; button of your own. Two
          tabs — the provider owns the thread and the button calls{" "}
          <code>startNewThread()</code>; or the app owns <code>threadId</code>{" "}
          and the drawer&apos;s <code>onThreadSelect</code> /{" "}
          <code>onNewThread</code> write it back.
        </p>
      }
      tryIt={{
        prompts: ["In one sentence, what is a deep agent?"],
        expect:
          "The reply streams, the conversation gets a row in the drawer after its first run, and the header's New conversation button changes the threadId readout and clears the transcript — in both tabs.",
        fail: "'Loading threads…' forever — the runtime is refusing GET /threads; see the first finding.",
      }}
      findings={[
        {
          title: "Without identity, the thread list 403s silently",
          tone: "warn",
          body: (
            <>
              <p>
                From runtime 1.83, a runtime with no <code>identifyUser</code>{" "}
                answers <code>GET /threads</code> with 403 (
                <code>thread_access_not_configured</code>). The drawer does not
                show the error — it sits on &quot;Loading threads…&quot;. The only
                trace is a server log line.
              </p>
              <p className="mt-2">
                The page only ever configures identity together with
                Intelligence. This harness has no Intelligence key, so it passes{" "}
                <code>identifyUser</code> to the SSE runtime too — not on any page
                — which is what lets the in-memory runner list threads here.
              </p>
            </>
          ),
        },
        {
          title: "The new button section works as written",
          body: (
            <p>
              Measured in both tabs: one message, then the header button — the{" "}
              <code>threadId</code> changes, the transcript clears, and no
              warning is logged. The controlled variant&apos;s{" "}
              <code>onThreadSelect</code> / <code>onNewThread</code> props exist
              and fire.
            </p>
          ),
        },
        {
          title: "The page's providers name no agent",
          body: (
            <p>
              The new snippet&apos;s <code>&lt;CopilotKitProvider&gt;</code> and{" "}
              <code>&lt;CopilotChatConfigurationProvider&gt;</code> carry no{" "}
              <code>agentId</code>, which resolves to <code>&quot;default&quot;</code>{" "}
              — not registered by the Quickstart. This route sets{" "}
              <code>agentId</code> on the configuration provider, the place the
              page&apos;s own &quot;Which agent&apos;s threads&quot; section names.
            </p>
          ),
        },
      ]}
      sources={[
        { title: "New conversation button", file: "frontend/src/app/prebuilt-components/copilot-threads-drawer/demo-chat/page.tsx", region: "new-conversation-button" },
        { title: "Controlled threadId", file: "frontend/src/app/prebuilt-components/copilot-threads-drawer/demo-chat/page.tsx", region: "controlled-chat" },
        { title: "Runtime (identity in SSE mode)", file: "frontend/src/lib/intelligence-runtime.ts" },
      ]}
    />
  );
}
