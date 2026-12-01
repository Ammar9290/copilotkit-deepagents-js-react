"use client";

import { CopilotKit } from "@copilotkit/react-core/v2";

import { DemoFrame } from "@/components/demo-frame";

import { VoiceChat } from "./voice-chat";

/**
 * https://docs.copilotkit.ai/deepagents/voice — "Frontend"
 *
 * The page's provider, verbatim, nested inside the app-wide one so this route
 * talks to `/api/copilotkit-voice` — the runtime with a `transcriptionService`
 * — and nothing else in the app does.
 */
export default function Page() {
  return (
    <DemoFrame parentPath="/voice" subtitle="agent: voice-demo → sample_agent">
      {/* #region voice-provider */}
      <CopilotKit
        runtimeUrl="/api/copilotkit-voice"
        agent="voice-demo"
        useSingleEndpoint={false}
        // The dev-only `<cpk-web-inspector>` overlay (auto-enabled on
        // localhost via shouldShowDevConsole) intercepts pointer events
        // on top of the voice sample-audio button, so dev/D5 probe runs
        // can't click it through Playwright. Production isn't localhost
        // so the inspector never mounts there — voice is D5 in prod and
        // D4 locally for this reason alone. Disable explicitly here so
        // the demo behaves the same in both environments.
        enableInspector={false}
      >
        <VoiceChat />
      </CopilotKit>
      {/* #endregion */}
    </DemoFrame>
  );
}
