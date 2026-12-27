import React from "react";
import { T } from "../../theme/tokens.js";

const DEMO_REGISTRANTS = [
  { name: "Aditi Rao", roll: "TE-CS-042", status: "CONFIRMED", email: "aditi.rao@kjsit.edu.in" },
  { name: "Kabir Shah", roll: "TE-CS-018", status: "CONFIRMED", email: "kabir.shah@kjsit.edu.in" },
  { name: "Meera Iyer", roll: "SE-EXTC-009", status: "WAITLISTED", email: "meera.iyer@kjsit.edu.in" },
];

export default function RegistrationTable({ event }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/70 overflow-hidden">
      <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between">
        <p className="font-medium text-sm" style={{ color: T.heading }}>{event.title} — Registrations</p>
        <p className="text-xs text-slate-400">{event.seatsFilled}/{event.seatsTotal} confirmed</p>
      </div>
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-xs text-slate-400 border-b border-slate-100">
            <th className="px-5 py-3 font-medium">Name</th>
            <th className="px-5 py-3 font-medium">Roll No.</th>
            <th className="px-5 py-3 font-medium">Email</th>
            <th className="px-5 py-3 font-medium">Status</th>
          </tr>
        </thead>
        <tbody>
          {DEMO_REGISTRANTS.map((r) => (
            <tr key={r.roll} className="border-b border-slate-50 last:border-0">
              <td className="px-5 py-3.5" style={{ color: T.heading }}>{r.name}</td>
              <td className="px-5 py-3.5 text-slate-500">{r.roll}</td>
              <td className="px-5 py-3.5 text-slate-500">{r.email}</td>
              <td className="px-5 py-3.5">
                <span
                  className="px-2.5 py-1 rounded-md text-xs font-medium"
                  style={{
                    background: r.status === "CONFIRMED" ? "#10B98122" : "#F59E0B22",
                    color: r.status === "CONFIRMED" ? T.success : T.pending,
                  }}
                >
                  {r.status === "CONFIRMED" ? "Confirmed" : "Waitlisted"}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
