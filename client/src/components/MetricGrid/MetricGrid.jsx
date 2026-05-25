export default function MetricGrid({ metrics }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {metrics.map((metric) => (
        <section key={metric.label} className="rounded border border-slate-200 bg-white p-4">
          <p className="text-sm text-slate-500">{metric.label}</p>
          <p className="mt-2 text-2xl font-semibold text-slate-950">{metric.value}</p>
          <p className="mt-1 text-sm text-slate-500">{metric.detail}</p>
        </section>
      ))}
    </div>
  );
}
