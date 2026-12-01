import { RouteNotes } from "@/components/route-notes";

import { REASONING_FINDINGS } from "./findings";

export default function Page() {
  return (
    <RouteNotes
      path="/generative-ui/reasoning"
      what={
        <p>
          The page&apos;s two chats behind a toggle: the built-in reasoning card,
          and its <code>ReasoningBlock</code> — an amber-tagged inline banner — in
          the <code>reasoningMessage</code> slot. <code>reasoning-block.tsx</code>{" "}
          is verbatim.
        </p>
      }
      tryIt={{
        prompts: ["How many primes are below 60? Think it through."],
        expect:
          "Custom tab: a 'REASONING' banner with the model's summary, then the answer (17).",
      }}
      findings={REASONING_FINDINGS}
      sources={[
        { title: "Default", file: "frontend/src/app/generative-ui/reasoning/demo-chat/page.tsx", region: "default" },
        { title: "Custom", file: "frontend/src/app/generative-ui/reasoning/demo-chat/page.tsx", region: "custom" },
        { title: "reasoning-block.tsx", file: "frontend/src/app/generative-ui/reasoning/demo-chat/reasoning-block.tsx" },
        { title: "The agent", file: "backend/src/reasoning.ts", region: "reasoning-agent" },
      ]}
    />
  );
}
