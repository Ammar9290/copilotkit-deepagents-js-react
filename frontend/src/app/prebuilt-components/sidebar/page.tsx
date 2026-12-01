import { RouteNotes } from "@/components/route-notes";

export default function Page() {
  return (
    <RouteNotes
      path="/prebuilt-components/sidebar"
      what={
        <p>
          The docked chat, opened by default, beside a stand-in for your main
          content. The page&apos;s three-element tree — content, sidebar,
          suggestions — with its props unchanged.
        </p>
      }
      tryIt={{
        prompts: ["What's the weather in Oslo?"],
        expect: "The sidebar is open on load, answers that Oslo is sunny, and its toggle closes and reopens it without losing the conversation.",
        fail: "No sidebar on load means defaultOpen was not honoured.",
      }}
      findings={[
        {
          title: "Agent slug and two components are undefined",
          tone: "warn",
          body: (
            <p>
              <code>agentId=&quot;prebuilt-sidebar&quot;</code> is a demo-gallery
              slug; <code>&lt;MainContent /&gt;</code> and{" "}
              <code>&lt;Suggestions /&gt;</code> are used and never shown. The
              route substitutes <code>sample_agent</code> and writes the smallest
              version of each component its name implies.
            </p>
          ),
        },
      ]}
      sources={[
        { title: "The demo", file: "frontend/src/app/prebuilt-components/sidebar/demo-chat/page.tsx" },
      ]}
    />
  );
}
