// Not on the page — `chat.tsx` imports `useByocJsonRenderSuggestions` from here.
"use client";

import { useConfigureSuggestions } from "@copilotkit/react-core/v2";

export function useByocJsonRenderSuggestions() {
  useConfigureSuggestions({
    suggestions: [
      { title: "Revenue dashboard", message: "Show total revenue with a breakdown by region." },
      { title: "Market share", message: "Show a pie chart of market share across 4 browsers." },
    ],
    available: "always",
  });
}
