import React from "react";
import { useParams, Link } from "react-router-dom";
import { ShieldCheck, ArrowLeft } from "lucide-react";
import { T } from "../../theme/tokens.js";

export default function CertificateVerifierPage() {
  const { certificateId } = useParams();
  // Demo heuristic: any ID containing "KJSIT" verifies successfully.
  // Wire this up to GET /certificates/verify/:certId once the backend exists.
  const valid = certificateId?.toUpperCase().includes("KJSIT");

  return (
    <div className="min-h-screen bg-appbg font-sans flex items-center justify-center px-6">
      <div className="max-w-sm w-full">
        <Link to="/" className="flex items-center gap-1.5 text-sm text-slate-500 mb-6"><ArrowLeft size={15} /> Home</Link>
        <div className="bg-white rounded-2xl border border-slate-200/70 p-6 text-center">
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4"
            style={{ background: (valid ? T.success : T.danger) + "22" }}
          >
            <ShieldCheck size={22} style={{ color: valid ? T.success : T.danger }} />
          </div>
          <p className="font-display font-semibold text-lg" style={{ color: T.heading }}>
            {valid ? "Certificate verified" : "Could not be verified"}
          </p>
          <p className="text-xs text-slate-400 mt-1 break-all">{certificateId}</p>
          {valid && (
            <div className="mt-4 text-sm text-slate-600 space-y-1 text-left bg-slate-50 rounded-xl p-3">
              <p><span className="text-slate-400">Event:</span> HackSomaiya 6.0</p>
              <p><span className="text-slate-400">Issued by:</span> CSI, KJSIT</p>
              <p><span className="text-slate-400">Issued on:</span> 20 Sep 2026</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
