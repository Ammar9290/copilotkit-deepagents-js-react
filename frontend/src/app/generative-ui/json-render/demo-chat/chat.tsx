// src/app/demos/declarative-json-render/chat.tsx
// https://docs.copilotkit.ai/deepagents/generative-ui/json-render — verbatim
// except AGENT_ID: the page's "byoc_json_render" is a demo-gallery slug no
// Deep Agents setup registers.
"use client";

import {
  CopilotChat,
  CopilotChatAssistantMessage,
} from "@copilotkit/react-core/v2";
import { JsonRenderAssistantMessage } from "./json-render-renderer";
import { useByocJsonRenderSuggestions } from "./suggestions";

export const AGENT_ID = "json_render_agent";

//#region chat
export function Chat() {
  useByocJsonRenderSuggestions();

  return (
    <CopilotChat
      agentId={AGENT_ID}
      className="h-full rounded-2xl"
      messageView={{
        assistantMessage:
          JsonRenderAssistantMessage as unknown as typeof CopilotChatAssistantMessage,
      }}
    />
  );
}
//#endregion
