import React from 'react';
import { Transaction } from '../types';
import { CreditCard, CheckCircle2, Clock } from 'lucide-react';

interface TransactionsTableProps {
  transactions: Transaction[];
}

export const TransactionsTable: React.FC<TransactionsTableProps> = ({ transactions }) => {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-2xs space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-slate-900">Recent Enterprise Transactions</h3>
          <p className="text-xs text-slate-500">Live verified billing ledger.</p>
        </div>
        <span className="text-[10px] font-mono text-slate-400 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
          Stripe Verified
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-100 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              <th className="pb-2">ID</th>
              <th className="pb-2">Client / Organization</th>
              <th className="pb-2">Tier</th>
              <th className="pb-2">Amount</th>
              <th className="pb-2">Status</th>
              <th className="pb-2 text-right">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {transactions.map((t) => (
              <tr key={t.id} className="hover:bg-slate-50/60 transition-colors">
                <td className="py-3 font-mono text-[11px] text-slate-500">{t.id}</td>
                <td className="py-3 font-semibold text-slate-900">{t.customer}</td>
                <td className="py-3 text-slate-600">{t.plan}</td>
                <td className="py-3 font-mono font-bold text-slate-900">{t.amount}</td>
                <td className="py-3">
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                    {t.status}
                  </span>
                </td>
                <td className="py-3 text-right font-mono text-[11px] text-slate-400">{t.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};