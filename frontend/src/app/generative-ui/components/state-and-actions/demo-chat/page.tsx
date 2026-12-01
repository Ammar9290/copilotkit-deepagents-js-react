"use client";

import { CopilotChat, CopilotKitProvider } from "@copilotkit/react-core/v2";

import { AgentScope } from "@/components/agent-scope";
import { DemoFrame } from "@/components/demo-frame";

import { shopUI } from "./catalog";

/**
 * https://docs.copilotkit.ai/deepagents/generative-ui/components/state-and-actions
 *
 * The page's one complete catalog — `addToCart` declared as a function,
 * `ProductCard` with an `onAddToCart` event — on the Quickstart's runtime and
 * Deep Agent.
 *
 * Not mounted: `CartActions`, the handler for `addToCart`, and `CartState`.
 * Both take a `Cart` the page never defines (see ./snippets.tsx and
 * ./catalog-state.tsx), so there is nothing to pass them without inventing it.
 * With no handler mounted, "Add to cart" exercises the page's own error path:
 * `result.error.message` in a `role="alert"` paragraph.
 */
export default function Page() {
  return (
    <DemoFrame
      parentPath="/generative-ui/components/state-and-actions"
      subtitle="catalog: acme/shop@1 (functions)"
    >
      <CopilotKitProvider
        runtimeUrl="/api/copilotkit"
        agentId="sample_agent"
        useSingleEndpoint={false}
        generativeUI={{ ui: shopUI }}
      >
        <AgentScope agentId="sample_agent">
          <CopilotChat />
        </AgentScope>
      </CopilotKitProvider>
    </DemoFrame>
  );
}
