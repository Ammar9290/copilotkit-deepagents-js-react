import type { ReactNode } from "react";

import { RouteHeader } from "@/components/route-header";
import { SourceCode } from "@/components/source-code";
import { Callout, Panel, TryIt } from "@/components/ui";
import { findRoute } from "@/lib/nav-config";

/**
 * The notes page every doc route shares: header, what it shows, how to drive
 * it, the repo's own source read off disk, and every place the doc page and the
 * installed packages disagree.
 *
 * A finding's `tone` says how much it matters: `warn` for something that breaks
 * or misleads a reader who follows the page, `info` for an ambiguity the route
 * had to resolve by inference.
 */

export interface Finding {
  title: string;
  tone?: "info" | "warn";
  body: ReactNode;
}

export interface SourceRef {
  title: string;
  file: string;
  region?: string;
}

export function RouteNotes({
  path,
  what,
  tryIt,
  sources = [],
  findings = [],
  children,
}: {
  path: string;
  what: ReactNode;
  tryIt?: { prompts: string[]; expect: ReactNode; fail?: ReactNode };
  sources?: SourceRef[];
  findings?: Finding[];
  children?: ReactNode;
}) {
  const route = findRoute(path);

  return (
    <>
      <RouteHeader path={path} />

      <Panel title="What it demonstrates">
        <div className="space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          {what}
        </div>
        {tryIt && (
          <div className="mt-4">
            <TryIt {...tryIt} />
          </div>
        )}
      </Panel>

      {route?.noTsBackend && (
        <Callout tone="warn" title="The page prints no TypeScript backend">
          <p>
            Every backend snippet on this page is Python. This repo builds the
            TypeScript tab of the Deep Agents docs, so the agent below is written
            by this repo to the shape the Python describes — not copied from the
            page. A TypeScript reader has nothing to copy.
          </p>
        </Callout>
      )}

      {findings.length > 0 && (
        <Panel
          title="Doc vs. implementation"
          description={`${findings.length} finding${findings.length === 1 ? "" : "s"} — checked against the installed packages.`}
        >
          <div className="space-y-3">
            {findings.map((f) => (
              <Callout key={f.title} tone={f.tone ?? "info"} title={f.title}>
                {f.body}
              </Callout>
            ))}
          </div>
        </Panel>
      )}

      {sources.map((s) => (
        <Panel key={`${s.file}#${s.region ?? ""}`} title={s.title}>
          <SourceCode file={s.file} region={s.region} />
        </Panel>
      ))}

      {children}
    </>
  );
}
