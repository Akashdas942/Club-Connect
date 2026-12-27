import React, { useState } from "react";
import { Check, X, CalendarDays, MapPin, Users } from "lucide-react";
import CategoryPill from "../common/CategoryPill.jsx";
import EmptyState from "../common/EmptyState.jsx";
import { ShieldCheck } from "lucide-react";
import { T } from "../../theme/tokens.js";

export default function ApprovalQueue({ events, onDecide }) {
  const [reasonFor, setReasonFor] = useState(null);
  const [reason, setReason] = useState("");
  const pending = events.filter((e) => e.status === "PENDING_APPROVAL");

  if (!pending.length) {
    return <EmptyState icon={ShieldCheck} title="No events waiting for review" description="New submissions from committees will show up here." />;
  }

  return (
    <div className="space-y-4">
      {pending.map((e) => (
        <div key={e.id} className="bg-white rounded-2xl border border-slate-200/70 overflow-hidden flex flex-col md:flex-row">
          <img src={e.banner} alt={e.title} className="w-full md:w-56 h-40 md:h-auto object-cover" />
          <div className="p-5 flex-1">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex gap-2 mb-2"><CategoryPill category={e.category} /></div>
                <p className="font-display font-semibold" style={{ color: T.heading }}>{e.title}</p>
                <p className="text-xs text-slate-400 mt-0.5">{e.committee}</p>
              </div>
            </div>
            <p className="text-sm text-slate-500 mt-2 line-clamp-2">{e.desc}</p>
            <div className="flex flex-wrap gap-4 mt-3 text-xs text-slate-500">
              <span className="flex items-center gap-1"><CalendarDays size={12} /> {e.date}</span>
              <span className="flex items-center gap-1"><MapPin size={12} /> {e.venue}</span>
              <span className="flex items-center gap-1"><Users size={12} /> {e.seatsTotal} seats</span>
            </div>

            {reasonFor === e.id ? (
              <div className="mt-4 flex gap-2">
                <input
                  value={reason}
                  onChange={(ev) => setReason(ev.target.value)}
                  placeholder="Reason for rejection…"
                  className="input"
                />
                <button
                  onClick={() => { onDecide(e.id, "reject", reason); setReasonFor(null); setReason(""); }}
                  className="px-4 py-2 rounded-lg text-sm font-medium bg-red-500 text-white shrink-0"
                >
                  Confirm reject
                </button>
                <button onClick={() => setReasonFor(null)} className="px-3 py-2 rounded-lg text-sm bg-slate-100 text-slate-500 shrink-0">
                  Cancel
                </button>
              </div>
            ) : (
              <div className="flex gap-2 mt-4">
                <button onClick={() => setReasonFor(e.id)} className="flex-1 py-2 rounded-lg text-sm font-medium bg-red-50 text-red-500 hover:bg-red-100">
                  Reject
                </button>
                <button
                  onClick={() => onDecide(e.id, "approve")}
                  className="flex-1 py-2 rounded-lg text-sm font-medium text-white flex items-center justify-center gap-1.5"
                  style={{ background: T.success }}
                >
                  <Check size={14} /> Approve
                </button>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
