import React, { useState } from "react";
import { Ticket } from "lucide-react";
import Shell from "../../components/layout/Shell.jsx";
import EmptyState from "../../components/common/EmptyState.jsx";
import StatusBadge from "../../components/common/StatusBadge.jsx";
import QRPassModal from "../../components/student/QRPassModal.jsx";
import { useEvents } from "../../store/useEventsStore.jsx";
import { T } from "../../theme/tokens.js";

export default function StudentRegistrations() {
  const { events, registrations, cancelRegistration } = useEvents();
  const [passEventId, setPassEventId] = useState(null);

  const myRegs = events
    .filter((e) => registrations[e.id])
    .map((e) => ({ event: e, reg: registrations[e.id] }));

  const passEvent = events.find((e) => e.id === passEventId);

  return (
    <Shell title="My Registrations" subtitle="Everything you've signed up for, confirmed or waitlisted.">
      {myRegs.length === 0 ? (
        <EmptyState icon={Ticket} title="No registrations yet" description="Head to Discover to find something worth signing up for." />
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200/70 overflow-hidden">
          {myRegs.map(({ event, reg }) => (
            <div key={event.id} className="flex items-center gap-4 px-5 py-4 border-b border-slate-50 last:border-0">
              <img src={event.banner} alt={event.title} className="w-16 h-16 rounded-xl object-cover shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate" style={{ color: T.heading }}>{event.title}</p>
                <p className="text-xs text-slate-400 mt-0.5">{event.date} · {event.venue}</p>
              </div>
              {reg.status === "WAITLISTED" ? (
                <span className="text-xs px-2.5 py-1 rounded-md font-medium bg-amber-50 text-amber-600">
                  Waitlist #{reg.position}
                </span>
              ) : (
                <StatusBadge status="REGISTRATION_OPEN" />
              )}
              <div className="flex gap-2 shrink-0">
                {reg.status === "CONFIRMED" && (
                  <button
                    onClick={() => setPassEventId(event.id)}
                    className="text-xs font-medium px-3 py-1.5 rounded-lg text-white"
                    style={{ background: T.primary }}
                  >
                    View pass
                  </button>
                )}
                <button
                  onClick={() => cancelRegistration(event)}
                  className="text-xs font-medium px-3 py-1.5 rounded-lg bg-slate-100 text-slate-500"
                >
                  Cancel
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      <QRPassModal event={passEvent} open={!!passEvent} onClose={() => setPassEventId(null)} />
    </Shell>
  );
}
