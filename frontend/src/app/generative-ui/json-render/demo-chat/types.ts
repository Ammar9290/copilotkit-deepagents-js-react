// Not on the page — `json-render-renderer.tsx` imports `JsonRenderSpec` from
// here. Shape taken from the page's "Backend" section.

export type JsonRenderSpec = {
  root: string;
  elements: Record<
    string,
    { type: string; props?: Record<string, unknown>; children?: string[] }
  >;
};
