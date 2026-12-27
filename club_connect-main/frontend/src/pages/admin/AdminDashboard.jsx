import React from "react";
import { Building2, CalendarCheck2, Users, ShieldAlert } from "lucide-react";
import Shell from "../../components/layout/Shell.jsx";
import StatCard from "../../components/common/StatCard.jsx";
import AnalyticsChartGroup from "../../components/charts/AnalyticsChartGroup.jsx";
import { useEvents } from "../../store/useEventsStore.jsx";
import { T } from "../../theme/tokens.js";

export default function AdminDashboard() {
  const { events, committees } = useEvents();
  const pendingEvents = events.filter((e) => e.status === "PENDING_APPROVAL").length;

  return (
    <Shell title="Platform Overview" subtitle="Everything happening across CSI, IETE, and every future committee.">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Active committees" value={2} icon={Building2} tint={T.primary} />
        <StatCard label="Total events" value={events.length} icon={CalendarCheck2} tint={T.accent} />
        <StatCard label="Total participants" value="1,520" icon={Users} tint={T.success} />
        <StatCard label="Pending approvals" value={pendingEvents + committees.length} icon={ShieldAlert} tint={T.pending} />
      </div>
      <AnalyticsChartGroup scope="super_admin" />
    </Shell>
  );
}
