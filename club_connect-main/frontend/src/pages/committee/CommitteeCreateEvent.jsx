import React from "react";
import { useNavigate } from "react-router-dom";
import Shell from "../../components/layout/Shell.jsx";
import EventForm from "../../components/committee/EventForm.jsx";
import { useEvents } from "../../store/useEventsStore.jsx";
import { useAuth } from "../../auth/AuthContext.jsx";

export default function CommitteeCreateEvent() {
  const { createEvent } = useEvents();
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <Shell title="Create Event" subtitle="A five-step wizard, autosaved as a draft until you submit for approval.">
      <div className="max-w-2xl">
        <EventForm
          onCreate={(form) => createEvent(form, user?.committee)}
          onDone={() => navigate("/committee/events")}
        />
      </div>
    </Shell>
  );
}
