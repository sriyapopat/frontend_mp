import { Eye, Sparkles } from 'lucide-react';
import { Transaction } from '../services/api';

interface TableProps {
  transactions: Transaction[];
  onRowClick: (transaction: Transaction) => void;
}

export default function Table({ transactions, onRowClick }: TableProps) {
  const getDecisionColor = (decision: string) => {
    switch (decision) {
      case 'approve':
        return 'bg-emerald-900/30 border-l-4 border-emerald-500';
      case 'manual_review':
        return 'bg-amber-900/30 border-l-4 border-amber-500';
      case 'escalate':
        return 'bg-red-900/30 border-l-4 border-red-500';
      default:
        return 'bg-slate-800/30 border-l-4 border-slate-500';
    }
  };

  const getRiskColor = (score: number) => {
    if (score >= 80) return 'text-red-400 font-bold';
    if (score >= 60) return 'text-orange-400 font-semibold';
    if (score >= 40) return 'text-amber-400';
    return 'text-emerald-400';
  };

  return (
    <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl border border-slate-700/50 shadow-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-900/50 border-b border-slate-700">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-semibold text-cyan-400 uppercase tracking-wider">
                Transaction ID
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-cyan-400 uppercase tracking-wider">
                Vendor ID
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-cyan-400 uppercase tracking-wider">
                Amount
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-cyan-400 uppercase tracking-wider">
                Risk Score
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-cyan-400 uppercase tracking-wider">
                Decision
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-cyan-400 uppercase tracking-wider">
                Signals
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-cyan-400 uppercase tracking-wider">
                ML Anomaly
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-cyan-400 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700/50">
            {transactions.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-6 py-12 text-center text-slate-400">
                  No transactions to display
                </td>
              </tr>
            ) : (
              transactions.map((transaction) => (
                <tr
                  key={transaction.transaction_id}
                  className={`${getDecisionColor(transaction.decision)} hover:bg-slate-700/50 transition-colors cursor-pointer`}
                  onClick={() => onRowClick(transaction)}
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-white font-mono text-sm">
                      {transaction.transaction_id}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-slate-300 font-mono text-sm">
                      {transaction.vendor_id}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-emerald-400 font-semibold">
                      ${transaction.amount.toFixed(2)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={getRiskColor(transaction.risk_score)}>
                      {transaction.risk_score.toFixed(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        transaction.decision === 'approve'
                          ? 'bg-emerald-500/20 text-emerald-400'
                          : transaction.decision === 'manual_review'
                          ? 'bg-amber-500/20 text-amber-400'
                          : 'bg-red-500/20 text-red-400'
                      }`}
                    >
                      {transaction.decision.replace('_', ' ').toUpperCase()}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-white font-semibold">
                      {transaction.signal_count}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {transaction.ml_anomaly ? (
                      <div className="flex items-center space-x-1 bg-pink-500/20 px-2 py-1 rounded-full w-fit">
                        <Sparkles className="w-3 h-3 text-pink-400" />
                        <span className="text-xs text-pink-400 font-semibold">Yes</span>
                      </div>
                    ) : (
                      <span className="text-slate-500 text-xs">No</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onRowClick(transaction);
                      }}
                      className="p-2 bg-cyan-500/20 hover:bg-cyan-500/30 rounded-lg transition-colors"
                    >
                      <Eye className="w-4 h-4 text-cyan-400" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
