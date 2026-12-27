import React from "react";
import { CalendarCheck2, Users, TrendingUp, Star } from "lucide-react";
import Shell from "../../components/layout/Shell.jsx";
import StatCard from "../../components/common/StatCard.jsx";
import AnalyticsChartGroup from "../../components/charts/AnalyticsChartGroup.jsx";
import { useEvents } from "../../store/useEventsStore.jsx";
import { useAuth } from "../../auth/AuthContext.jsx";
import { T } from "../../theme/tokens.js";

export default function CommitteeDashboard() {
  const { user } = useAuth();
  const { events } = useEvents();
  const mine = events.filter((e) => e.committee === user?.committee);
  const totalRegs = mine.reduce((s, e) => s + e.seatsFilled, 0);

  return (
    <Shell title={`${user?.committee} Dashboard`} subtitle="Your club's events, registrations and engagement at a glance.">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total events" value={mine.length} icon={CalendarCheck2} tint={T.primary} />
        <StatCard label="Total registrations" value={totalRegs} icon={Users} tint={T.accent} />
        <StatCard label="Avg. capacity used" value="78%" icon={TrendingUp} tint={T.success} />
        <StatCard label="Avg. feedback rating" value="4.6" sub="out of 5" icon={Star} tint={T.pending} />
      </div>
      <AnalyticsChartGroup scope="committee" />
    </Shell>
  );
}
