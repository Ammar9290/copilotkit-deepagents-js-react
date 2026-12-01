"use client";

import { CopilotChat, CopilotKitProvider } from "@copilotkit/react-core/v2";
import { GenerativeUISurface } from "@copilotkit/react-core/v2/generative-ui";

import { AgentScope } from "@/components/agent-scope";
import { DemoFrame } from "@/components/demo-frame";
import { ErrorBox } from "@/components/error-box";

import { shopUI } from "./catalog";
import { FeaturedProducts } from "./featured";

/**
 * https://docs.copilotkit.ai/deepagents/generative-ui/components/surfaces
 *
 * Provider: the page's "When a component fails" config, verbatim, on the
 * Quickstart's runtime and Deep Agent. Page area: the page's two targets —
 * `FeaturedProducts` (in the error box, because its fallback is undefined) and
 * the standalone `sidebar-notes` target. The chat sits beside them.
 *
 * `products={[]}` is the only value supplied: the page never says where
 * `products` comes from, and an empty list adds no data to the demo.
 */
export default function Page() {
  return (
    <DemoFrame
      parentPath="/generative-ui/components/surfaces"
      subtitle="catalog: acme/shop@1"
    >
      {/* #region provider */}
      <CopilotKitProvider
        runtimeUrl="/api/copilotkit"
        agentId="sample_agent"
        useSingleEndpoint={false}
        generativeUI={{
          ui: shopUI,
          errorBoundary: {
            onError: (info) =>
              console.warn(info.kind, info.surfaceId, info.error.message),
            fallback: ({ retry }) => <button onClick={retry}>Try again</button>,
          },
        }}
      >
        {/* #endregion */}
        <AgentScope agentId="sample_agent">
          <div className="grid h-full grid-cols-1 grid-rows-[minmax(0,1fr)_minmax(0,1fr)] md:grid-cols-2 md:grid-rows-[minmax(0,1fr)]">
            <div className="min-h-0 space-y-6 overflow-y-auto p-6">
              <section>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  target: featured
                </p>
                <ErrorBox label="FeaturedProducts">
                  <FeaturedProducts products={[]} />
                </ErrorBox>
              </section>
              <section>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  target: sidebar-notes
                </p>
                {/* #region sidebar-notes */}
                <GenerativeUISurface id="sidebar-notes" autoScroll={false} />
                {/* #endregion */}
              </section>
            </div>
            <div className="min-h-0 border-t border-slate-200 md:border-l md:border-t-0 dark:border-slate-800 [&>*]:h-full">
              <CopilotChat />
            </div>
          </div>
        </AgentScope>
      </CopilotKitProvider>
    </DemoFrame>
  );
}
