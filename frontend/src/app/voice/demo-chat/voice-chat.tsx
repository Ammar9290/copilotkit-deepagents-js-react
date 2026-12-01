"use client";

import { CopilotChat, useCopilotKit } from "@copilotkit/react-core/v2";
import { useEffect, useState } from "react";

import { SampleAudioButton } from "./sample-audio-button";

/**
 * The page imports `VoiceChat` from `./voice-chat` and never prints it. Its
 * prose describes what it does — drop the sample text into the composer's
 * textarea (`data-testid="copilot-chat-textarea"`) with the native value
 * setter and a synthetic `input` event — so that is what this file does.
 *
 * The strip above the chat also reads `/info` off the runtime this provider
 * points at and shows `audioFileTranscriptionEnabled`, the flag the page says
 * decides whether the mic button renders at all.
 */
export function VoiceChat() {
  const [capability, setCapability] = useState<string>("checking /info…");
  const { copilotkit } = useCopilotKit();

  useEffect(() => {
    fetch("/api/copilotkit-voice/info")
      .then((r) => r.json())
      .then((info) =>
        setCapability(
          `audioFileTranscriptionEnabled: ${String(info?.audioFileTranscriptionEnabled)}`,
        ),
      )
      .catch((e) => setCapability(`/info failed: ${e}`));
  }, [copilotkit]);

  //#region insert-transcript
  const insert = (text: string) => {
    const textarea = document.querySelector<HTMLTextAreaElement>(
      '[data-testid="copilot-chat-textarea"]',
    );
    if (!textarea) return;
    const setter = Object.getOwnPropertyDescriptor(
      HTMLTextAreaElement.prototype,
      "value",
    )?.set;
    setter?.call(textarea, text);
    textarea.dispatchEvent(new Event("input", { bubbles: true }));
    textarea.focus();
  };
  //#endregion

  return (
    <div className="flex h-full flex-col">
      <div className="flex flex-wrap items-center gap-3 border-b border-slate-200 px-4 py-2 dark:border-slate-800">
        <SampleAudioButton
          onTranscribed={insert}
          sampleText="What's the weather in Reykjavik?"
        />
        <code data-testid="voice-capability" className="text-xs text-slate-500">
          {capability}
        </code>
      </div>
      <div className="min-h-0 flex-1">
        <CopilotChat agentId="voice-demo" className="h-full" />
      </div>
    </div>
  );
}
