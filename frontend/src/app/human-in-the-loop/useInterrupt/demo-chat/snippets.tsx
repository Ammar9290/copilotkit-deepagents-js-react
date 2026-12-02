// https://docs.copilotkit.ai/deepagents/human-in-the-loop/useInterrupt
// ADDED: the page's remaining snippets, verbatim, for the compiler only.
// Nothing imports this file. The page prints the hook calls bare; each sits
// in a function here (the minimum to call a hook) and is otherwise unchanged.
// Names the page never defines are marked with `@ts-expect-error`.

/* eslint-disable */
import { useInterrupt } from "@copilotkit/react-core/v2";

function MultipleInterrupts() {
  //#region enabled
  // The LangGraph adapter sends `event.value` as a JSON string.
  const readValue = (value: unknown) =>
    typeof value === "string" ? JSON.parse(value) : value;

  useInterrupt({
    agentId: "gen-ui-interrupt",
    enabled: (event) => readValue(event.value).type === "ask",
    render: ({ event, resolve }) => (
      // @ts-expect-error -- TS2304: `AskCard` is never defined on the page.
      <AskCard question={readValue(event.value).content} onAnswer={resolve} />
    ),
  });

  useInterrupt({
    agentId: "gen-ui-interrupt",
    enabled: (event) => readValue(event.value).type === "approval",
    render: ({ event, resolve }) => (
      // @ts-expect-error -- TS2304: `ApproveCard` is never defined on the page.
      <ApproveCard content={readValue(event.value).content} onAnswer={resolve} />
    ),
  });
  //#endregion
}

function Preprocess() {
  //#region handler
  useInterrupt({
    agentId: "gen-ui-interrupt",
    handler: async ({ event, resolve }) => {
      const value =
        typeof event.value === "string" ? JSON.parse(event.value) : event.value;
      // @ts-expect-error -- TS2304: `lookupUserDepartment` is never defined on the page.
      const dept = await lookupUserDepartment();
      if (value.accessDepartment === dept || dept === "admin") {
        resolve({ code: "AUTH_BY_DEPARTMENT" });
        return; // agent will resume; card unmounts when the run starts
      }
      return { dept };
    },
    render: ({ result, event, resolve }) => (
      // @ts-expect-error -- TS2304: `RequestAccessCard` is never defined on the page.
      <RequestAccessCard
        dept={result?.dept}
        onRequest={() => resolve({ code: "REQUEST_AUTH" })}
        onCancel={() => resolve({ code: "CANCEL" })}
      />
    ),
  });
  //#endregion
}

//#region approval-interrupt
function ApprovalInterrupt() {
  useInterrupt({
    render: ({ interrupt, resolve, cancel }) => (
      <div className="p-3 border rounded">
        <p>{interrupt?.message ?? "Approve this action?"}</p>
        <div className="mt-2 flex gap-2">
          <button onClick={() => resolve({ approved: true })}>Approve</button>
          <button onClick={() => cancel()}>Cancel</button>
        </div>
      </div>
    ),
  });
  return null;
}
//#endregion

function MultiInterrupt() {
  //#region multi-interrupt
  useInterrupt({
    render: ({ interrupts, resolve, cancel }) => (
      <ul>
        {interrupts.map((i) => (
          <li key={i.id}>
            {i.message}
            <button onClick={() => resolve({ ok: true }, i.id)}>Approve</button>
            <button onClick={() => cancel(i.id)}>Cancel</button>
          </li>
        ))}
      </ul>
    ),
  });
  //#endregion
}

void [MultipleInterrupts, Preprocess, ApprovalInterrupt, MultiInterrupt];
