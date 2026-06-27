"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

type DonutChartProps = {
  data: { name: string; value: number; color: string }[];
};

function CustomTooltip({ active, payload }: any) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-3 shadow-xl">
        <p className="text-white text-sm font-semibold">{payload[0].name}</p>
        <p className="text-zinc-400 text-xs">{payload[0].value}% of reviews</p>
      </div>
    );
  }
  return null;
}

export default function DonutChart({ data }: DonutChartProps) {
  return (
    <div className="flex items-center gap-6">
      <ResponsiveContainer width={160} height={160}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={48}
            outerRadius={72}
            paddingAngle={3}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} stroke="transparent" />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>

      <div className="flex flex-col gap-2.5">
        {data.map((entry) => (
          <div key={entry.name} className="flex items-center gap-2">
            <div
              className="w-2.5 h-2.5 rounded-full flex-shrink-0"
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-zinc-400 text-sm">{entry.name}</span>
            <span className="text-white text-sm font-semibold ml-auto pl-4">
              {entry.value}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
