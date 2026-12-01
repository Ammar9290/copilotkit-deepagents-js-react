"use client";

// https://docs.copilotkit.ai/deepagents/generative-ui/components/from-a2ui
// "Before and after" — the After provider, verbatim, with the After catalog.
// The page prints only the opening tag; `children` is the one thing added so
// the element can close. Loading this module throws, because its catalog does.

import type { ReactNode } from "react";
import { CopilotKitProvider } from "@copilotkit/react-core/v2";

import { appUI } from "./after-catalog";

export default function AfterProvider({ children }: { children: ReactNode }) {
  return (
    //#region after-provider
    <CopilotKitProvider runtimeUrl="/api/copilotkit" generativeUI={{ ui: appUI }}>
      {children}
    </CopilotKitProvider>
    //#endregion
  );
}
