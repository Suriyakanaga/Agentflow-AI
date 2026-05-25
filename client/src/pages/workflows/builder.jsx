import { useState } from "react";
import AppShell from "../../components/AppShell/AppShell";
import GraphPreviewPanel from "../../components/GraphPreviewPanel/GraphPreviewPanel";
import PromptInputPanel from "../../components/PromptInputPanel/PromptInputPanel";
import ProtectedRoute from "../../components/ProtectedRoute/ProtectedRoute";
import WorkflowCanvas from "../../components/WorkflowCanvas/WorkflowCanvas";
import WorkflowToolbar from "../../components/WorkflowToolbar/WorkflowToolbar";
import { workflowService } from "../../services/workflowService";

export default function Builder() {
  const [prompt, setPrompt] = useState("");
  const [workflow, setWorkflow] = useState(null);
  const [loading, setLoading] = useState(false);
  const [savedWorkflow, setSavedWorkflow] = useState(null);

  const generate = async () => {
    setLoading(true);
    try {
      setWorkflow(await workflowService.generate(prompt));
    } finally {
      setLoading(false);
    }
  };

  const save = async () => {
    const saved = await workflowService.create(workflow);
    setSavedWorkflow(saved);
  };

  const execute = async () => {
    const target = savedWorkflow || (workflow ? await workflowService.create(workflow) : null);
    if (!target) return;
    setSavedWorkflow(target);
    await workflowService.execute(target._id || target.id);
  };

  return (
    <ProtectedRoute>
      <AppShell title="AI Workflow Builder">
        <div className="grid gap-4 xl:grid-cols-[360px_1fr]">
          <div className="space-y-4">
            <PromptInputPanel prompt={prompt} setPrompt={setPrompt} onGenerate={generate} loading={loading} />
            <GraphPreviewPanel workflow={workflow} />
          </div>
          <div className="space-y-3">
            <WorkflowToolbar onSave={save} onExecute={execute} disabled={!workflow} />
            <WorkflowCanvas nodes={workflow?.nodes || []} edges={workflow?.edges || []} />
          </div>
        </div>
      </AppShell>
    </ProtectedRoute>
  );
}
