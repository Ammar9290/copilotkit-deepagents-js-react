import type { Finding } from "@/components/route-notes";

/** Shared by the three A2UI routes. */
export const A2UI_TS_FINDING: Finding = {
  title: "@copilotkit/sdk-js has no A2UI helpers",
  tone: "warn",
  body: (
    <p>
      Every agent-side snippet is Python and leans on{" "}
      <code>from copilotkit import a2ui</code> — <code>create_surface</code>,{" "}
      <code>update_components</code>, <code>update_data_model</code>,{" "}
      <code>render</code>, <code>load_schema</code>. The TypeScript SDK at
      1.83.0 exports none of them. Dynamic schema translates anyway (the TS{" "}
      <code>copilotkitMiddleware</code> does auto-inject{" "}
      <code>generate_a2ui</code>). Fixed schema does not: translated as printed
      it fails, and that is how it is left on its route.
    </p>
  ),
};
