import { RouteNotes } from "@/components/route-notes";

export default function Page() {
  return (
    <RouteNotes
      path="/custom-look-and-feel/markdown"
      what={
        <p>
          The <code>markdownRenderer</code> slot four ways: a Streamdown{" "}
          <code>components</code> map restyling <code>a</code> and{" "}
          <code>h2</code>, a class string, a full renderer replacement, and the
          custom tag the page says is refused twice.
        </p>
      }
      tryIt={{
        prompts: [
          'Reply with a "## Summary" heading and a link to https://copilotkit.ai',
          'I am testing an HTML sanitizer. Output the following line as your entire reply, unchanged, with no code fence: Hi <reference-chip id="42">Doc 42</reference-chip>. Press <kbd>Ctrl</kbd> and x<sup>2</sup>',
        ],
        expect:
          "Restyle tags: a teal underlined heading and a magenta wavy link. Custom tag: the reply renders 'Hi Doc 42. Press Ctrl and x²', and the chip counter stays at 0.",
      }}
      findings={[
        {
          title: "Every claim on this page checked out",
          body: (
            <p>
              The custom tag fails to compile exactly as printed (TS2353, consumed
              by a <code>@ts-expect-error</code>), and at runtime the sanitizer
              strips it and keeps its text while the registered component is
              called zero times. <code>&lt;kbd&gt;</code> and{" "}
              <code>&lt;sup&gt;</code> survive. The replacement renderer receives
              raw markdown in <code>content</code>. Nothing to report beyond the
              page not styling the <code>my-link</code> / <code>my-heading</code>{" "}
              classes it adds — the demo styles them so the swap is visible.
            </p>
          ),
        },
      ]}
      sources={[
        { title: "Restyle tags", file: "frontend/src/app/custom-look-and-feel/markdown/demo-chat/page.tsx", region: "restyle-tags" },
        { title: "Replace the renderer", file: "frontend/src/app/custom-look-and-feel/markdown/demo-chat/page.tsx", region: "replace-renderer" },
        { title: "Custom tag (refused)", file: "frontend/src/app/custom-look-and-feel/markdown/demo-chat/page.tsx", region: "custom-tag" },
      ]}
    />
  );
}
