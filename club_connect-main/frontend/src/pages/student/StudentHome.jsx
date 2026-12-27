import React, { useState } from "react";
import Shell from "../../components/layout/Shell.jsx";
import RecommendedCarousel from "../../components/student/RecommendedCarousel.jsx";
import EventGrid from "../../components/events/EventGrid.jsx";
import EventDetailsModal from "../../components/events/EventDetailsModal.jsx";
import QRPassModal from "../../components/student/QRPassModal.jsx";
import { useEvents } from "../../store/useEventsStore.jsx";
import { useAuth } from "../../auth/AuthContext.jsx";
import { CATEGORY_COLORS } from "../../theme/tokens.js";

export default function StudentHome() {
  const { user } = useAuth();
  const { events, registrations, registerForEvent, cancelRegistration } = useEvents();
  const [openId, setOpenId] = useState(null);
  const [passEventId, setPassEventId] = useState(null);

  const openEvent = events.find((e) => e.id === openId);
  const passEvent = events.find((e) => e.id === passEventId);
  const upcoming = events.filter((e) => e.status === "REGISTRATION_OPEN");

  const handleRegister = (event) => {
    if (registrations[event.id]) {
      setOpenId(null);
      setPassEventId(event.id);
      return;
    }
    registerForEvent(event);
    setOpenId(null);
    if (event.seatsFilled + 1 <= event.seatsTotal) setPassEventId(event.id);
  };

  return (
    <Shell title={`Welcome back, ${user?.name?.split(" ")[0]}`} subtitle="Here's what's happening across CSI and IETE this week.">
      <div className="space-y-10">
        <RecommendedCarousel events={events} onOpen={setOpenId} />

        <section>
          <h2 className="font-display font-semibold text-lg mb-3">Category rails</h2>
          <div className="flex flex-wrap gap-2 mb-4">
            {Object.keys(CATEGORY_COLORS).map((c) => (
              <span key={c} className="text-xs px-3 py-1.5 rounded-full border border-slate-200 text-slate-500 bg-white">
                {c}
              </span>
            ))}
          </div>
          <EventGrid events={upcoming} onOpen={setOpenId} />
        </section>
      </div>

      <EventDetailsModal
        event={openEvent}
        open={!!openEvent}
        onClose={() => setOpenId(null)}
        registration={openEvent ? registrations[openEvent.id] : null}
        onRegister={handleRegister}
        onCancel={(e) => { cancelRegistration(e); setOpenId(null); }}
      />
      <QRPassModal event={passEvent} open={!!passEvent} onClose={() => setPassEventId(null)} />
    </Shell>
  );
}
