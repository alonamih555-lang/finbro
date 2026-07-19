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
  "#60a5fa",
  "#f472b6",
  "#fbbf24",
  "#a78bfa",
  "#f87171",
  "#2dd4bf",
  "#94a3b8",
];

export default function DashboardCharts({
  months,
  categories,
}: {
  months: Array<{ month: string; value: number }>;
  categories: Array<{ name: string; value: number }>;
}) {
  return (
    <div className="grid lg:grid-cols-2 gap-4">
      <div className="bg-slate-900 rounded-2xl p-5">
        <h2 className="font-semibold mb-4">Расходы по месяцам, zł</h2>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={months}>
              <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
              <YAxis stroke="#64748b" fontSize={12} />
              <Tooltip
                contentStyle={{
                  background: "#0f172a",
                  border: "1px solid #334155",
                  borderRadius: 12,
                  color: "#fff",
                }}
              />
              <Bar dataKey="value" fill="#34d399" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-slate-900 rounded-2xl p-5">
        <h2 className="font-semibold mb-4">Категории расходов</h2>
        <div className="h-64 flex items-center">
          <ResponsiveContainer width="50%" height="100%">
            <PieChart>
              <Pie
                data={categories}
                dataKey="value"
                nameKey="name"
                innerRadius={45}
                outerRadius={80}
                paddingAngle={2}
              >
                {categories.map((c, i) => (
                  <Cell key={c.name} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: "#0f172a",
                  border: "1px solid #334155",
                  borderRadius: 12,
                  color: "#fff",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <ul className="text-sm space-y-1.5 flex-1">
            {categories.map((c, i) => (
              <li key={c.name} className="flex items-center gap-2">
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ background: COLORS[i % COLORS.length] }}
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
