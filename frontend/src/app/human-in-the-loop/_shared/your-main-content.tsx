// app/page.tsx
// https://docs.copilotkit.ai/deepagents/human-in-the-loop/index
// https://docs.copilotkit.ai/deepagents/human-in-the-loop/useInterrupt
// "Handle the interrupt in your frontend", verbatim. Both pages print it.
// ADDED: `"use client"` and the `export` (the page declares a bare const).
"use client";

//#region your-main-content
import { useInterrupt } from "@copilotkit/react-core/v2";
// ...

export const YourMainContent = () => {
  // ...
  // styles omitted for brevity
  useInterrupt({
    render: ({ event, resolve }) => (
      <div>
        <p>{event.value}</p>
        <form onSubmit={(e) => {
          e.preventDefault();
          resolve((e.target as HTMLFormElement).response.value);
        }}>
          <input type="text" name="response" placeholder="Enter your response" />
          <button type="submit">Submit</button>
        </form>
      </div>
    )
  });
  // ...

  return <div>{/* ... */}</div>
}
//#endregion
