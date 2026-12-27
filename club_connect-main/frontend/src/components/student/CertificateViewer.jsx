import React from "react";
import { QRCodeSVG } from "qrcode.react";
import { Download, ShieldCheck, Share2 } from "lucide-react";
import { T } from "../../theme/tokens.js";
import { useAuth } from "../../auth/AuthContext.jsx";

export default function CertificateViewer({ event }) {
  const { user } = useAuth();
  const certId = `KJSIT-${event.id.toUpperCase()}-${(user?.rollNo || "GUEST").replace(/\W/g, "")}`;
  const verifyUrl = `/verify/certificate/${certId}`;

  return (
    <div className="bg-white rounded-2xl border border-slate-200/70 overflow-hidden">
      <div
        className="p-6 text-center relative"
        style={{ background: `linear-gradient(135deg, ${T.sidebar}, #312e81)` }}
      >
        <p className="text-white/50 text-[11px] tracking-wide uppercase">Certificate of participation</p>
        <p className="text-white font-display font-semibold text-lg mt-2">{event.title}</p>
        <p className="text-white/70 text-sm mt-1">awarded to</p>
        <p className="text-white font-display text-xl mt-0.5">{user?.name}</p>
        <p className="text-white/50 text-xs mt-3">{event.committee} · {event.date}</p>
        <div className="absolute top-4 right-4 bg-white/10 rounded-lg p-1.5">
          <QRCodeSVG value={verifyUrl} size={44} fgColor="#fff" bgColor="transparent" />
        </div>
      </div>
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-xs text-slate-400">
          <ShieldCheck size={13} /> {certId}
        </div>
        <div className="flex gap-2">
          <button className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center hover:bg-slate-50">
            <Share2 size={14} className="text-slate-400" />
          </button>
          <button
            className="px-3 py-1.5 rounded-lg text-xs font-medium text-white flex items-center gap-1.5"
            style={{ background: T.primary }}
          >
            <Download size={13} /> Download
          </button>
        </div>
      </div>
    </div>
  );
}
