import React from "react";
import Shell from "../../components/layout/Shell.jsx";
import { useAuth } from "../../auth/AuthContext.jsx";
import { T } from "../../theme/tokens.js";

export default function StudentProfile() {
  const { user } = useAuth();

  return (
    <Shell title="Profile" subtitle="Your interests power the recommendation feed.">
      <div className="bg-white rounded-2xl border border-slate-200/70 p-6 max-w-lg">
        <div className="flex items-center gap-4">
          <img src={user?.avatar} alt={user?.name} className="w-16 h-16 rounded-full object-cover" />
          <div>
            <p className="font-display font-semibold text-lg" style={{ color: T.heading }}>{user?.name}</p>
            <p className="text-sm text-slate-400">{user?.rollNo} · {user?.department}</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 mt-6">
          <Field label="Department" value={user?.department} />
          <Field label="Year" value={user?.year} />
          <Field label="Email" value={user?.email} />
          <Field label="Roll number" value={user?.rollNo} />
        </div>
        <p className="text-xs text-slate-400 mt-6">
          Editing profile fields is wired to a static form here — connect it to
          <code className="mx-1 px-1.5 py-0.5 bg-slate-100 rounded">PATCH /students/me</code>
          once your backend is ready.
        </p>
      </div>
    </Shell>
  );
}

function Field({ label, value }) {
  return (
    <div>
      <p className="text-xs text-slate-400">{label}</p>
      <p className="text-sm font-medium mt-0.5" style={{ color: T.heading }}>{value}</p>
    </div>
  );
}
