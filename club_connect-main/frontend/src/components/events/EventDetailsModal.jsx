import React, { useState } from "react";
import { CalendarDays, MapPin, Users, Share2, CheckCircle2, Clock } from "lucide-react";
import Modal from "../common/Modal.jsx";
import StatusBadge from "../common/StatusBadge.jsx";
import CategoryPill from "../common/CategoryPill.jsx";
import { T } from "../../theme/tokens.js";

const TABS = ["Overview", "Logistics", "Past Editions"];

export default function EventDetailsModal({ event, open, onClose, registration, onRegister, onCancel }) {
  const [tab, setTab] = useState("Overview");
  if (!event) return null;

  const seatsLeft = event.seatsTotal - event.seatsFilled;
  const isFull = seatsLeft <= 0;
  const isOpen = event.status === "REGISTRATION_OPEN";

  return (
    <Modal open={open} onClose={onClose} maxWidth="max-w-2xl">
      <div className="relative aspect-[16/7] bg-slate-100">
        <img src={event.banner} alt={event.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between">
          <div>
            <div className="flex gap-2 mb-2">
              <CategoryPill category={event.category} />
              <StatusBadge status={event.status} />
            </div>
            <h2 className="text-white font-display font-semibold text-2xl leading-tight">{event.title}</h2>
            <p className="text-white/70 text-sm mt-0.5">{event.committee}</p>
          </div>
        </div>
      </div>

      <div className="px-6 pt-4 flex gap-1 border-b border-slate-100">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-3 py-2.5 text-sm font-medium border-b-2 -mb-px transition-colors ${
              tab === t ? "border-primary text-primary" : "border-transparent text-slate-400 hover:text-slate-600"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="px-6 py-5 min-h-[160px]">
        {tab === "Overview" && (
          <div className="space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">{event.desc}</p>
            <ul className="text-sm text-slate-500 space-y-1.5 list-disc pl-4">
              <li>Open to all years and departments unless noted otherwise.</li>
              <li>Bring your KJSIT ID card for on-site verification.</li>
              <li>Certificates are issued only to students marked present.</li>
            </ul>
          </div>
        )}
        {tab === "Logistics" && (
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex items-start gap-2.5">
              <CalendarDays size={16} className="text-slate-400 mt-0.5" />
              <div>
                <p className="text-slate-400 text-xs">Date & time</p>
                <p className="text-slate-700 font-medium">{event.date} · {event.time}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <MapPin size={16} className="text-slate-400 mt-0.5" />
              <div>
                <p className="text-slate-400 text-xs">Venue</p>
                <p className="text-slate-700 font-medium">{event.venue}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Users size={16} className="text-slate-400 mt-0.5" />
              <div>
                <p className="text-slate-400 text-xs">Capacity</p>
                <p className="text-slate-700 font-medium">{event.seatsFilled}/{event.seatsTotal} registered</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Clock size={16} className="text-slate-400 mt-0.5" />
              <div>
                <p className="text-slate-400 text-xs">Registration deadline</p>
                <p className="text-slate-700 font-medium">1 day before event</p>
              </div>
            </div>
          </div>
        )}
        {tab === "Past Editions" && (
          <div className="grid grid-cols-3 gap-2">
            {[1, 2, 3].map((i) => (
              <img
                key={i}
                src={`https://picsum.photos/seed/${event.id}-past-${i}/300/200`}
                alt="Past edition"
                className="rounded-lg object-cover aspect-[3/2]"
              />
            ))}
            <p className="col-span-3 text-xs text-slate-400 mt-1">
              Photos and testimonials from previous editions of this event.
            </p>
          </div>
        )}
      </div>

      <div className="px-6 pb-6 flex items-center gap-3">
        {registration ? (
          registration.status === "WAITLISTED" ? (
            <div className="flex-1 flex items-center justify-between bg-amber-50 text-amber-700 rounded-xl px-4 py-3 text-sm">
              <span>You're #{registration.position} on the waitlist</span>
              <button onClick={() => onCancel(event)} className="font-medium underline">Leave waitlist</button>
            </div>
          ) : (
            <div className="flex-1 flex items-center justify-between bg-emerald-50 text-emerald-700 rounded-xl px-4 py-3 text-sm">
              <span className="flex items-center gap-1.5"><CheckCircle2 size={15} /> You're registered</span>
              <button onClick={() => onCancel(event)} className="font-medium underline">Cancel</button>
            </div>
          )
        ) : (
          <button
            disabled={!isOpen}
            onClick={() => onRegister(event)}
            className="flex-1 py-3 rounded-xl text-sm font-medium text-white disabled:opacity-40 disabled:cursor-not-allowed"
            style={{ background: T.primary }}
          >
            {!isOpen ? "Registration closed" : isFull ? "Join waitlist" : "Register now"}
          </button>
        )}
        <button className="w-11 h-11 rounded-xl border border-slate-200 flex items-center justify-center text-slate-400 hover:bg-slate-50">
          <Share2 size={16} />
        </button>
      </div>
    </Modal>
  );
}
