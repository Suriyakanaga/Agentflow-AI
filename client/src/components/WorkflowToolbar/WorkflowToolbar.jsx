import { Play, Save } from "lucide-react";

export default function WorkflowToolbar({ onSave, onExecute, disabled }) {
  return (
    <div className="flex items-center justify-end gap-2">
      <button onClick={onSave} disabled={disabled} className="inline-flex items-center gap-2 rounded border border-slate-300 px-3 py-2 text-sm font-medium disabled:opacity-60">
        <Save className="h-4 w-4" />
        Save
      </button>
      <button onClick={onExecute} disabled={disabled} className="inline-flex items-center gap-2 rounded bg-teal-700 px-3 py-2 text-sm font-medium text-white disabled:opacity-60">
        <Play className="h-4 w-4" />
        Execute
      </button>
    </div>
  );
}
