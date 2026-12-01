import { RouteNotes } from "@/components/route-notes";

export default function Page() {
  return (
    <RouteNotes
      path="/prebuilt-components/popup"
      what={
        <p>
          The floating launcher, opened by default, with the page&apos;s custom
          input placeholder. It overlays the page instead of reflowing it.
        </p>
      }
      tryIt={{
        prompts: ["What's the weather in Cairo?"],
        expect: 'An open popup whose composer reads "Ask the popup anything...", answering that Cairo is sunny. Closing it leaves a launcher bubble.',
      }}
      findings={[
        {
          title: "Agent slug and two components are undefined",
          tone: "warn",
          body: (
            <p>
              Same as the sidebar page: <code>prebuilt-popup</code> is a gallery
              slug, and <code>MainContent</code> / <code>Suggestions</code> are
              never shown.
            </p>
          ),
        },
      ]}
      sources={[
        { title: "The demo", file: "frontend/src/app/prebuilt-components/popup/demo-chat/page.tsx", region: "popup" },
      ]}
    />
  );
}
