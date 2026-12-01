import { RouteNotes } from "@/components/route-notes";

export default function Page() {
  return (
    <RouteNotes
      path="/custom-look-and-feel/css"
      what={
        <p>
          One chat, four scopes. Each tab wraps the same{" "}
          <code>&lt;CopilotChat&gt;</code> in a different block of the page&apos;s
          CSS, so the only variable is which block applies: its{" "}
          <code>theme.css</code>, its v2 shadcn tokens, its v1 class names, and
          its labels/icons props.
        </p>
      }
      tryIt={{
        prompts: ["Say hi in five words."],
        expect:
          "HALCYON: the user bubble is a mono paper card with a copper left rule and a → marker. v2 tokens: buttons/bubbles re-tint. v1 class names: the user bubble turns #007AFF.",
      }}
      findings={[
        {
          title: "CopilotKitCSSProperties is a v1 import",
          tone: "warn",
          body: (
            <p>
              The inline-variables example imports it from{" "}
              <code>@copilotkit/react-ui</code> — the deprecated v1 package every
              other page on this site tells you not to install. A v2-only app has
              nothing to import it from. The page&apos;s own callout then says
              the <code>--copilot-kit-*</code> variables it sets only style v1
              components anyway.
            </p>
          ),
        },
        {
          title: "Two class names in the reference table do not exist in v2",
          tone: "warn",
          body: (
            <p>
              Searched in the react-core 1.83.0 bundle: 10 of the 12 listed
              classes are emitted. <code>.copilotKitMarkdown</code> and{" "}
              <code>.copilotKitCodeBlock</code> appear zero times. Rules written
              against them match nothing.
            </p>
          ),
        },
        {
          title: "The icons prop does not exist on v2 CopilotChat",
          tone: "warn",
          body: (
            <p>
              &quot;Custom Icons&quot; passes <code>icons=&#123;&#123; openIcon,
              closeIcon &#125;&#125;</code>. v2 has no such prop; open/close icons
              are slots on the sidebar/popup toggle button. Left as printed with a{" "}
              <code>@ts-expect-error</code>, which the build consumes — an unused
              one would itself fail (TS2578).
            </p>
          ),
        },
        {
          title: "The Custom Fonts snippet is invalid CSS",
          tone: "warn",
          body: (
            <p>
              <code>font-family: &quot;Arial, sans-serif&quot;;</code> quotes the
              whole list, which names a single font family literally called
              &quot;Arial, sans-serif&quot;. No such font exists, so the browser
              falls back to its default. Unquoted (
              <code>font-family: Arial, sans-serif;</code>) is what was meant.
            </p>
          ),
        },
        {
          title: "The page's own theme.css is shown in two pieces",
          body: (
            <p>
              The palette block and the user-message block are the only parts
              printed. Both are verbatim here and both work on v2 — the{" "}
              <code>[class*=&quot;bg-muted&quot;]</code> hook still matches.
            </p>
          ),
        },
      ]}
      sources={[
        { title: "The demo", file: "frontend/src/app/custom-look-and-feel/css/demo-chat/page.tsx" },
        { title: "theme.css", file: "frontend/src/app/custom-look-and-feel/css/demo-chat/theme.css" },
      ]}
    />
  );
}
