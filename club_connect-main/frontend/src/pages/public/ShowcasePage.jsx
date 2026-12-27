import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { SHOWCASE_GALLERY } from "../../data/mockData.js";
import { T } from "../../theme/tokens.js";

export default function ShowcasePage() {
  return (
    <div className="min-h-screen bg-appbg font-sans">
      <header className="max-w-6xl mx-auto px-8 py-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700">
          <ArrowLeft size={15} /> Back
        </Link>
        <h1 className="font-display font-semibold" style={{ color: T.heading }}>Past Events Showcase</h1>
        <span />
      </header>
      <div className="max-w-6xl mx-auto px-8 pb-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {SHOWCASE_GALLERY.map((s) => (
          <div key={s.id} className="bg-white rounded-2xl border border-slate-200/70 overflow-hidden">
            <img src={s.image} alt={s.title} className="w-full aspect-[4/3] object-cover" />
            <div className="p-3">
              <p className="text-sm font-medium" style={{ color: T.heading }}>{s.title}</p>
              <p className="text-xs text-slate-400">{s.committee}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
