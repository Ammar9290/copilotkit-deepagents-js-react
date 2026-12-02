import { RouteNotes } from "@/components/route-notes";

export default function Page() {
  return (
    <RouteNotes
      path="/human-in-the-loop/headless"
      what={
        <p>
          The same interrupt resolved with no render slot. Two tabs: the
          page&apos;s &quot;preferred&quot; <code>HeadlessInterruptPanel</code>, where{" "}
          <code>useInterrupt(&#123; renderInChat: false &#125;)</code> returns an
          element and no chat is mounted; and its raw{" "}
          <code>useHeadlessInterrupt</code> hook over{" "}
          <code>agent.subscribe</code>, beside a chat.
        </p>
      }
      tryIt={{
        prompts: ["(press Book call, then a slot)"],
        expect:
          "Slot buttons replace Book call; picking one resumes the run and the agent's reply confirms the time. Both tabs.",
      }}
      findings={[
        {
          title: "The preferred panel cannot show the payload on LangGraph",
          tone: "warn",
          body: (
            <p>
              Its render reads <code>interrupt?.message</code>. On LangGraph&apos;s
              legacy <code>on_interrupt</code> flow, the useInterrupt page itself
              says <code>interrupt</code> is <code>null</code> — measured: the
              panel reads &quot;Pick a slot for <strong>a call</strong>&quot; (the
              fallback), while the raw hook on the same run shows the real topic.
              Resolving still works. The prose half-says this (&quot;where the
              framework pauses with a legacy custom event, it is a hand-rolled
              hook&quot;) and then calls the other one preferred.
            </p>
          ),
        },
        {
          title: "useHeadlessInterrupt is no longer printed",
          body: (
            <p>
              The raw panel calls <code>useHeadlessInterrupt</code> &quot;from the
              snippet&quot;, but the page no longer shows that hook. The harness
              keeps the version the page printed before.
            </p>
          ),
        },
      ]}
      sources={[
        { title: "renderInChat: false", file: "frontend/src/app/human-in-the-loop/headless/demo-chat/page.tsx", region: "headless-panel" },
        { title: "useHeadlessInterrupt", file: "frontend/src/app/human-in-the-loop/headless/demo-chat/page.tsx", region: "use-headless-interrupt" },
      ]}
    />
  );
}
