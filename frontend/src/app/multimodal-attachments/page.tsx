import { RouteNotes } from "@/components/route-notes";

export default function Page() {
  return (
    <RouteNotes
      path="/multimodal-attachments"
      what={
        <p>
          Three of the page&apos;s configurations against the Quickstart&apos;s
          Deep Agent on gpt-4o: <code>attachments=&#123;&#123; enabled: true
          &#125;&#125;</code>, an <code>image/*</code> filter with a size cap and
          error handlers, and the page&apos;s base64 <code>onUpload</code>. A log
          panel stands in for the page&apos;s undefined <code>toast</code>.
        </p>
      }
      tryIt={{
        prompts: ["(attach a screenshot) What is in this image? Name any words you can read."],
        expect:
          "Quick start: the model reads the words in the image. Second tab: a PDF is refused with 'File \"doc.pdf\" is not accepted'.",
        fail: "A RUN_ERROR after sending means the image part did not survive the LangGraph adapter.",
      }}
      findings={[
        {
          title: "The page's base64 onUpload crashes on ordinary files",
          tone: "warn",
          body: (
            <p>
              <code>btoa(String.fromCharCode(...new Uint8Array(buffer)))</code>{" "}
              spreads every byte into one function call. On a 600 KB file it
              throws <code>RangeError: Maximum call stack size exceeded</code> and
              the upload fails as <code>upload-failed</code> — measured in
              Chromium. The page&apos;s default size cap is 20 MB, so its own
              handler cannot take most of the files the feature accepts.
            </p>
          ),
        },
        {
          title: "The onError example does not typecheck",
          tone: "warn",
          body: (
            <p>
              <code>CopilotChat</code>&apos;s props also inherit the{" "}
              <code>&lt;div&gt;</code>&apos;s native <code>onError</code>, so the
              handler&apos;s <code>event</code> is a union with{" "}
              <code>SyntheticEvent</code> and both <code>event.code</code> and{" "}
              <code>event.error</code> fail with TS2339 unless the parameter is
              annotated.
            </p>
          ),
        },
        {
          title: "Undefined names",
          body: (
            <p>
              <code>agentId=&quot;my-agent&quot;</code>, <code>toast</code>,{" "}
              <code>uploadToStorage</code> and <code>currentUser</code> appear in
              the snippets and nowhere else. The hosted-URL variant also needs an{" "}
              <code>/api/upload</code> route the page does not provide, so it is
              not mounted here.
            </p>
          ),
        },
        {
          title: "Images reach a Deep Agent fine",
          body: (
            <p>
              The &quot;any AG-UI-compatible agent&quot; claim holds for{" "}
              <code>createDeepAgent</code> behind <code>LangGraphAgent</code>: the
              image part arrives as model input with no backend change.
            </p>
          ),
        },
      ]}
      sources={[
        { title: "Quick start", file: "frontend/src/app/multimodal-attachments/demo-chat/page.tsx", region: "quick-start" },
        { title: "Configuration and errors", file: "frontend/src/app/multimodal-attachments/demo-chat/page.tsx", region: "configuration" },
        { title: "Base64 onUpload (fails above ~100 KB)", file: "frontend/src/app/multimodal-attachments/demo-chat/page.tsx", region: "base64-upload" },
      ]}
    />
  );
}
