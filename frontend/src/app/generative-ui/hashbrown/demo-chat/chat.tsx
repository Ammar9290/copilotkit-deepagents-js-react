// src/app/demos/declarative-hashbrown/chat.tsx
// https://docs.copilotkit.ai/deepagents/generative-ui/hashbrown — verbatim.
// Note there is no `agentId` on the chat: it resolves the agent from the
// enclosing `<CopilotKit agent="...">` in page.tsx.
"use client";

import {
  CopilotChat,
  CopilotChatAssistantMessage,
} from "@copilotkit/react-core/v2";
import { HashBrownRenderMessage } from "./hashbrown-renderer";
import { useByocHashbrownSuggestions } from "./suggestions";

//#region chat
export function Chat() {
  useByocHashbrownSuggestions();

  return (
    <CopilotChat
      className="h-full"
      messageView={{
        // The renderer reads only `message` from the slot props; cast to the
        // wider CopilotChatAssistantMessage signature to satisfy the slot type.
        assistantMessage:
          HashBrownRenderMessage as unknown as typeof CopilotChatAssistantMessage,
      }}
    />
  );
}
//#endregion
