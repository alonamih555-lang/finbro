"use client";

import {
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const COLORS = [
  "#34d399",
  "#22d3ee",
  "#a78bfa",
  "#fbbf24",
  "#f472b6",
  "#f87171",
  "#2dd4bf",
  "#94a3b8",
];

const tooltipStyle = {
  background: "rgba(10, 10, 30, 0.95)",
  border: "1px solid rgba(148, 163, 255, 0.25)",
  borderRadius: 12,
  color: "#fff",
};

export default function DashboardCharts({
  months,
  categories,
}: {
  months: Array<{ month: string; value: number }>;
  categories: Array<{ name: string; value: number }>;
}) {
  return (
    <div className="grid lg:grid-cols-2 gap-4">
      <div
        className="glass p-5 animate-rise"
        style={{ animationDelay: "0.15s" }}
      >
        <h2 className="font-display font-semibold mb-4">
          Расходы по месяцам, zł
        </h2>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={months}>
              <defs>
                <linearGradient id="barGlow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#34d399" stopOpacity={1} />
                  <stop offset="100%" stopColor="#0d9488" stopOpacity={0.5} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
              <YAxis stroke="#64748b" fontSize={12} />
              <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "rgba(148,163,255,0.06)" }} />
              <Bar
                dataKey="value"
                fill="url(#barGlow)"
                radius={[8, 8, 0, 0]}
                maxBarSize={56}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div
        className="glass p-5 animate-rise"
        style={{ animationDelay: "0.22s" }}
      >
        <h2 className="font-display font-semibold mb-4">Категории расходов</h2>
        <div className="h-64 flex items-center">
          <ResponsiveContainer width="50%" height="100%">
            <PieChart>
              <Pie
                data={categories}
                dataKey="value"
                nameKey="name"
                innerRadius={48}
                outerRadius={82}
                paddingAngle={3}
                stroke="none"
              >
                {categories.map((c, i) => (
                  <Cell key={c.name} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
            </PieChart>
          </ResponsiveContainer>
          <ul className="text-sm space-y-1.5 flex-1">
            {categories.map((c, i) => (
              <li key={c.name} className="flex items-center gap-2">
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{
                    background: COLORS[i % COLORS.length],
                    boxShadow: `0 0 8px ${COLORS[i % COLORS.length]}66`,
                  }}
                />
                <span className="text-slate-300 truncate">{c.name}</span>
                <span className="ml-auto text-slate-400">
                  {c.value.toFixed(0)} zł
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
