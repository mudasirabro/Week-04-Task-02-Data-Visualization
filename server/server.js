import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Generator for dynamic timeframes
function generateAnalytics(timeframe = '30d', category = 'all') {
  let multiplier = 1;
  if (category === 'saas') multiplier = 0.55;
  if (category === 'enterprise') multiplier = 0.35;
  if (category === 'api') multiplier = 0.10;

  // 1. KPI Summary
  let baseRev = 284500;
  let growthPct = '+18.4%';
  if (timeframe === '7d') {
    baseRev = 64200;
    growthPct = '+12.1%';
  } else if (timeframe === '90d') {
    baseRev = 840000;
    growthPct = '+24.6%';
  } else if (timeframe === '12m') {
    baseRev = 3420000;
    growthPct = '+38.2%';
  }

  const revenue = Math.round(baseRev * multiplier);
  const mrr = Math.round(revenue / (timeframe === '12m' ? 12 : timeframe === '90d' ? 3 : 1));
  const activeCustomers = Math.round(1480 * multiplier);
  const avgLtv = Math.round(3840 * (category === 'enterprise' ? 2.5 : 1));

  // 2. Timeline Series for Area / Line Chart
  let timeline = [];
  if (timeframe === '7d') {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    timeline = days.map((d, i) => ({
      name: d,
      revenue: Math.round((7000 + i * 1100 + Math.sin(i) * 1500) * multiplier),
      target: Math.round(8500 * multiplier),
      users: Math.round(120 + i * 25),
    }));
  } else if (timeframe === '30d') {
    const weeks = ['Week 1', 'Week 2', 'Week 3', 'Week 4'];
    timeline = weeks.map((w, i) => ({
      name: w,
      revenue: Math.round((58000 + i * 9400 + Math.cos(i) * 4000) * multiplier),
      target: Math.round(65000 * multiplier),
      users: Math.round(340 + i * 65),
    }));
  } else if (timeframe === '90d') {
    const months = ['Month 1', 'Month 2', 'Month 3'];
    timeline = months.map((m, i) => ({
      name: m,
      revenue: Math.round((240000 + i * 38000) * multiplier),
      target: Math.round(270000 * multiplier),
      users: Math.round(1100 + i * 280),
    }));
  } else {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    timeline = months.map((m, i) => ({
      name: m,
      revenue: Math.round((180000 + i * 22000 + Math.sin(i) * 15000) * multiplier),
      target: Math.round((190000 + i * 20000) * multiplier),
      users: Math.round(900 + i * 140),
    }));
  }

  // 3. Performance Breakdown by Tier (Bar Chart)
  const barData = [
    { tier: 'Starter', current: Math.round(42000 * multiplier), previous: Math.round(35000 * multiplier) },
    { tier: 'Growth', current: Math.round(98000 * multiplier), previous: Math.round(79000 * multiplier) },
    { tier: 'Enterprise', current: Math.round(135000 * multiplier), previous: Math.round(105000 * multiplier) },
    { tier: 'Custom Addons', current: Math.round(28000 * multiplier), previous: Math.round(18000 * multiplier) },
  ];

  // 4. Revenue by Vertical / Source (Donut / Pie Chart)
  const donutData = [
    { name: 'SaaS Subscriptions', value: Math.round(55 * (category === 'saas' ? 1.5 : 1)), color: '#3B82F6' },
    { name: 'Enterprise Cloud', value: Math.round(28 * (category === 'enterprise' ? 1.8 : 1)), color: '#10B981' },
    { name: 'Developer APIs', value: Math.round(12 * (category === 'api' ? 2 : 1)), color: '#8B5CF6' },
    { name: 'Professional Services', value: 5, color: '#F59E0B' },
  ];

  // 5. Recent Transactions Table
  const transactions = [
    {
      id: "TXN-9841",
      customer: "Acme Cloud Corp",
      plan: "Enterprise Annual",
      amount: `$${(24500 * multiplier).toLocaleString()}`,
      status: "Completed",
      date: "2026-08-28"
    },
    {
      id: "TXN-9840",
      customer: "Starlight Analytics",
      plan: "Growth Pro",
      amount: `$${(4800 * multiplier).toLocaleString()}`,
      status: "Completed",
      date: "2026-08-27"
    },
    {
      id: "TXN-9839",
      customer: "Nordic DevWorks",
      plan: "API Tier 3",
      amount: `$${(1200 * multiplier).toLocaleString()}`,
      status: "Pending",
      date: "2026-08-27"
    },
    {
      id: "TXN-9838",
      customer: "FinTech Scale",
      plan: "Enterprise Dedicated",
      amount: `$${(38000 * multiplier).toLocaleString()}`,
      status: "Completed",
      date: "2026-08-26"
    }
  ];

  return {
    kpis: {
      totalRevenue: revenue,
      revenueGrowth: growthPct,
      mrr,
      mrrGrowth: '+14.8%',
      activeCustomers,
      customerGrowth: '+9.2%',
      avgLtv,
      ltvGrowth: '+5.4%',
    },
    timeline,
    barData,
    donutData,
    transactions,
  };
}

const router = express.Router();

router.get('/analytics', (req, res) => {
  const { timeframe = '30d', category = 'all' } = req.query;
  const data = generateAnalytics(String(timeframe), String(category));
  res.json({
    success: true,
    timeframe,
    category,
    data,
  });
});

router.get('/', (req, res) => {
  const { timeframe = '30d', category = 'all' } = req.query;
  const data = generateAnalytics(String(timeframe), String(category));
  res.json({
    success: true,
    timeframe,
    category,
    data,
  });
});

app.use('/api/analytics', router);
app.use('/analytics', router);
app.use('/api', router);
app.use('/', router);

// Serve frontend build if in local node production
const distPath = path.join(__dirname, '..', 'dist');
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  app.use((req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

if (process.env.NODE_ENV !== 'production' || !process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Analytics API Server running on http://localhost:${PORT}`);
  });
}

export default app;