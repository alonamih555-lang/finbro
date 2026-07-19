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
  "#2563eb",
  "#0ea5e9",
  "#8b5cf6",
  "#f59e0b",
  "#ec4899",
  "#ef4444",
  "#14b8a6",
  "#64748b",
];

const tooltipStyle = {
  background: "rgba(255, 255, 255, 0.97)",
  border: "1px solid #cbd5e1",
  borderRadius: 12,
  color: "#0f172a",
  boxShadow: "0 10px 30px -10px rgba(37, 99, 235, 0.25)",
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
        <h2 className="font-display font-semibold mb-4 text-slate-800">
          Расходы по месяцам, zł
        </h2>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={months}>
              <defs>
                <linearGradient id="barBlue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity={1} />
                  <stop offset="100%" stopColor="#2563eb" stopOpacity={0.85} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
              <YAxis stroke="#94a3b8" fontSize={12} />
              <Tooltip
                contentStyle={tooltipStyle}
                cursor={{ fill: "rgba(37, 99, 235, 0.06)" }}
              />
              <Bar
                dataKey="value"
                fill="url(#barBlue)"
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
        <h2 className="font-display font-semibold mb-4 text-slate-800">
          Категории расходов
        </h2>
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
                  style={{ background: COLORS[i % COLORS.length] }}
                />
                <span className="text-slate-600 truncate">{c.name}</span>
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
