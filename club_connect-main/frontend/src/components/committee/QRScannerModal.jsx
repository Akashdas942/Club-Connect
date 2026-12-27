import React, { useState } from "react";
import { ScanLine, CheckCircle2, XCircle, Search, RefreshCw } from "lucide-react";
import { useUIStore } from "../../store/useUIStore.js";
import { T } from "../../theme/tokens.js";

/**
 * Demo scanner: simulates the html5-qrcode flow described in the PRD
 * (Workflow 5) without needing camera access. Swap `simulateScan()` for a
 * real Html5QrcodeScanner instance + your POST /attendance/scan call once
 * the backend exists — the surrounding state machine (scannerStatus,
 * ScanResultCard, manual fallback) is already wired for it.
 */
const DEMO_ROSTER = [
  { rollNo: "TE-CS-042", name: "Aditi Rao", photo: "https://i.pravatar.cc/80?img=47" },
  { rollNo: "TE-CS-018", name: "Kabir Shah", photo: "https://i.pravatar.cc/80?img=15" },
  { rollNo: "SE-EXTC-009", name: "Meera Iyer", photo: "https://i.pravatar.cc/80?img=25" },
];

export default function QRScannerModal({ event, onMarkAttendance }) {
  const scannerStatus = useUIStore((s) => s.scannerStatus);
  const setScannerStatus = useUIStore((s) => s.setScannerStatus);
  const [result, setResult] = useState(null);
  const [checkedIn, setCheckedIn] = useState([]);
  const [rollQuery, setRollQuery] = useState("");

  const simulateScan = () => {
    setScannerStatus("scanning");
    setTimeout(() => {
      const student = DEMO_ROSTER[Math.floor(Math.random() * DEMO_ROSTER.length)];
      const already = checkedIn.includes(student.rollNo);
      if (already) {
        setResult({ ok: false, student, reason: "ALREADY_CHECKED_IN" });
        setScannerStatus("error");
      } else {
        setResult({ ok: true, student });
        setScannerStatus("success");
        setCheckedIn((prev) => [...prev, student.rollNo]);
        onMarkAttendance?.(event.id, student.rollNo);
      }
      setTimeout(() => setScannerStatus("idle"), 1800);
    }, 900);
  };

  const manualCheckIn = () => {
    const student = DEMO_ROSTER.find((s) => s.rollNo.toLowerCase().includes(rollQuery.toLowerCase()));
    if (!student) return;
    if (!checkedIn.includes(student.rollNo)) {
      setCheckedIn((prev) => [...prev, student.rollNo]);
      onMarkAttendance?.(event.id, student.rollNo);
      setResult({ ok: true, student });
    }
    setRollQuery("");
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/70 overflow-hidden">
      <div className="p-5 border-b border-slate-100 flex items-center justify-between">
        <div>
          <p className="font-medium text-sm" style={{ color: T.heading }}>{event.title} — Live scanner</p>
          <p className="text-xs text-slate-400 mt-0.5">Event day check-in</p>
        </div>
        <div className="text-sm font-medium px-3 py-1.5 rounded-lg bg-slate-50" style={{ color: T.heading }}>
          {checkedIn.length} / {event.seatsTotal} checked in
        </div>
      </div>

      <div className="p-6 grid md:grid-cols-2 gap-6">
        <div>
          <div
            className={`relative aspect-square rounded-2xl flex flex-col items-center justify-center gap-3 border-2 transition-colors ${
              scannerStatus === "success"
                ? "border-emerald-400 bg-emerald-50"
                : scannerStatus === "error"
                ? "border-red-400 bg-red-50 animate-shake"
                : "border-slate-200 bg-slate-900"
            }`}
          >
            {scannerStatus === "idle" || scannerStatus === "scanning" ? (
              <>
                <ScanLine size={40} className={scannerStatus === "scanning" ? "text-white animate-pulse" : "text-white/60"} />
                <p className="text-white/60 text-xs">{scannerStatus === "scanning" ? "Reading QR code…" : "Point camera at a student's pass"}</p>
              </>
            ) : scannerStatus === "success" ? (
              <>
                <CheckCircle2 size={40} className="text-emerald-500" />
                <p className="text-emerald-600 text-sm font-medium">{result?.student?.name} checked in</p>
              </>
            ) : (
              <>
                <XCircle size={40} className="text-red-500" />
                <p className="text-red-600 text-sm font-medium">
                  {result?.student?.name} already checked in
                </p>
              </>
            )}
          </div>
          <button
            onClick={simulateScan}
            disabled={scannerStatus !== "idle"}
            className="mt-3 w-full py-2.5 rounded-xl text-sm font-medium text-white flex items-center justify-center gap-2 disabled:opacity-50"
            style={{ background: T.primary }}
          >
            <RefreshCw size={14} /> Simulate scan
          </button>
        </div>

        <div>
          <p className="text-xs font-medium text-slate-500 mb-2">Manual check-in fallback</p>
          <div className="flex gap-2 mb-4">
            <input
              value={rollQuery}
              onChange={(e) => setRollQuery(e.target.value)}
              placeholder="Search roll number…"
              className="input"
            />
            <button onClick={manualCheckIn} className="px-3.5 rounded-xl bg-slate-100 text-slate-500 flex items-center justify-center">
              <Search size={15} />
            </button>
          </div>

          <p className="text-xs font-medium text-slate-500 mb-2">Recently checked in</p>
          <div className="space-y-2 max-h-52 overflow-y-auto">
            {checkedIn.length === 0 && <p className="text-xs text-slate-400">No check-ins yet.</p>}
            {checkedIn.map((roll) => {
              const s = DEMO_ROSTER.find((d) => d.rollNo === roll);
              return (
                <div key={roll} className="flex items-center gap-2.5 bg-slate-50 rounded-lg px-3 py-2">
                  <img src={s.photo} alt={s.name} className="w-7 h-7 rounded-full object-cover" />
                  <div className="min-w-0">
                    <p className="text-sm text-slate-700 truncate">{s.name}</p>
                    <p className="text-[11px] text-slate-400">{s.rollNo}</p>
                  </div>
                  <CheckCircle2 size={14} className="text-emerald-500 ml-auto shrink-0" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
