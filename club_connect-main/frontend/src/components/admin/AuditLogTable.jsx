import React from "react";
import { T } from "../../theme/tokens.js";

export default function AuditLogTable({ log }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/70 overflow-hidden">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-xs text-slate-400 border-b border-slate-100">
            <th className="px-5 py-3 font-medium">Actor</th>
            <th className="px-5 py-3 font-medium">Action</th>
            <th className="px-5 py-3 font-medium">Target</th>
            <th className="px-5 py-3 font-medium">Time</th>
          </tr>
        </thead>
        <tbody>
          {log.map((l) => (
            <tr key={l.id} className="border-b border-slate-50 last:border-0">
              <td className="px-5 py-3.5" style={{ color: T.heading }}>{l.actor}</td>
              <td className="px-5 py-3.5 text-slate-500">{l.action}</td>
              <td className="px-5 py-3.5 text-slate-500">{l.target}</td>
              <td className="px-5 py-3.5 text-slate-400 text-xs">{l.time}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
