// Not on the page — `chat.tsx` imports `useByocHashbrownSuggestions` from here.
"use client";

import { useConfigureSuggestions } from "@copilotkit/react-core/v2";

export function useByocHashbrownSuggestions() {
  useConfigureSuggestions({
    suggestions: [
      { title: "Q4 summary", message: "Show me a Q4 sales summary dashboard." },
      { title: "Pipeline", message: "Show three open deals at different stages." },
    ],
    available: "always",
  });
}
