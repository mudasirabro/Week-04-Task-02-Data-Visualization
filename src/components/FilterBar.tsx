import React from 'react';
import { Calendar, Filter } from 'lucide-react';

interface FilterBarProps {
  timeframe: string;
  category: string;
  onTimeframeChange: (t: string) => void;
  onCategoryChange: (c: string) => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  timeframe,
  category,
  onTimeframeChange,
  onCategoryChange,
}) => {
  const timeframes = [
    { id: '7d', label: 'Last 7 Days' },
    { id: '30d', label: 'Last 30 Days' },
    { id: '90d', label: 'Last 90 Days' },
    { id: '12m', label: 'Last 12 Months' },
  ];

  const categories = [
    { id: 'all', label: 'All Product Lines' },
    { id: 'saas', label: 'SaaS Subscriptions' },
    { id: 'enterprise', label: 'Enterprise Cloud' },
    { id: 'api', label: 'Developer APIs' },
  ];

  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
      {/* Timeframe Selector Tabs */}
      <div className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
        <Calendar className="w-4 h-4 text-slate-400 mr-1 shrink-0" />
        {timeframes.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => onTimeframeChange(t.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              timeframe === t.id
                ? 'bg-slate-900 text-white shadow-2xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Category Dropdown Filter */}
      <div className="flex items-center gap-2">
        <Filter className="w-3.5 h-3.5 text-slate-400 shrink-0" />
        <select
          value={category}
          onChange={(e) => onCategoryChange(e.target.value)}
          className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium text-slate-800 focus:outline-none focus:bg-white focus:border-blue-500 cursor-pointer"
        >
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};