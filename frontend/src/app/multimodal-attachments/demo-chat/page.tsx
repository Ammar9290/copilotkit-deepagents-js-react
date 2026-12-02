"use client";

import { CopilotChat } from "@copilotkit/react-core/v2";
import { useState } from "react";

import { DemoFrame } from "@/components/demo-frame";

const AGENT_ID = "sample_agent";

/**
 * https://docs.copilotkit.ai/deepagents/multimodal-attachments
 *
 * The page's configurations, a tab each, all against `sample_agent` — the
 * Quickstart's Deep Agent on gpt-4o, which accepts images. The page names
 * `agentId="my-agent"`; nothing registers that.
 *
 * `toast.error(...)` and `uploadToStorage(...)` in the page's handlers are
 * undefined. The log panel stands in for the toast; the hosted-URL variant
 * needs an `/api/upload` the page does not provide, so it is not mounted.
 */

export default function Page() {
  const [tab, setTab] = useState<"quick" | "config" | "base64">("quick");
  const [log, setLog] = useState<string[]>([]);
  const toast = { error: (m: string) => setLog((l) => [...l, `toast.error: ${m}`]) };

  return (
    <DemoFrame parentPath="/multimodal-attachments" subtitle={`agent: ${AGENT_ID}`}>
      <div className="flex h-full flex-col">
        <div className="flex flex-wrap gap-1 border-b border-slate-200 px-4 py-2 dark:border-slate-800">
          {(
            [
              ["quick", "Quick start"],
              ["config", "accept + maxSize + errors"],
              ["base64", "Custom onUpload (base64)"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`rounded-md px-3 py-1 text-sm ${
                tab === id
                  ? "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900"
                  : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="grid min-h-0 flex-1 grid-cols-1 md:grid-cols-[1fr_300px]">
          <div key={tab} className="min-h-0">
            {tab === "quick" && (
              //#region quick-start
              <CopilotChat
                agentId={AGENT_ID}
                className="h-full"
                attachments={{ enabled: true }} // [!code highlight]
              />
              //#endregion
            )}
            {tab === "config" && (
              //#region configuration
              <CopilotChat
                agentId={AGENT_ID}
                className="h-full"
                attachments={{
                  enabled: true,
                  accept: "image/*",
                  maxSize: 5 * 1024 * 1024, // 5MB
                  onUploadFailed: (error) => {
                    // error.reason: "file-too-large" | "invalid-type" | "upload-failed"
                    // error.file: the original File object
                    // error.message: human-readable description
                    toast.error(error.message);
                  },
                }}
                onError={(event) => {
                  // The page's handler, verbatim body. `CopilotChat`'s props
                  // also inherit the <div>'s native `onError`, so `event` is a
                  // union with SyntheticEvent and neither field typechecks
                  // (TS2339 x2) unless the parameter is annotated.
                  // @ts-expect-error -- TS2339 on `event.code` and `event.error`
                  console.error(`[${event.code}]`, event.error.message);
                  // @ts-expect-error -- same union, for the panel copy
                  setLog((l) => [...l, `onError [${event.code}] ${event.error.message}`]);
                }}
              />
              //#endregion
            )}
            {tab === "base64" && (
              //#region base64-upload
              <CopilotChat
                agentId={AGENT_ID}
                className="h-full"
                attachments={{
                  enabled: true,
                  onUpload: async (file) => {
                    const dataUrl = await new Promise<string>((resolve, reject) => {
                      const reader = new FileReader();
                      reader.onload = () => resolve(reader.result as string);
                      reader.onerror = () => reject(reader.error);
                      reader.readAsDataURL(file);
                    });
                    const base64 = dataUrl.split(",")[1];
                    // ADDED: log line for the panel
                    setLog((l) => [...l, `onUpload: ${file.name} (${file.size} B)`]);
                    return {
                      type: "data",
                      value: base64,
                      mimeType: file.type,
                    };
                  },
                  onUploadFailed: (error) => toast.error(`${error.reason}: ${error.message}`),
                }}
              />
              //#endregion
            )}
          </div>
          <aside className="overflow-y-auto border-l border-slate-200 p-4 dark:border-slate-800">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Handler log
            </p>
            {log.length === 0 ? (
              <p className="mt-2 text-sm text-slate-400">
                Attach an image and ask what is in it. On the second tab, try a
                PDF or a file over 5 MB.
              </p>
            ) : (
              <ul className="mt-2 space-y-1 font-mono text-xs" data-testid="attachment-log">
                {log.map((e, i) => (
                  <li key={i}>{e}</li>
                ))}
              </ul>
            )}
          </aside>
        </div>
      </div>
    </DemoFrame>
  );
}
