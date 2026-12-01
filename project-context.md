# Project Goal

QA on the CopilotKit React DeepAgents docs, read in their **TypeScript** tabs
(<https://docs.copilotkit.ai/deepagents>). The job is **finding bugs and
ambiguity in those doc pages**. The Python tabs are the sibling repo's job
(`DeepAgentspy-react`); where the two languages diverge, that divergence is
itself a finding. The deliverable is README §8–§9 (statuses and findings), plus one
recording per page. Everything here is tooling for that; a clean run that finds
nothing when the docs are broken is a failed run, not a passing one.

## Layout

| Path | What it is |
|---|---|
| `doc-snapshot/` | Version-controlled copy of the upstream doc pages, plus `CHANGELOG.md` of drift |
| `frontend/`, `backend/` | The harness — each doc page is a live route running what that page teaches. `backend/` is TypeScript on the LangGraph JS dev server (`:8125`), not FastAPI |
| `autorecorder/` | Per-page demo capture (doc → code → live feature), paced to look human |


## Rules

1. Snippets go in **verbatim**, highlighted ones especially. A snippet that fails
   as published is the finding — do not fix it.
2. Broken pages keep their broken implementation; the clip exists to show the
   defect.
3. Ambiguity is a defect: missing steps, undefined identifiers, unstated
   prerequisites. Report it even if inference makes the page work.
4. Every finding pins installed vs declared versions.

## Gaps the pipeline misses — check by hand

- **New pages** — no route, no recorder entry, no diff; snapshotted but untested.
- **Removed/renamed pages** — leave a live route and a passing recording behind.
- **Legacy code** — the old implementation surviving beside the new one and
  keeping a page falsely green.
- **Pages with no `/demo` route** — unregistered in the recorder, never recorded.
- **Silent failures** — clean console, no error; drift and recording both pass.
- **Divergence from the Python build** of the same guide; nothing compares them.
  Four places where the languages genuinely differ are recorded in README §9.
- **Pages with no `/demo-chat` route** — `generative-ui/a2ui` (overview),
  `shared-state/state-inputs-outputs` and `shared-state/workflow-execution`
  are reference-only here, so they are in no recording. Check them by hand.
- **Adopt from A2UI** — no recorder take: both of its providers crash on load
  (undefined `Airport` / `Arrow`; the missing `z` import is added as a marked deviation), and the recorder needs a visible chat to act.
  Check it by hand.
- **Tabbed demos** — a standard take records the first tab only. Defects that
  live on a later tab (Open/close's `defaultOpen`, Open Generative UI's
  `[object Object]`, MCP Apps' corrected URL, the base64 upload crash on
  Multimodal) are verified in README §8, not on video.
- **Pages with no TypeScript backend** — Components as Tools, all A2UI pages,
  useInterrupt/Headless and Sub-agents print Python only. The TS agents here
  were written by this repo; a page change can't drift them, so re-read the
  Python when those pages move.

## Done

Drift implemented · §gaps reconciled · superseded code deleted · all routes
recorded · report rebuilt · **clips actually watched**.
