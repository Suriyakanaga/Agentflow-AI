import { nodeCatalog } from "../../utils/nodeCatalog";

export default function NodePalette() {
  const groups = nodeCatalog.reduce((acc, node) => {
    acc[node.group] = [...(acc[node.group] || []), node];
    return acc;
  }, {});

  return (
    <aside className="rounded border border-slate-200 bg-white p-4">
      <h2 className="font-semibold">Node palette</h2>
      <div className="mt-4 space-y-4">
        {Object.entries(groups).map(([group, nodes]) => (
          <section key={group}>
            <h3 className="text-xs font-semibold uppercase text-slate-500">{group}</h3>
            <div className="mt-2 space-y-2">
              {nodes.map((node) => (
                <button key={node.type} className="w-full rounded border border-slate-200 px-3 py-2 text-left text-sm hover:bg-slate-50">
                  {node.label}
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>
    </aside>
  );
}
