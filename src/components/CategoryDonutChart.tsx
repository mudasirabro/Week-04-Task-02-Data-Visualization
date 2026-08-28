import React from 'react';
import { DonutSegment } from '../types';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

interface CategoryDonutChartProps {
  data: DonutSegment[];
}

export const CategoryDonutChart: React.FC<CategoryDonutChartProps> = ({ data }) => {
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const item = payload[0].payload;
      return (
        <div className="bg-slate-900 text-white p-2.5 rounded-lg border border-slate-800 shadow-xl text-xs space-y-0.5">
          <div className="font-semibold">{item.name}</div>
          <div className="font-mono text-sky-400">{item.value}% of revenue</div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-2xs space-y-4">
      <div>
        <h3 className="text-sm font-bold text-slate-900">Revenue by Vertical</h3>
        <p className="text-xs text-slate-500">Distribution across product streams.</p>
      </div>

      <div className="h-56 w-full flex items-center justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Tooltip content={<CustomTooltip />} />
            <Pie
              data={data}
              innerRadius={55}
              outerRadius={80}
              paddingAngle={4}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Custom Legend */}
      <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 text-xs">
        {data.map((d) => (
          <div key={d.name} className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: d.color }}></span>
            <span className="text-slate-600 truncate text-[11px]">{d.name}</span>
            <span className="font-mono font-bold text-slate-800 text-[11px] ml-auto">{d.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};