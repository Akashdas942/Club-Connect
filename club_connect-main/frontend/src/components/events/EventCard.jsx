import React from "react";
import { CalendarDays, MapPin, Sparkles } from "lucide-react";
import StatusBadge from "../common/StatusBadge.jsx";
import CategoryPill from "../common/CategoryPill.jsx";
import { T } from "../../theme/tokens.js";

export default function EventCard({ event, onOpen, variant = "default" }) {
  const seatsLeft = event.seatsTotal - event.seatsFilled;
  const isFull = seatsLeft <= 0;
  const pct = Math.min(100, Math.round((event.seatsFilled / event.seatsTotal) * 100));

  return (
    <button
      onClick={() => onOpen(event.id)}
      className="group text-left bg-white rounded-2xl border border-slate-200/70 overflow-hidden hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
        <img
          src={event.banner}
          alt={event.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 left-3">
          <CategoryPill category={event.category} />
        </div>
        {variant === "recommended" && event.match != null && (
          <div
            className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold text-white shadow"
            style={{ background: `linear-gradient(135deg, ${T.accent}, ${T.primary})` }}
          >
            <Sparkles size={11} /> {event.match}% Match
          </div>
        )}
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display font-semibold text-[15px] leading-snug" style={{ color: T.heading }}>
            {event.title}
          </h3>
        </div>
        <p className="text-xs text-slate-400 mt-0.5">{event.committee}</p>

        <div className="mt-3 space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <CalendarDays size={13} /> {event.date} · {event.time}
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <MapPin size={13} /> {event.venue}
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <StatusBadge status={event.status} />
          {["REGISTRATION_OPEN", "COMPLETED"].includes(event.status) && (
            <span className="text-xs font-medium" style={{ color: isFull ? T.pending : T.body }}>
              {isFull ? "Waitlist open" : `${seatsLeft} seats left`}
            </span>
          )}
        </div>

        {["REGISTRATION_OPEN"].includes(event.status) && (
          <div className="mt-2 h-1.5 rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full rounded-full"
              style={{ width: `${pct}%`, background: isFull ? T.pending : T.success }}
            />
          </div>
        )}
      </div>
    </button>
  );
}
