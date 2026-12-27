import React from "react";
import { Link } from "react-router-dom";
import { Sparkles, QrCode, Award, BarChart3, ArrowRight } from "lucide-react";
import { T } from "../../theme/tokens.js";

const FEATURES = [
  { icon: Sparkles, title: "AI-ranked discovery", desc: "One feed, ranked to your interests, department and year — not a broadcast list." },
  { icon: QrCode, title: "QR check-in", desc: "Skip the paper sign-in sheet. Scan a pass, get verified in seconds." },
  { icon: Award, title: "Verifiable certificates", desc: "Every certificate carries a QR anyone can use to confirm it's real." },
  { icon: BarChart3, title: "Live committee analytics", desc: "CSI and IETE leads see registrations and feedback the moment they happen." },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-appbg font-sans">
      <header className="flex items-center justify-between px-8 py-5 max-w-6xl mx-auto">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: T.accent + "22" }}>
            <Sparkles size={17} style={{ color: T.accent }} />
          </div>
          <span className="font-display font-semibold" style={{ color: T.heading }}>Club Connect</span>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/showcase" className="text-sm text-slate-500 hover:text-slate-700">Showcase</Link>
          <Link to="/login" className="text-sm font-medium px-4 py-2 rounded-xl text-white" style={{ background: T.primary }}>
            Sign in
          </Link>
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-8 pt-16 pb-20 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="font-display font-semibold text-5xl leading-[1.05]" style={{ color: T.heading }}>
            One campus.<br />Every opportunity.<br />
            <span style={{ color: T.primary }}>Zero missed events.</span>
          </h1>
          <p className="text-slate-500 mt-5 max-w-md">
            CSI and IETE events, hackathons, workshops and seminars — ranked for you,
            checked in with a QR code, and rewarded with certificates you can actually verify.
          </p>
          <Link
            to="/login"
            className="inline-flex items-center gap-2 mt-7 px-5 py-3 rounded-xl text-sm font-medium text-white"
            style={{ background: T.primary }}
          >
            Get started <ArrowRight size={15} />
          </Link>
        </div>
        <div className="relative">
          <img
            //src="https://picsum.photos/seed/kjsit-hero/640/480"
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHKY_OjqmCQOp8CaEaK9JjwTSxYfsVoqbJ7XRfZCz4TYUY8osocBsR8byg&s=10"
            alt="Students at a KJSIT campus event"
           className="rounded-3xl object-cover w-[450px] h-[350px] shadow-xl"
          />
          <div className="absolute -bottom-5 -left-5 bg-white rounded-2xl shadow-lg px-4 py-3 flex items-center gap-2">
            <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: T.success + "22" }}>
              <Award size={15} style={{ color: T.success }} />
            </div>
            <div className="text-xs">
              <p className="font-medium" style={{ color: T.heading }}>1,520+ certificates</p>
              <p className="text-slate-400">issued this year</p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-8 pb-24 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {FEATURES.map((f) => (
          <div key={f.title} className="bg-white rounded-2xl border border-slate-200/70 p-5">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ background: T.primary + "1a" }}>
              <f.icon size={18} style={{ color: T.primary }} />
            </div>
            <p className="font-medium text-sm" style={{ color: T.heading }}>{f.title}</p>
            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
