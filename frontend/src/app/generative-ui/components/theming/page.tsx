import { RouteNotes } from "@/components/route-notes";

import { COMPONENTS_SHARED_FINDINGS } from "../shared-findings";

export default function Page() {
  return (
    <RouteNotes
      path="/generative-ui/components/theming"
      what={
        <p>
          The page&apos;s theme configs, a tab each: the <code>theme</code>{" "}
          variables, the per-mode <code>dark</code> overrides under a{" "}
          <code>dark</code> ancestor, the <code>mapStyle</code> theme, and the{" "}
          <code>.a2ui-surface</code> CSS rule.
        </p>
      }
      tryIt={{
        prompts: ["Show a card with a title, a short paragraph and a primary button"],
        expect: "A themed card — not confirmed; see the first finding.",
      }}
      findings={[
        {
          title: "Theme not confirmed",
          tone: "warn",
          body: (
            <p>
              The config compiles and the keys type-check as the page says. But in
              the measured run the theme tab drew an almost empty surface (one
              blank input-like box), and on the dark tab the agent said it had
              created a card while nothing rendered. Neither run shows the accent
              color, so this route does not claim the theme applies.
            </p>
          ),
        },
        {
          title: "The map tab uses placeholder URLs",
          body: (
            <p>
              <code>mapStyle: &quot;https://tiles.example.com/light.json&quot;</code>{" "}
              is printed as-is and resolves nowhere.
            </p>
          ),
        },
        ...COMPONENTS_SHARED_FINDINGS,
      ]}
      sources={[
        { title: "Theme configs (verbatim)", file: "frontend/src/app/generative-ui/components/theming/demo-chat/page.tsx", region: "theme" },
        { title: "Dark overrides (verbatim)", file: "frontend/src/app/generative-ui/components/theming/demo-chat/page.tsx", region: "dark" },
        { title: "Color-scheme script (compile only)", file: "frontend/src/app/generative-ui/components/theming/demo-chat/snippets.tsx", region: "color-scheme-script" },
      ]}
    />
  );
}
