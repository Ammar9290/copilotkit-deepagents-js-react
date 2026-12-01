// Not on the page — imported by `registry.tsx` and Hashbrown's renderer.
"use client";

import { Bar, BarChart as RBarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export type BarChartComponentProps = {
  title: string;
  description?: string | null;
  data: { label: string; value: number }[];
};

export function BarChart({ title, description, data }: BarChartComponentProps) {
  return (
    <div
      data-testid="bar-chart"
      className="w-full rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900"
    >
      <p className="text-sm font-semibold">{title}</p>
      {description && <p className="text-xs text-slate-500">{description}</p>}
      <div style={{ width: "100%", height: 200 }}>
        <ResponsiveContainer>
          <RBarChart data={data}>
            <XAxis dataKey="label" fontSize={11} />
            <YAxis fontSize={11} />
            <Tooltip />
            <Bar dataKey="value" fill="#6366f1" radius={[4, 4, 0, 0]} />
          </RBarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
