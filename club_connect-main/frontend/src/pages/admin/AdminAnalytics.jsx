import React from "react";
import Shell from "../../components/layout/Shell.jsx";
import AnalyticsChartGroup from "../../components/charts/AnalyticsChartGroup.jsx";

export default function AdminAnalytics() {
  return (
    <Shell title="Platform Analytics" subtitle="Cross-committee trends and comparisons.">
      <AnalyticsChartGroup scope="super_admin" />
    </Shell>
  );
}
