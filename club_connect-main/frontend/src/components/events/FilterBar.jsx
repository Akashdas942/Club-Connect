import React from "react";
import { Search } from "lucide-react";

const CATEGORIES = ["All", "Hackathons", "MUN / Debates", "Career & Seminars", "Competitions", "Cultural", "Sports"];
const COMMITTEES = ["All", "CSI", "IETE"];

export default function FilterBar({ filters, setFilters }) {
  const set = (patch) => setFilters((f) => ({ ...f, ...patch }));

  return (
    <div className="bg-white rounded-2xl border border-slate-200/70 p-3 flex flex-wrap items-center gap-2">
      <div className="flex items-center gap-2 bg-slate-50 rounded-xl px-3 py-2 flex-1 min-w-[200px]">
        <Search size={15} className="text-slate-400" />
        <input
          value={filters.q}
          onChange={(e) => set({ q: e.target.value })}
          placeholder="Search events…"
          className="text-sm outline-none bg-transparent w-full placeholder:text-slate-400"
        />
      </div>

      <select
        value={filters.category}
        onChange={(e) => set({ category: e.target.value })}
        className="text-sm border border-slate-200 rounded-xl px-3 py-2 text-slate-600 bg-white"
      >
        {CATEGORIES.map((c) => (
          <option key={c} value={c}>{c === "All" ? "All categories" : c}</option>
        ))}
      </select>

      <select
        value={filters.committee}
        onChange={(e) => set({ committee: e.target.value })}
        className="text-sm border border-slate-200 rounded-xl px-3 py-2 text-slate-600 bg-white"
      >
        {COMMITTEES.map((c) => (
          <option key={c} value={c}>{c === "All" ? "All committees" : c}</option>
        ))}
      </select>

      <select
        value={filters.status}
        onChange={(e) => set({ status: e.target.value })}
        className="text-sm border border-slate-200 rounded-xl px-3 py-2 text-slate-600 bg-white"
      >
        <option value="All">Any status</option>
        <option value="REGISTRATION_OPEN">Registration open</option>
        <option value="COMPLETED">Completed</option>
      </select>
    </div>
  );
}
