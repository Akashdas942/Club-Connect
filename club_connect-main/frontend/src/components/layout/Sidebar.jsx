import React from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutGrid, Compass, Ticket, Award, User, LogOut, ScanLine,
  BarChart3, ShieldCheck, ClipboardList, Building2, PlusCircle,
  Sparkles, Bell,
} from "lucide-react";
import { useAuth } from "../../auth/AuthContext.jsx";
import { T } from "../../theme/tokens.js";

const NAV = {
  student: [
    { to: "/student/home", label: "Home", icon: LayoutGrid },
    { to: "/student/discover", label: "Discover", icon: Compass },
    { to: "/student/registrations", label: "My Registrations", icon: Ticket },
    { to: "/student/certificates", label: "Certificates", icon: Award },
    { to: "/student/notifications", label: "Notifications", icon: Bell },
    { to: "/student/profile", label: "Profile", icon: User },
  ],
  committee_admin: [
    { to: "/committee/dashboard", label: "Dashboard", icon: LayoutGrid },
    { to: "/committee/events", label: "My Events", icon: ClipboardList },
    { to: "/committee/events/new", label: "Create Event", icon: PlusCircle },
    { to: "/committee/analytics", label: "Analytics", icon: BarChart3 },
  ],
  super_admin: [
    { to: "/admin/dashboard", label: "Dashboard", icon: LayoutGrid },
    { to: "/admin/committees", label: "Committees", icon: Building2 },
    { to: "/admin/approvals", label: "Event Approvals", icon: ShieldCheck },
    { to: "/admin/analytics", label: "Analytics", icon: BarChart3 },
    { to: "/admin/audit", label: "Audit Log", icon: ClipboardList },
  ],
};

export default function Sidebar() {
  const { user, logout } = useAuth();
  const items = NAV[user?.role] || [];

  return (
    <aside
      className="w-64 shrink-0 h-screen sticky top-0 flex flex-col text-white"
      style={{ background: T.sidebar }}
    >
      <div className="px-5 pt-6 pb-5 flex items-center gap-2.5">
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
          style={{ background: T.accent + "33" }}
        >
          <Sparkles size={18} style={{ color: T.accent }} />
        </div>
        <div className="leading-tight">
          <p className="font-display font-semibold text-sm">KJSIT Hub</p>
          <p className="text-[11px] text-white/50">Opportunity Hub</p>
        </div>
      </div>

      <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
        {items.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors ${
                isActive ? "bg-white/10 text-white font-medium" : "text-white/60 hover:bg-white/5 hover:text-white"
              }`
            }
          >
            <Icon size={17} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="p-3 border-t border-white/10">
        <div className="flex items-center gap-3 px-2 py-2">
          <img
            src={user?.avatar}
            alt={user?.name}
            className="w-9 h-9 rounded-full object-cover ring-2 ring-white/10"
          />
          <div className="min-w-0">
            <p className="text-sm font-medium truncate">{user?.name}</p>
            <p className="text-[11px] text-white/50 truncate">
              {user?.role === "student" ? user?.department : user?.role === "committee_admin" ? user?.committee : "Administrator"}
            </p>
          </div>
        </div>
        <button
          onClick={logout}
          className="mt-1 w-full flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-white/60 hover:bg-white/5 hover:text-white transition-colors"
        >
          <LogOut size={16} /> Log out
        </button>
      </div>
    </aside>
  );
}
