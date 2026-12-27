import React from "react";
import { useNavigate } from "react-router-dom";
import { ShieldAlert } from "lucide-react";
import { T } from "../theme/tokens.js";

export default function Unauthorized() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-appbg text-center px-6">
      <ShieldAlert size={32} className="text-amber-400 mb-4" />
      <h1 className="font-display font-semibold text-2xl" style={{ color: T.heading }}>You don't have access to this page</h1>
      <p className="text-sm text-slate-500 mt-2 max-w-sm">Your account role doesn't include this section of the hub.</p>
      <button onClick={() => navigate(-1)} className="mt-5 text-sm font-medium px-4 py-2 rounded-xl text-white" style={{ background: T.primary }}>
        Go back
      </button>
    </div>
  );
}
