import { RouteHeader } from "@/components/route-header";
import { SourceCode, SourceCodeGroup } from "@/components/source-code";
import { Panel, TryIt } from "@/components/ui";

export default function Page() {
  return (
    <>
      <RouteHeader path="/shared-state/rendering-in-app" />

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Shared state is most useful when the agent&apos;s state is the main
          view rather than a chat side-panel. The canvas on the left is a plain
          React component that calls <code>useAgent</code> and renders{" "}
          <code>agent.state</code> directly. It seeds its initial values only
          where the agent has not written them yet, and toggling a checkbox
          writes back with <code>agent.setState</code>.
        </p>
        <div className="mt-4">
          <TryIt
            prompts={[
              "Add a task named \"Write the launch post\"",
              "Tick off the prototype task, then ask which tasks are done",
            ]}
            expect={
              <>
                A new row appears in the canvas list after the first prompt. After
                you tick a task and ask, the agent names the task you ticked.
              </>
            }
            fail="If the new row never appears, the add_task tool did not write to items. If the agent does not name the ticked task, the toggle did not reach agent.state."
          />
        </div>
      </Panel>

      <Panel title="The demo's page">
        <SourceCode file="frontend/src/app/shared-state/rendering-in-app/demo-chat/page.tsx" />
      </Panel>

      <Panel title="The agent" description="This route's own backend agent.">
        <SourceCodeGroup
          files={[
            { file: "backend/src/renderingInApp.ts", region: "agent-state" },
            { file: "backend/src/renderingInApp.ts", region: "add-task-tool" },
            { file: "backend/src/renderingInApp.ts", region: "agent" },
          ]}
        />
      </Panel>
    </>
  );
}
