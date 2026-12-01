import { RouteNotes } from "@/components/route-notes";

import { COMPONENTS_SHARED_FINDINGS } from "../shared-findings";

export default function Page() {
  return (
    <RouteNotes
      path="/generative-ui/components/from-a2ui"
      what={
        <p>
          The page&apos;s migration in two tabs: the A2UI v0.9 provider (
          <code>a2ui=&#123;&#123; catalog: myCatalog &#125;&#125;</code> on{" "}
          <code>&lt;CopilotKit&gt;</code>) with its <code>createCatalog</code>{" "}
          catalog, and the A2UI 1.0 provider (
          <code>generativeUI=&#123;&#123; ui: appUI &#125;&#125;</code> on{" "}
          <code>&lt;CopilotKitProvider&gt;</code>) with its{" "}
          <code>createGenerativeUI</code> catalog — every snippet verbatim.
        </p>
      }
      tryIt={{
        prompts: ["(open each tab)"],
        expect:
          "Broken as printed: both tabs show \"ReferenceError: Airport is not defined\". Neither reaches a chat.",
      }}
      findings={[
        {
          title: "Neither catalog can be built from the page",
          tone: "warn",
          body: (
            <>
              <p>
                Both the Before and the After catalog use <code>z</code> without
                importing it, and register <code>Airport</code> and{" "}
                <code>Arrow</code> components that the page never defines. The
                undefined components stay pinned with{" "}
                <code>@ts-expect-error</code>s that the build consumes.
              </p>
              <p className="mt-2">
                As printed, the Before tab failed to load with{" "}
                <code>ReferenceError: z is not defined</code> and the After tab
                with <code>ReferenceError: Airport is not defined</code>. A reader
                migrating from this page has no working &quot;after&quot; to
                compare against.
              </p>
              <p className="mt-2">
                <strong>One deviation:</strong> both catalog files now add{" "}
                <code>import &#123; z &#125; from &quot;zod&quot;</code> — the
                import the page clearly means, and prints on the Catalogs page.
                It moves the Before tab one step further and fixes nothing: both
                tabs now fail on <code>ReferenceError: Airport is not
                defined</code>, because only the page&apos;s author knows what{" "}
                <code>Airport</code> and <code>Arrow</code> render.
              </p>
            </>
          ),
        },
        {
          title: "The API itself matches",
          body: (
            <p>
              Apart from the undefined names, both snippets type-check against
              the installed packages: <code>createCatalog</code>,{" "}
              <code>DynamicStringSchema</code> and its{" "}
              <code>catalogId</code> / <code>includeBasicCatalog</code> options
              exist in <code>@copilotkit/a2ui-renderer</code> 1.83.0, and the
              After catalog fits <code>createGenerativeUI</code>.
            </p>
          ),
        },
        {
          title: "The runtime snippets name an undefined agents map",
          body: (
            <p>
              &quot;Runtime, before&quot; and &quot;Runtime, after&quot; both pass
              the shorthand <code>agents</code> with nothing in scope (TS18004).
              Compiled only — applied to this harness, the Before option would
              change every route&apos;s runtime.
            </p>
          ),
        },
        {
          title: "Only the opening tags are printed",
          body: (
            <p>
              The &quot;Before and after&quot; providers are shown as opening tags
              only. Each file here adds <code>&#123;children&#125;</code> and the
              closing tag — nothing else — so the element is valid.
            </p>
          ),
        },
        {
          title: "Reference sections with no code",
          body: (
            <p>
              Bindings and actions, What the agent receives, markdown-mode
              reshaping, Map and route, and the support matrix are prose and
              tables. The markdown reshaping and the <code>maplibre-gl</code>{" "}
              requirement are exercised on the Markdown mode and Standard catalog
              routes.
            </p>
          ),
        },
        ...COMPONENTS_SHARED_FINDINGS,
      ]}
      sources={[
        { title: "Before catalog (verbatim)", file: "frontend/src/app/generative-ui/components/from-a2ui/demo-chat/before-catalog.ts", region: "before-catalog" },
        { title: "After catalog (verbatim)", file: "frontend/src/app/generative-ui/components/from-a2ui/demo-chat/after-catalog.ts", region: "after-catalog" },
        { title: "Before provider", file: "frontend/src/app/generative-ui/components/from-a2ui/demo-chat/before-provider.tsx", region: "before-provider" },
        { title: "After provider", file: "frontend/src/app/generative-ui/components/from-a2ui/demo-chat/after-provider.tsx", region: "after-provider" },
        { title: "Runtime, before and after (compile only)", file: "frontend/src/app/generative-ui/components/from-a2ui/demo-chat/runtime-snippets.ts" },
      ]}
    />
  );
}
