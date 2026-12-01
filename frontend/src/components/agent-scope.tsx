"use client";

import { CopilotChatConfigurationProvider } from "@copilotkit/react-core/v2";
import type { ReactNode } from "react";

/**
 * Harness glue for demos that nest a doc page's `<CopilotKitProvider agentId>`
 * inside this app's root `<CopilotKit>`.
 *
 * `useAgent` resolves `agentId ?? chat-configuration agentId ?? provider
 * agentId ?? "default"`. The root `<CopilotKit>` mounts a chat configuration
 * whose agent is `"default"`, which outranks a nested provider's `agentId` —
 * so without this, every nested demo looks up an agent called "default" and
 * crashes. The doc pages put their provider at the app root, where nothing
 * sits above it. Restating the agent here restores that, and changes nothing
 * the page prints.
 */
export function AgentScope({ agentId, children }: { agentId: string; children: ReactNode }) {
  return (
    <CopilotChatConfigurationProvider agentId={agentId}>{children}</CopilotChatConfigurationProvider>
  );
}
