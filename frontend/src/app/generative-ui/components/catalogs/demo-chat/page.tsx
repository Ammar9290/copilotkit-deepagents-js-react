"use client";

import { CopilotChat, CopilotKitProvider } from "@copilotkit/react-core/v2";

import { AgentScope } from "@/components/agent-scope";
import { DemoFrame } from "@/components/demo-frame";

import { shopUI } from "./catalog";

/**
 * https://docs.copilotkit.ai/deepagents/generative-ui/components/catalogs
 *
 * The page's catalog, given to the provider the way the page gives it
 * (`generativeUI={{ ui: shopUI }}`). The provider is otherwise the Quickstart's,
 * with its Deep Agent — the page's "Already have CopilotKit running?" path.
 *
 * The page's ProductCard description says to "copy every value from a product
 * of a tool result". No page gives the agent a product tool, so none is added.
 */
export default function Page() {
  return (
    <DemoFrame
      parentPath="/generative-ui/components/catalogs"
      subtitle="catalog: acme/shop@1"
    >
      {/* #region provider */}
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
      {/* #endregion */}
    </DemoFrame>
  );
}
