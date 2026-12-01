"use client";

import { DemoFrame } from "@/components/demo-frame";

import { AGENT_ID, Chat } from "./chat";

/**
 * https://docs.copilotkit.ai/deepagents/generative-ui/json-render
 *
 * The page's `page.tsx` is not printed — only described as providing
 * `<CopilotKit>`. The app-wide provider plays that part.
 */
export default function Page() {
  return (
    <DemoFrame parentPath="/generative-ui/json-render" subtitle={`agent: ${AGENT_ID}`}>
      <Chat />
    </DemoFrame>
  );
}
