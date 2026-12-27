import React from "react";
import { Link } from "react-router-dom";
import { CompassIcon } from "lucide-react";
import { T } from "../theme/tokens.js";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-appbg text-center px-6">
      <CompassIcon size={32} className="text-slate-300 mb-4" />
      <h1 className="font-display font-semibold text-2xl" style={{ color: T.heading }}>Page not found</h1>
      <p className="text-sm text-slate-500 mt-2 max-w-sm">
        The page you're looking for doesn't exist, or you don't have a route configured for it yet.
      </p>
      <Link to="/" className="mt-5 text-sm font-medium px-4 py-2 rounded-xl text-white" style={{ background: T.primary }}>
        Back to home
      </Link>
    </div>
  );
}
