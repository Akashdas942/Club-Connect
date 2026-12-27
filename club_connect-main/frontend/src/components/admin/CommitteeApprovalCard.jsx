import React from "react";
import { Check, X, Building2 } from "lucide-react";
import EmptyState from "../common/EmptyState.jsx";
import { T } from "../../theme/tokens.js";

export default function CommitteeApprovalCard({ committees, onDecide }) {
  if (!committees.length) {
    return <EmptyState icon={Building2} title="No pending committee applications" description="New club applications will appear here for review." />;
  }
  return (
    <div className="grid sm:grid-cols-2 gap-4">
      {committees.map((c) => (
        <div key={c.id} className="bg-white rounded-2xl border border-slate-200/70 p-5">
          <div className="flex items-center gap-3">
            <img src={c.logo} alt={c.name} className="w-11 h-11 rounded-xl object-cover" />
            <div>
              <p className="font-medium" style={{ color: T.heading }}>{c.name}</p>
              <p className="text-xs text-slate-400">{c.category}</p>
            </div>
          </div>
          <div className="mt-3 text-sm text-slate-500 space-y-1">
            <p>Faculty advisor: {c.advisor}</p>
            <p>Proposed admin: {c.email}</p>
          </div>
          <div className="flex gap-2 mt-4">
            <button onClick={() => onDecide(c.id, "reject")} className="flex-1 py-2 rounded-lg text-sm font-medium bg-red-50 text-red-500 hover:bg-red-100 flex items-center justify-center gap-1.5">
              <X size={14} /> Reject
            </button>
            <button onClick={() => onDecide(c.id, "approve")} className="flex-1 py-2 rounded-lg text-sm font-medium text-white flex items-center justify-center gap-1.5" style={{ background: T.success }}>
              <Check size={14} /> Approve
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
