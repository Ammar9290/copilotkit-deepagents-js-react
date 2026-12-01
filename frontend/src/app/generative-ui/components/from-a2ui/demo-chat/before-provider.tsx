"use client";

// https://docs.copilotkit.ai/deepagents/generative-ui/components/from-a2ui
// "Before and after" — the Before provider, verbatim, with the Before catalog.
// The page prints only the opening tag; `children` is the one thing added so
// the element can close. Loading this module throws, because its catalog does.

import type { ReactNode } from "react";
import { CopilotKit } from "@copilotkit/react-core/v2";

import { myCatalog } from "./before-catalog";

export default function BeforeProvider({ children }: { children: ReactNode }) {
  return (
    //#region before-provider
    <CopilotKit runtimeUrl="/api/copilotkit" a2ui={{ catalog: myCatalog }}>
      {children}
    </CopilotKit>
    //#endregion
  );
}
