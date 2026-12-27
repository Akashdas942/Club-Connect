import React from "react";
import Shell from "../../components/layout/Shell.jsx";
import CommitteeApprovalCard from "../../components/admin/CommitteeApprovalCard.jsx";
import { COMMITTEES } from "../../data/mockData.js";
import { useEvents } from "../../store/useEventsStore.jsx";
import { T } from "../../theme/tokens.js";

export default function AdminCommittees() {
  const { committees, decideCommittee } = useEvents();

  return (
    <Shell title="Committees" subtitle="Active clubs and pending applications.">
      <div className="space-y-8">
        <section>
          <h2 className="font-display font-semibold text-lg mb-3" style={{ color: T.heading }}>Active</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {Object.values(COMMITTEES).map((c) => (
              <div key={c.name} className="bg-white rounded-2xl border border-slate-200/70 p-5 flex items-center gap-3">
                <img src={c.logo} alt={c.name} className="w-11 h-11 rounded-xl object-cover" />
                <div>
                  <p className="font-medium" style={{ color: T.heading }}>{c.name}</p>
                  <p className="text-xs text-slate-400">{c.full}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-display font-semibold text-lg mb-3" style={{ color: T.heading }}>Pending applications</h2>
          <CommitteeApprovalCard committees={committees} onDecide={decideCommittee} />
        </section>
      </div>
    </Shell>
  );
}
