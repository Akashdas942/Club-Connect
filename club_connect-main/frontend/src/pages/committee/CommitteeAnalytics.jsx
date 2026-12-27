import React from "react";
import Shell from "../../components/layout/Shell.jsx";
import AnalyticsChartGroup from "../../components/charts/AnalyticsChartGroup.jsx";

export default function CommitteeAnalytics() {
  return (
    <Shell title="Club Analytics" subtitle="Registration, attendance and feedback trends for your committee.">
      <AnalyticsChartGroup scope="committee" />
    </Shell>
  );
}
