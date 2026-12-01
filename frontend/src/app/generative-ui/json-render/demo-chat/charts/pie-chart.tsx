// Not on the page — imported by `registry.tsx` and Hashbrown's renderer.
"use client";

import { Cell, Pie, PieChart as RPieChart, ResponsiveContainer, Tooltip } from "recharts";

const COLORS = ["#6366f1", "#14b8a6", "#f59e0b", "#ef4444", "#8b5cf6", "#0ea5e9"];

export type PieChartComponentProps = {
  title: string;
  description?: string | null;
  data: { label: string; value: number }[];
};

export function PieChart({ title, description, data }: PieChartComponentProps) {
  return (
    <div
      data-testid="pie-chart"
      className="w-full rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900"
    >
      <p className="text-sm font-semibold">{title}</p>
      {description && <p className="text-xs text-slate-500">{description}</p>}
      <div style={{ width: "100%", height: 200 }}>
        <ResponsiveContainer>
          <RPieChart>
            <Pie data={data} dataKey="value" nameKey="label" innerRadius={45} outerRadius={80}>
              {data.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </RPieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
