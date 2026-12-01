import { RouteNotes } from "@/components/route-notes";

export default function Page() {
  return (
    <RouteNotes
      path="/generative-ui/json-render"
      what={
        <p>
          The page&apos;s four files verbatim — <code>chat.tsx</code>,{" "}
          <code>json-render-renderer.tsx</code>, <code>catalog.ts</code> (Zod 4 via
          the <code>zod4</code> alias), <code>registry.tsx</code> — on the
          versions it pins (<code>@json-render/*</code> 0.18.0). The agent answers
          with a <code>&#123; root, elements &#125;</code> object and the
          assistant-message slot renders it.
        </p>
      }
      tryIt={{
        prompts: ["Show total revenue with a breakdown by region."],
        expect: "A metric card with a donut chart nested under it, instead of a JSON text bubble.",
        fail: "Raw JSON in a normal bubble means the spec failed parseSpec — usually a type outside MetricCard/BarChart/PieChart.",
      }}
      findings={[
        {
          title: "The agent is not on the page",
          tone: "warn",
          body: (
            <p>
              &quot;Backend&quot; describes only the output contract and points
              at a Code tab that is not part of the doc. The prompt in{" "}
              <code>backend/src/declarative.ts</code> is written to that contract.
            </p>
          ),
        },
        {
          title: "Four imported files are never shown",
          body: (
            <p>
              <code>./metric-card</code>, <code>./charts/bar-chart</code>,{" "}
              <code>./charts/pie-chart</code>, <code>./types</code> and{" "}
              <code>./suggestions</code> are imported and left to the Code tab.
              Written here from the catalog&apos;s prop schemas.
            </p>
          ),
        },
      ]}
      sources={[
        { title: "chat.tsx", file: "frontend/src/app/generative-ui/json-render/demo-chat/chat.tsx", region: "chat" },
        { title: "json-render-renderer.tsx", file: "frontend/src/app/generative-ui/json-render/demo-chat/json-render-renderer.tsx", region: "renderer" },
        { title: "catalog.ts", file: "frontend/src/app/generative-ui/json-render/demo-chat/catalog.ts", region: "catalog" },
        { title: "The agent", file: "backend/src/declarative.ts", region: "json-render-agent" },
      ]}
    />
  );
}
