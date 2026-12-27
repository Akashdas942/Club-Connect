import React, { useState, useMemo } from "react";
import Shell from "../../components/layout/Shell.jsx";
import FilterBar from "../../components/events/FilterBar.jsx";
import EventGrid from "../../components/events/EventGrid.jsx";
import EventDetailsModal from "../../components/events/EventDetailsModal.jsx";
import QRPassModal from "../../components/student/QRPassModal.jsx";
import { useEvents } from "../../store/useEventsStore.jsx";

export default function StudentDiscover() {
  const { events, registrations, registerForEvent, cancelRegistration } = useEvents();
  const [filters, setFilters] = useState({ q: "", category: "All", committee: "All", status: "All" });
  const [openId, setOpenId] = useState(null);
  const [passEventId, setPassEventId] = useState(null);

  const filtered = useMemo(() => {
    return events.filter((e) => {
      if (filters.q && !e.title.toLowerCase().includes(filters.q.toLowerCase())) return false;
      if (filters.category !== "All" && e.category !== filters.category) return false;
      if (filters.committee !== "All" && e.committee !== filters.committee) return false;
      if (filters.status !== "All" && e.status !== filters.status) return false;
      if (["DRAFT", "PENDING_APPROVAL"].includes(e.status)) return false;
      return true;
    });
  }, [events, filters]);

  const openEvent = events.find((e) => e.id === openId);
  const passEvent = events.find((e) => e.id === passEventId);

  const handleRegister = (event) => {
    if (registrations[event.id]) {
      setOpenId(null);
      setPassEventId(event.id);
      return;
    }
    registerForEvent(event);
    setOpenId(null);
    setPassEventId(event.id);
  };

  return (
    <Shell title="Discover" subtitle="Every approved event across campus, in one catalog.">
      <div className="space-y-5">
        <FilterBar filters={filters} setFilters={setFilters} />
        <EventGrid events={filtered} onOpen={setOpenId} />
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
