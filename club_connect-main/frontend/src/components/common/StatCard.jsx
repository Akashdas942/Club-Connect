import React from "react";
import { T } from "../../theme/tokens.js";

export default function StatCard({ label, value, sub, icon: Icon, tint = T.primary }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/70 p-5 flex items-start justify-between">
      <div>
        <p className="text-sm text-slate-500">{label}</p>
        <p className="text-3xl font-semibold mt-1 font-display" style={{ color: T.heading }}>
          {value}
        </p>
        {sub && <p className="text-xs text-slate-400 mt-1">{sub}</p>}
      </div>
      {Icon && (
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
          style={{ background: tint + "1a" }}
        >
          <Icon size={18} style={{ color: tint }} />
        </div>
      )}
    </div>
  );
}
