# 📊 PulseMetrics — Executive Cloud Analytics & Data Visualization Dashboard

> **NeuroFive Solutions Internship Programme — Full Stack Web Development**  
> **Week 4 Task 2**: *Dashboard with Data Visualization*

[![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Recharts](https://img.shields.io/badge/Recharts-2.x-22C55E?logo=react&logoColor=white)](https://recharts.org/)
[![Express.js](https://img.shields.io/badge/Express.js-5.x-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![React](https://img.shields.io/badge/React-18.x-61DAFB?logo=react&logoColor=black)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.x-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

---

## 🎯 Overview
**PulseMetrics** is an executive-grade telemetry and revenue analytics dashboard that transforms raw backend telemetry into clean, actionable visual insights using **Recharts**, **React 18**, and **Express.js**.

---

## 📈 4 Interactive Data Visualizations

1. **Revenue Stream & Target Trajectory (Area & Line Chart)**:
   - Visualizes actual billing revenue vs target thresholds over time with smooth gradients and custom tooltips.
2. **Plan Tier Comparison (Multi-Bar Chart)**:
   - Compares current period vs prior period revenue across subscription plans (*Starter, Growth, Enterprise, Addons*).
3. **Vertical Distribution (Donut / Pie Chart)**:
   - Interactive donut chart illustrating revenue breakdown by vertical (*SaaS, Enterprise Cloud, Developer APIs, Services*).
4. **Executive KPI Metric Cards**:
   - Live metrics for Net Revenue, MRR, Active Customers, and Avg LTV with percentage delta indicators.
5. **Real-time Transactions Ledger**:
   - Verified Stripe billing activity with plan tags and status badges.

---

## ⚡ Interactive Filter Engine
- **Timeframe Filter**: Toggle between **Last 7 Days**, **Last 30 Days**, **Last 90 Days**, and **Last 12 Months** — dynamically re-aggregating chart series from the backend.
- **Product Category Filter**: Slice data by specific verticals (*All Lines, SaaS, Enterprise, Developer APIs*).
- **Auto-resizing & Responsive**: Built with `ResponsiveContainer` across mobile, tablet, and widescreen viewports.

---

## 🔌 API Specification (`/api/analytics`)

- `GET /api/analytics?timeframe={7d|30d|90d|12m}&category={all|saas|enterprise|api}`
  - Returns calculated KPI aggregates, timeline series, bar points, and donut segments.

---

## 🛠️ Project Structure

```
Week-04-Task-02-Data-Visualization/
├── api/
│   ├── [...path].js                  # Vercel serverless function router
│   └── index.js                      # Serverless entry point
├── server/
│   ├── data/
│   │   └── analytics.json            # Base analytics seed data
│   └── server.js                     # Express analytics aggregation API
├── src/
│   ├── components/
│   │   ├── Navbar.tsx                # Header with live pulse indicator
│   │   ├── FilterBar.tsx             # Interactive timeframe and category filters
│   │   ├── KpiCards.tsx              # Executive metric cards
│   │   ├── RevenueAreaChart.tsx      # Recharts Area trajectory chart
│   │   ├── PerformanceBarChart.tsx   # Recharts Bar comparison chart
│   │   ├── CategoryDonutChart.tsx    # Recharts Donut distribution chart
│   │   └── TransactionsTable.tsx     # Billing ledger table
│   ├── services/
│   │   └── api.ts                    # REST client with offline fallback
│   ├── types/
│   │   └── index.ts                  # TypeScript analytics models
│   ├── App.tsx                       # Main dashboard layout
│   ├── index.css                     # Tailwind styling
│   └── main.tsx                      # React root entry
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 🚀 Running Locally

```bash
# 1. Install dependencies
npm install

# 2. Start full-stack dev server (Runs backend on 5000 & frontend on 5173 concurrently)
npm run dev
```

---

## 🚢 Deployment on Vercel
1. Import repository on [vercel.com](https://vercel.com).
2. Framework Preset: **Vite**.
3. Build Command: `npm run build`
4. Click **Deploy**.

---

## 👨‍💻 Submission Details
- **Internship**: NeuroFive Solutions Internship Programme
- **Track**: Full Stack Web Development
- **Module**: Week 4 — Task 2: Dashboard with Data Visualization