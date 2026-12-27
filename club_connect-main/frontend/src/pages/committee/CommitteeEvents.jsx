import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PlusCircle, ScanLine } from "lucide-react";
import Shell from "../../components/layout/Shell.jsx";
import StatusBadge from "../../components/common/StatusBadge.jsx";
import CategoryPill from "../../components/common/CategoryPill.jsx";
import RegistrationTable from "../../components/committee/RegistrationTable.jsx";
import Modal from "../../components/common/Modal.jsx";
import { useEvents } from "../../store/useEventsStore.jsx";
import { useAuth } from "../../auth/AuthContext.jsx";
import { T } from "../../theme/tokens.js";

export default function CommitteeEvents() {
  const { user } = useAuth();
  const { events, submitEventForApproval } = useEvents();
  const navigate = useNavigate();
  const [regEventId, setRegEventId] = useState(null);
  const mine = events.filter((e) => e.committee === user?.committee);
  const regEvent = events.find((e) => e.id === regEventId);

  return (
    <Shell title="My Events" subtitle="Everything your club has created, at every stage of the lifecycle.">
      <div className="flex justify-end mb-4">
        <button
          onClick={() => navigate("/committee/events/new")}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-white"
          style={{ background: T.primary }}
        >
          <PlusCircle size={16} /> Create event
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/70 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs text-slate-400 border-b border-slate-100">
              <th className="px-5 py-3 font-medium">Event</th>
              <th className="px-5 py-3 font-medium">Category</th>
              <th className="px-5 py-3 font-medium">Date</th>
              <th className="px-5 py-3 font-medium">Seats</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {mine.map((e) => (
              <tr key={e.id} className="border-b border-slate-50 last:border-0">
                <td className="px-5 py-3.5 flex items-center gap-3">
                  <img src={e.banner} alt={e.title} className="w-10 h-10 rounded-lg object-cover" />
                  <span className="font-medium" style={{ color: T.heading }}>{e.title}</span>
                </td>
                <td className="px-5 py-3.5"><CategoryPill category={e.category} /></td>
                <td className="px-5 py-3.5 text-slate-500">{e.date}</td>
                <td className="px-5 py-3.5 text-slate-500">{e.seatsFilled}/{e.seatsTotal}</td>
                <td className="px-5 py-3.5"><StatusBadge status={e.status} /></td>
                <td className="px-5 py-3.5">
                  <div className="flex justify-end gap-2">
                    {e.status === "DRAFT" && (
                      <button
                        onClick={() => submitEventForApproval(e.id)}
                        className="text-xs font-medium px-3 py-1.5 rounded-lg text-white"
                        style={{ background: T.primary }}
                      >
                        Submit
                      </button>
                    )}
                    {["REGISTRATION_OPEN", "REGISTRATION_CLOSED"].includes(e.status) && (
                      <>
                        <button onClick={() => setRegEventId(e.id)} className="text-xs font-medium px-3 py-1.5 rounded-lg bg-slate-100 text-slate-600">
                          Registrants
                        </button>
                        <button
                          onClick={() => navigate(`/committee/events/${e.id}/scan`)}
                          className="text-xs font-medium px-3 py-1.5 rounded-lg bg-slate-100 text-slate-600 flex items-center gap-1"
                        >
                          <ScanLine size={13} /> Scan
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal open={!!regEvent} onClose={() => setRegEventId(null)} maxWidth="max-w-2xl">
        {regEvent && <RegistrationTable event={regEvent} />}
      </Modal>
    </Shell>
  );
}
