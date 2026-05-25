export default function GraphPreviewPanel({ workflow }) {
  return (
    <section className="rounded border border-slate-200 bg-white p-4">
      <h2 className="font-semibold">Graph preview</h2>
      <p className="mt-2 text-sm text-slate-500">{workflow?.name || "No workflow generated yet"}</p>
      <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
        <div>
          <dt className="text-slate-500">Nodes</dt>
          <dd className="font-semibold">{workflow?.nodes?.length || 0}</dd>
        </div>
        <div>
          <dt className="text-slate-500">Edges</dt>
          <dd className="font-semibold">{workflow?.edges?.length || 0}</dd>
        </div>
      </dl>
    </section>
  );
}
