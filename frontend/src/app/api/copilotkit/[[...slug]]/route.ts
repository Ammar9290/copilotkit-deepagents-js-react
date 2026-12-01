import { createCopilotRuntimeHandler } from "@copilotkit/runtime/v2";

import { buildRuntime } from "@/lib/intelligence-runtime";

/**
 * The Copilot Runtime, as the Quickstart builds it.
 *
 *   - The import is `@copilotkit/runtime/v2`. There is no `serviceAdapter` on
 *     this surface.
 *   - `createCopilotRuntimeHandler` returns a plain fetch handler, so the route
 *     is just the verb exports below.
 *   - The file lives at `[[...slug]]/route.ts`. The handler serves a subtree —
 *     `/info`, agent runs, thread list/rename/delete — so a single-segment
 *     route would 404 everything except the bare URL. The Quickstart moved to
 *     this path on the latest sync; it used to print `route.ts`.
 */

const handler = createCopilotRuntimeHandler({
  runtime: buildRuntime(),
  basePath: "/api/copilotkit",
});

// GET serves `/info` and the thread list, POST runs agents, PATCH/DELETE
// rename, archive, and delete threads. The Quickstart added the last two on
// the latest sync.
export { handler as GET, handler as POST, handler as PATCH, handler as DELETE };
