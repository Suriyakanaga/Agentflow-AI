export default function NotificationsDrawer({ notifications = [] }) {
  return (
    <aside className="w-full max-w-sm border-l border-slate-200 bg-white p-4">
      <h2 className="font-semibold">Notifications</h2>
      <div className="mt-4 space-y-3">
        {notifications.map((notification) => (
          <article key={notification._id} className="rounded border border-slate-200 p-3 text-sm">
            <h3 className="font-medium">{notification.title}</h3>
            <p className="mt-1 text-slate-500">{notification.message}</p>
          </article>
        ))}
        {!notifications.length && <p className="text-sm text-slate-500">No notifications yet.</p>}
      </div>
    </aside>
  );
}
