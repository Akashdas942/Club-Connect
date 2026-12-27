import React from "react";
import {
  ResponsiveContainer, LineChart, Line, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell,
} from "recharts";
import { T, PIE_COLORS } from "../../theme/tokens.js";
import { registrationTrend, clubComparison, feedbackDistribution } from "../../data/mockData.js";

function Panel({ title, children }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/70 p-5">
      <p className="text-sm font-medium mb-4" style={{ color: T.heading }}>{title}</p>
      {children}
    </div>
  );
}

export default function AnalyticsChartGroup({ scope = "committee" }) {
  return (
    <div className="space-y-5">
      <Panel title="Registration trend (last 6 months)">
        <ResponsiveContainer width="100%" height={260}>
          <LineChart data={registrationTrend}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 12, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
            <Tooltip />
            <Line type="monotone" dataKey="registrations" stroke={T.primary} strokeWidth={2.5} dot={{ r: 3 }} />
          </LineChart>
        </ResponsiveContainer>
      </Panel>

      <div className="grid md:grid-cols-2 gap-5">
        {scope === "super_admin" ? (
          <Panel title="CSI vs IETE — events & registrations">
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={clubComparison}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="events" fill={T.accent} radius={[6, 6, 0, 0]} />
                <Bar dataKey="registrations" fill={T.primary} radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Panel>
        ) : (
          <Panel title="Feedback distribution">
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={feedbackDistribution} dataKey="value" nameKey="name" innerRadius={55} outerRadius={80} paddingAngle={2}>
                  {feedbackDistribution.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Panel>
        )}

        <Panel title="Capacity utilization">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart
              layout="vertical"
              data={[
                { name: "HackSomaiya 6.0", pct: 88 },
                { name: "CodeClash", pct: 100 },
                { name: "System Design 101", pct: 41 },
                { name: "Sound Circuit", pct: 81 },
              ]}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="name" width={120} tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
              <Tooltip />
              <Bar dataKey="pct" fill={T.success} radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Panel>
      </div>
    </div>
  );
}
