import { RouteNotes } from "@/components/route-notes";

export default function Page() {
  return (
    <RouteNotes
      path="/custom-look-and-feel/headless-ui"
      what={
        <p>
          A chat with no CopilotKit UI at all. <strong>Minimal</strong> is the
          page&apos;s <code>useAgent</code> + <code>useCopilotKit</code> composer
          over a <code>.map()</code> of messages. <strong>Complete</strong> adds
          its tool-call composition: <code>useRenderToolCall</code> fed the
          matching tool message, and <code>useRenderActivityMessage</code> for
          activity rows.
        </p>
      }
      tryIt={{
        prompts: ["What's the weather in Rome?"],
        expect:
          "Minimal: text only, no tool row (as the page says). Complete: a blue 'get_weather(Rome) — complete' card inside the assistant bubble, then the reply.",
        fail: "A tool card stuck on 'inProgress' means the tool message was not matched by toolCallId.",
      }}
      findings={[
        {
          title: "The snippets lean on code the page never shows",
          body: (
            <p>
              <code>visible</code> in the minimal list is undefined. The bubbles
              import <code>Avatar</code>, <code>AvatarFallback</code>,{" "}
              <code>Bot</code>, <code>User</code>, <code>cn</code>,{" "}
              <code>AttachmentChip</code>, <code>MultimodalPart</code> and{" "}
              <code>Attachment</code> from the demo gallery&apos;s UI kit. The
              prose names a <code>useRenderedMessages</code> hook that the printed
              code never defines — its body is inline in the list. Small stand-ins
              are at the bottom of the demo file.
            </p>
          ),
        },
        {
          title: "A Python demo's log tag on a TypeScript page",
          body: (
            <p>
              The minimal snippet logs{" "}
              <code>[langgraph-python:headless-simple] runAgent failed</code>, a
              tag from the LangGraph Python gallery app, on the Deep Agents page.
            </p>
          ),
        },
      ]}
      sources={[
        { title: "Minimal: the two hooks", file: "frontend/src/app/custom-look-and-feel/headless-ui/demo-chat/page.tsx", region: "headless-simple" },
        { title: "Complete: indexing tool results", file: "frontend/src/app/custom-look-and-feel/headless-ui/demo-chat/page.tsx", region: "use-rendered-messages" },
        { title: "Complete: per-role dispatch", file: "frontend/src/app/custom-look-and-feel/headless-ui/demo-chat/page.tsx", region: "per-role-dispatch" },
      ]}
    />
  );
}
