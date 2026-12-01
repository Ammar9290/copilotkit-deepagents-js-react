import { RouteNotes } from "@/components/route-notes";

export default function Page() {
  return (
    <RouteNotes
      path="/custom-look-and-feel/slots"
      what={
        <p>
          Every slot snippet on the page, one tab each: the teaching extracts
          (welcome screen, assistant message, disclaimer), a Tailwind class
          string, a props override, a whole custom message view, a three-deep
          copy button, a wrapped tool-calls view, and labels.
        </p>
      }
      tryIt={{
        prompts: ["Say hi in five words."],
        expect:
          "Page's extracts: a gradient welcome card, then replies inside an indigo 'SLOT' card, with the tagged disclaimer under the input. Copy button: a plain 'Copy' text button under each reply.",
      }}
      findings={[
        {
          title: "The custom-component example does not compile",
          tone: "warn",
          body: (
            <>
              <p>
                <code>const CustomMessageView = (&#123; messages, isRunning &#125;)
                =&gt; …</code> gives three errors under <code>strict</code>:
                implicit-any on both destructured props (TS7031), implicit-any on{" "}
                <code>msg</code> (TS7006), and the component is not assignable to
                the slot because it lacks the <code>Cursor</code> static the slot
                type requires (TS2322).
              </p>
              <p className="mt-2">
                It renders fine at runtime. The page&apos;s own extracts dodge the
                slot-type problem with <code>as unknown as typeof …</code> casts;
                this example does not, and nothing says the cast is required.
              </p>
            </>
          ),
        },
        {
          title: "The props-override example does not compile",
          tone: "warn",
          body: (
            <p>
              <code>&quot;data-testid&quot;: &quot;message-view&quot;</code> is not a
              known prop of the messageView slot type (TS2353), although the
              prose offers data attributes as the use case.
            </p>
          ),
        },
        {
          title: "The teaching extracts are cut off",
          body: (
            <p>
              The same file is printed three times, each copy ending mid-function.
              The three custom components are <code>declare const</code>d, never
              defined, and the <code>&lt;CopilotChat&gt;</code> they feed is never
              shown. The components and final JSX in that tab are this repo&apos;s.
            </p>
          ),
        },
      ]}
      sources={[
        { title: "Page's extracts", file: "frontend/src/app/custom-look-and-feel/slots/demo-chat/page.tsx", region: "page-extracts" },
        { title: "Custom component (does not compile as printed)", file: "frontend/src/app/custom-look-and-feel/slots/demo-chat/page.tsx", region: "custom-message-view" },
        { title: "Props override", file: "frontend/src/app/custom-look-and-feel/slots/demo-chat/page.tsx", region: "props-override" },
        { title: "Tool calls view", file: "frontend/src/app/custom-look-and-feel/slots/demo-chat/page.tsx", region: "tool-calls-view" },
      ]}
    />
  );
}
