import React from "react";
import { QRCodeSVG } from "qrcode.react";
import { Download, CalendarDays, MapPin } from "lucide-react";
import Modal from "../common/Modal.jsx";
import { T } from "../../theme/tokens.js";
import { useAuth } from "../../auth/AuthContext.jsx";

export default function QRPassModal({ event, open, onClose }) {
  const { user } = useAuth();
  if (!event) return null;

  const payload = JSON.stringify({ eventId: event.id, roll: user?.rollNo || "GUEST", ts: Date.now() });

  return (
    <Modal open={open} onClose={onClose} maxWidth="max-w-sm">
      <div className="p-6 text-center">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Digital event pass</p>
        <h3 className="font-display font-semibold text-lg mt-1" style={{ color: T.heading }}>{event.title}</h3>

        <div className="my-5 flex justify-center">
          <div className="p-4 bg-white border border-slate-200 rounded-2xl">
            <QRCodeSVG value={payload} size={180} fgColor={T.heading} />
          </div>
        </div>

        <div className="flex items-center justify-center gap-4 text-xs text-slate-500 mb-1">
          <span className="flex items-center gap-1"><CalendarDays size={12} /> {event.date}</span>
          <span className="flex items-center gap-1"><MapPin size={12} /> {event.venue}</span>
        </div>
        <p className="text-xs text-slate-400 mb-5">
          {user?.name} · {user?.rollNo}
        </p>

        <button
          className="w-full py-2.5 rounded-xl text-sm font-medium text-white flex items-center justify-center gap-2"
          style={{ background: T.primary }}
        >
          <Download size={15} /> Save pass
        </button>
        <p className="text-[11px] text-slate-400 mt-3">
          Show this at the venue entrance. The QR encodes your registration ID only — no personal data.
        </p>
      </div>
    </Modal>
  );
}
