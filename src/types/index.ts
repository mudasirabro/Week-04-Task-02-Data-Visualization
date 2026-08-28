export interface KpiSummary {
  totalRevenue: number;
  revenueGrowth: string;
  mrr: number;
  mrrGrowth: string;
  activeCustomers: number;
  customerGrowth: string;
  avgLtv: number;
  ltvGrowth: string;
}

export interface TimelinePoint {
  name: string;
  revenue: number;
  target: number;
  users: number;
}

export interface BarPoint {
  tier: string;
  current: number;
  previous: number;
}

export interface DonutSegment {
  name: string;
  value: number;
  color: string;
}

export interface Transaction {
  id: string;
  customer: string;
  plan: string;
  amount: string;
  status: 'Completed' | 'Pending' | 'Refunded';
  date: string;
}

export interface AnalyticsData {
  kpis: KpiSummary;
  timeline: TimelinePoint[];
  barData: BarPoint[];
  donutData: DonutSegment[];
  transactions: Transaction[];
}