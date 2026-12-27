import React, { useState, useRef, useEffect } from "react";
import { Bell, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEvents } from "../../store/useEventsStore.jsx";
import { T } from "../../theme/tokens.js";

export default function Topbar({ title, subtitle }) {
  const { notifications, markNotificationRead } = useEvents();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const navigate = useNavigate();
  const unread = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <header className="sticky top-0 z-30 bg-appbg/80 backdrop-blur-sm border-b border-slate-200/70">
      <div className="flex items-center justify-between px-8 py-5">
        <div>
          <h1 className="text-xl font-display font-semibold" style={{ color: T.heading }}>
            {title}
          </h1>
          {subtitle && <p className="text-sm text-slate-500 mt-0.5">{subtitle}</p>}
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-3 py-2 w-72">
            <Search size={16} className="text-slate-400" />
            <input
              placeholder="Search events, committees…"
              className="text-sm outline-none w-full placeholder:text-slate-400"
            />
          </div>

          <div className="relative" ref={ref}>
            <button
              onClick={() => setOpen((o) => !o)}
              className="relative w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-50"
            >
              <Bell size={17} className="text-slate-500" />
              {unread > 0 && (
                <span className="absolute -top-1 -right-1 w-4.5 h-4.5 min-w-[18px] px-1 rounded-full bg-danger text-white text-[10px] flex items-center justify-center font-medium">
                  {unread}
                </span>
              )}
            </button>

            {open && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden">
                <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                  <p className="text-sm font-medium" style={{ color: T.heading }}>Notifications</p>
                  {unread > 0 && <span className="text-xs text-slate-400">{unread} unread</span>}
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {notifications.length === 0 && (
                    <p className="text-sm text-slate-400 text-center py-8">You're all caught up.</p>
                  )}
                  {notifications.map((n) => (
                    <button
                      key={n.id}
                      onClick={() => markNotificationRead(n.id)}
                      className="w-full text-left px-4 py-3 border-b border-slate-50 last:border-0 hover:bg-slate-50 flex gap-2.5"
                    >
                      <span
                        className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${n.read ? "bg-transparent" : "bg-primary"}`}
                      />
                      <span className={`text-sm ${n.read ? "text-slate-400" : "text-slate-700"}`}>{n.text}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
