export default function NodeConfigPanel({ node }) {
  return (
    <aside className="rounded border border-slate-200 bg-white p-4">
      <h2 className="font-semibold">Configuration</h2>
      {node ? (
        <div className="mt-4 space-y-3 text-sm">
          <div>
            <label className="text-slate-500">Label</label>
            <input className="mt-1 w-full rounded border border-slate-300 px-3 py-2" defaultValue={node.data?.label || ""} />
          </div>
          <div>
            <label className="text-slate-500">Type</label>
            <input className="mt-1 w-full rounded border border-slate-300 px-3 py-2" defaultValue={node.data?.type || ""} />
          </div>
        </div>
      ) : (
        <p className="mt-2 text-sm text-slate-500">Select a node to configure it.</p>
      )}
    </aside>
  );
}
