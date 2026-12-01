// src/app/demos/declarative-hashbrown/page.tsx
// https://docs.copilotkit.ai/deepagents/generative-ui/hashbrown — verbatim
// apart from the provider's two strings: the page's
// `/api/copilotkit-declarative-hashbrown` and `declarative-hashbrown-demo`
// exist only in the demo gallery, so this points at the harness runtime and
// its `hashbrown_agent`. The header is wrapped in this repo's DemoFrame.
"use client";

import { CopilotKit } from "@copilotkit/react-core/v2";

import { DemoFrame } from "@/components/demo-frame";

import { HashBrownDashboard } from "./hashbrown-renderer";
import { Chat } from "./chat";

//#region page
export default function ByocHashbrownDemoPage() {
  return (
    <DemoFrame parentPath="/generative-ui/hashbrown" subtitle="agent: hashbrown_agent">
      <CopilotKit
        runtimeUrl="/api/copilotkit"
        agent="hashbrown_agent"
        useSingleEndpoint={false}
      >
        <HashBrownDashboard>
          <div className="flex h-full flex-col gap-3 p-6">
            <header>
              <h1 className="text-lg font-semibold">Declarative UI: Hashbrown</h1>
              <p className="text-sm text-[var(--muted-foreground)]">
                Streaming structured output via <code>@hashbrownai/react</code>.
                The agent emits a catalog-constrained UI envelope that renders
                progressively as data streams.
              </p>
            </header>
            <div className="flex-1 overflow-hidden rounded-md border border-[var(--border)]">
              <Chat />
            </div>
          </div>
        </HashBrownDashboard>
      </CopilotKit>
    </DemoFrame>
  );
}
//#endregion
