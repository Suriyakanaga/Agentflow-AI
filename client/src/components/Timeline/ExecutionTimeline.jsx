export default function ExecutionTimeline({ events = [] }) {
  return (
    <div className="space-y-3">
      {events.map((event) => (
        <div key={event._id || `${event.agent}-${event.eventType}`} className="rounded border border-slate-200 bg-white p-3 text-sm">
          <span className="font-semibold capitalize text-teal-700">{event.agent}</span>
          <span className="ml-2 text-slate-500">{event.eventType}</span>
          <p className="mt-1 text-slate-700">{event.message}</p>
        </div>
      ))}
      {!events.length && <p className="text-sm text-slate-500">No execution events yet.</p>}
    </div>
  );
}
