import React from "react";
import { Bell } from "lucide-react";
import Shell from "../../components/layout/Shell.jsx";
import EmptyState from "../../components/common/EmptyState.jsx";
import { useEvents } from "../../store/useEventsStore.jsx";
import { T } from "../../theme/tokens.js";

export default function StudentNotifications() {
  const { notifications, markNotificationRead } = useEvents();

  return (
    <Shell title="Notifications" subtitle="Reminders and status updates for the events you follow.">
      {notifications.length === 0 ? (
        <EmptyState icon={Bell} title="You're all caught up" />
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200/70 overflow-hidden">
          {notifications.map((n) => (
            <button
              key={n.id}
              onClick={() => markNotificationRead(n.id)}
              className="w-full text-left flex items-start gap-3 px-5 py-4 border-b border-slate-50 last:border-0 hover:bg-slate-50"
            >
              <span className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${n.read ? "bg-transparent" : "bg-primary"}`} />
              <p className={`text-sm ${n.read ? "text-slate-400" : "text-slate-700"}`} style={n.read ? {} : { color: T.heading }}>
                {n.text}
              </p>
            </button>
          ))}
        </div>
      )}
    </Shell>
  );
}
