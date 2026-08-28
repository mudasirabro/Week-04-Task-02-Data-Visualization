import React, { useState, useEffect } from 'react';
import { AnalyticsData } from './types';
import { fetchAnalyticsData } from './services/api';
import { Navbar } from './components/Navbar';
import { FilterBar } from './components/FilterBar';
import { KpiCards } from './components/KpiCards';
import { RevenueAreaChart } from './components/RevenueAreaChart';
import { PerformanceBarChart } from './components/PerformanceBarChart';
import { CategoryDonutChart } from './components/CategoryDonutChart';
import { TransactionsTable } from './components/TransactionsTable';
import { Loader2 } from 'lucide-react';

export const App: React.FC = () => {
  const [timeframe, setTimeframe] = useState('30d');
  const [category, setCategory] = useState('all');
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);

  const loadData = async (t = timeframe, c = category) => {
    setLoading(true);
    try {
      const result = await fetchAnalyticsData(t, c);
      setData(result);
    } catch {
      // Fallback in api.ts
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData(timeframe, category);
  }, [timeframe, category]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
      <Navbar loading={loading} onRefresh={() => loadData(timeframe, category)} />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-6">
        {/* Interactive Filters */}
        <FilterBar
          timeframe={timeframe}
          category={category}
          onTimeframeChange={setTimeframe}
          onCategoryChange={setCategory}
        />

        {loading && !data ? (
          <div className="py-24 text-center text-xs text-slate-400 flex items-center justify-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
            <span>Loading telemetry data...</span>
          </div>
        ) : data ? (
          <>
            {/* KPI Stat Cards */}
            <KpiCards kpis={data.kpis} />

            {/* Charts Row 1: Revenue Area Chart (2/3) & Category Donut (1/3) */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <RevenueAreaChart data={data.timeline} />
              </div>
              <div>
                <CategoryDonutChart data={data.donutData} />
              </div>
            </div>

            {/* Charts Row 2: Product Tier Bar Chart (1/2) & Ledger Table (1/2) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <PerformanceBarChart data={data.barData} />
              <TransactionsTable transactions={data.transactions} />
            </div>
          </>
        ) : null}
      </main>

      <footer className="border-t border-slate-200 bg-white py-6 text-xs text-slate-500 text-center">
        PulseMetrics &bull; NeuroFive Solutions Full Stack Track &bull; Week 4 Task 2 (Data Visualization & Analytics)
      </footer>
    </div>
  );
};

export default App;