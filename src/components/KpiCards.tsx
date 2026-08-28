import React from 'react';
import { KpiSummary } from '../types';
import { DollarSign, TrendingUp, Users, Award, ArrowUpRight } from 'lucide-react';

interface KpiCardsProps {
  kpis: KpiSummary;
}

export const KpiCards: React.FC<KpiCardsProps> = ({ kpis }) => {
  const cards = [
    {
      label: 'Total Net Revenue',
      value: `$${kpis.totalRevenue.toLocaleString()}`,
      growth: kpis.revenueGrowth,
      icon: DollarSign,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
    },
    {
      label: 'Monthly Recurring (MRR)',
      value: `$${kpis.mrr.toLocaleString()}`,
      growth: kpis.mrrGrowth,
      icon: TrendingUp,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50',
    },
    {
      label: 'Active Paying Customers',
      value: kpis.activeCustomers.toLocaleString(),
      growth: kpis.customerGrowth,
      icon: Users,
      color: 'text-indigo-600',
      bg: 'bg-indigo-50',
    },
    {
      label: 'Average Customer LTV',
      value: `$${kpis.avgLtv.toLocaleString()}`,
      growth: kpis.ltvGrowth,
      icon: Award,
      color: 'text-amber-600',
      bg: 'bg-amber-50',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((c) => {
        const Icon = c.icon;
        return (
          <div
            key={c.label}
            className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">{c.label}</span>
              <div className={`w-8 h-8 rounded-lg ${c.bg} ${c.color} flex items-center justify-center`}>
                <Icon className="w-4 h-4" />
              </div>
            </div>

            <div className="flex items-baseline justify-between">
              <div className="text-2xl font-bold font-mono text-slate-900">{c.value}</div>
              <div className="flex items-center gap-0.5 text-xs font-semibold text-emerald-600">
                <ArrowUpRight className="w-3.5 h-3.5" />
                <span>{c.growth}</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};