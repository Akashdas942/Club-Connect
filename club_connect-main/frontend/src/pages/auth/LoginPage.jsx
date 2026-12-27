import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Sparkles, ArrowRight, GraduationCap, ShieldCheck, Building2 } from "lucide-react";
import { useAuth } from "../../auth/AuthContext.jsx";
import { T } from "../../theme/tokens.js";

const ROLE_HOME = {
  student: "/student/home",
  committee_admin: "/committee/dashboard",
  super_admin: "/admin/dashboard",
};

const DEMO_ACCOUNTS = [
  { email: "student@kjsit.edu.in", password: "student123", label: "Student", icon: GraduationCap },
  { email: "csi.admin@kjsit.edu.in", password: "csi123", label: "Committee Admin", icon: Building2 },
  { email: "admin@kjsit.edu.in", password: "admin123", label: "Super Admin", icon: ShieldCheck },
];

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const user = await login(email, password);
      const dest = location.state?.from?.pathname || ROLE_HOME[user.role];
      navigate(dest, { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (acc) => {
    setEmail(acc.email);
    setPassword(acc.password);
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-appbg font-sans">
      <div className="hidden lg:flex flex-col justify-between relative overflow-hidden p-10 text-white" style={{ background: T.sidebar }}>
        <div className="absolute inset-0 opacity-20">
          <img src="https://picsum.photos/seed/kjsit-campus/900/1200" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: T.accent + "33" }}>
            <Sparkles size={20} style={{ color: T.accent }} />
          </div>
          <p className="font-display font-semibold">KJSIT Smart Campus Hub</p>
        </div>
        <div className="relative">
          <h2 className="font-display text-4xl font-semibold leading-tight max-w-md">
            One campus. Every opportunity. Zero missed events.
          </h2>
          <p className="text-white/60 mt-4 max-w-sm text-sm">
            Discover CSI and IETE events ranked for you, check in with a QR pass, and collect verifiable certificates — all in one place.
          </p>
        </div>
        <p className="relative text-xs text-white/40">© 2026 K. J. Somaiya Institute of Technology</p>
      </div>

      <div className="flex items-center justify-center p-8">
        <div className="w-full max-w-sm">
          <h1 className="font-display font-semibold text-2xl" style={{ color: T.heading }}>Welcome back</h1>
          <p className="text-sm text-slate-500 mt-1">Sign in to your Opportunity Hub account.</p>

          <form onSubmit={submit} className="mt-6 space-y-3.5">
            <label className="block">
              <span className="text-xs font-medium text-slate-500 mb-1.5 block">Email</span>
              <input
                type="email"
                required
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@kjsit.edu.in"
                className="input"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-slate-500 mb-1.5 block">Password</span>
              <input
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="input"
              />
            </label>

            {error && <p className="text-xs text-danger">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-xl text-sm font-medium text-white flex items-center justify-center gap-2 disabled:opacity-60"
              style={{ background: T.primary }}
            >
              {loading ? "Signing in…" : "Sign in"} <ArrowRight size={15} />
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-slate-100">
            <p className="text-xs text-slate-400 mb-2.5">Try a demo account</p>
            <div className="flex gap-2">
              {DEMO_ACCOUNTS.map((acc) => (
                <button
                  key={acc.email}
                  onClick={() => fillDemo(acc)}
                  className="flex-1 flex flex-col items-center gap-1.5 border border-slate-200 rounded-xl py-3 hover:border-primary hover:bg-primary/5 transition-colors"
                >
                  <acc.icon size={16} className="text-slate-500" />
                  <span className="text-[11px] text-slate-500">{acc.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
