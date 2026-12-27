import React from "react";
import EventCard from "./EventCard.jsx";
import EmptyState from "../common/EmptyState.jsx";
import { CalendarX2 } from "lucide-react";

export default function EventGrid({ events, onOpen, variant = "default", emptyLabel = "No events match your filters" }) {
  if (!events.length) {
    return (
      <EmptyState
        icon={CalendarX2}
        title={emptyLabel}
        description="Try widening your date range or clearing a filter."
      />
    );
  }
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {events.map((e) => (
        <EventCard key={e.id} event={e} onOpen={onOpen} variant={variant} />
      ))}
    </div>
  );
}
