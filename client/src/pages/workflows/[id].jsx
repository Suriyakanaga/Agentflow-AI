import AppShell from "../../components/AppShell/AppShell";
import NodeConfigPanel from "../../components/NodeConfigPanel/NodeConfigPanel";
import NodePalette from "../../components/NodePalette/NodePalette";
import ProtectedRoute from "../../components/ProtectedRoute/ProtectedRoute";
import WorkflowCanvas from "../../components/WorkflowCanvas/WorkflowCanvas";

export default function WorkflowEditor() {
  return (
    <ProtectedRoute>
      <AppShell title="Workflow Editor">
        <div className="grid gap-4 xl:grid-cols-[240px_1fr_320px]">
          <NodePalette />
          <WorkflowCanvas nodes={[]} edges={[]} />
          <NodeConfigPanel />
        </div>
      </AppShell>
    </ProtectedRoute>
  );
}
