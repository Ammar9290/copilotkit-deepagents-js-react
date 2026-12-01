import { RouteNotes } from "@/components/route-notes";

export default function Page() {
  return (
    <RouteNotes
      path="/voice"
      what={
        <p>
          The page&apos;s dedicated runtime mount,{" "}
          <code>/api/copilotkit-voice/[[...slug]]</code>, with a{" "}
          <code>TranscriptionServiceOpenAI</code> built only when{" "}
          <code>OPENAI_TRANSCRIPTION_API_KEY</code> is set, and its frontend: a
          nested <code>&lt;CopilotKit&gt;</code> pointed at that mount, plus the
          sample-audio button for driving it without a microphone.
        </p>
      }
      tryIt={{
        prompts: ["(press 🎙 Try a sample audio, then Enter)"],
        expect:
          "The strip reads audioFileTranscriptionEnabled: true and the composer shows a mic button. The sample text is sent and answered.",
        fail:
          "audioFileTranscriptionEnabled: false — OPENAI_TRANSCRIPTION_API_KEY is not in frontend/.env.local. No mic button and no error, exactly as the page warns.",
      }}
      findings={[
        {
          title: "The transcript field is text, not transcription",
          tone: "warn",
          body: (
            <p>
              The page says <code>transcribeFile</code> returns a string and
              &quot;the handler wraps it into <code>&#123; transcription
              &#125;</code>&quot;. Posting a real clip to <code>/transcribe</code>{" "}
              returns <code>&#123;&quot;text&quot;: &quot;What is the weather in
              Reykjavik?&quot;, &quot;size&quot;: 38400, &quot;type&quot;:
              &quot;audio/mpeg&quot;&#125;</code>. Anyone calling the route
              directly and reading <code>.transcription</code> gets{" "}
              <code>undefined</code>.
            </p>
          ),
        },
        {
          title: "The rest of the page's contract holds",
          body: (
            <p>
              Measured: without the key, <code>/info</code> reports{" "}
              <code>audioFileTranscriptionEnabled: false</code> and{" "}
              <code>/transcribe</code> answers{" "}
              <code>503 service_not_configured</code>; with it, the flag is true
              and the mic renders. A multipart field named anything but{" "}
              <code>audio</code> gets <code>400 invalid_request</code>.
            </p>
          ),
        },
        {
          title: "Route details the page leaves inconsistent",
          body: (
            <p>
              The route keeps a <code>@ts-ignore</code> over{" "}
              <code>agents</code> &quot;pending release&quot; — on 1.83.0 the
              object type-checks without it. It exports no <code>PATCH</code>,
              unlike the Quickstart&apos;s route. It defaults to port 8123, the
              Python sibling&apos;s. <code>VoiceChat</code> and{" "}
              <code>SampleAudioButtonProps</code> are imported and never shown.
            </p>
          ),
        },
      ]}
      sources={[
        { title: "Runtime mount", file: "frontend/src/app/api/copilotkit-voice/[[...slug]]/route.ts", region: "voice-route" },
        { title: "Transcription service", file: "frontend/src/lib/transcription-service.ts", region: "transcription-service" },
        { title: "Provider", file: "frontend/src/app/voice/demo-chat/page.tsx", region: "voice-provider" },
        { title: "Inserting the transcript", file: "frontend/src/app/voice/demo-chat/voice-chat.tsx", region: "insert-transcript" },
      ]}
    />
  );
}
