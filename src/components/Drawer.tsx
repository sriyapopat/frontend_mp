import { X, AlertCircle, Sparkles, DollarSign, TrendingUp } from 'lucide-react';
import { Transaction } from '../services/api';

interface DrawerProps {
  transaction: Transaction | null;
  onClose: () => void;
}

export default function Drawer({ transaction, onClose }: DrawerProps) {
  if (!transaction) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      <div className="absolute right-0 top-0 h-full w-full max-w-2xl bg-gradient-to-br from-slate-900 to-slate-800 shadow-2xl overflow-y-auto">
        <div className="sticky top-0 bg-slate-900/95 backdrop-blur-sm border-b border-slate-700 px-6 py-4 flex items-center justify-between z-10">
          <h2 className="text-2xl font-bold text-white">Transaction Details</h2>
          <button
            onClick={onClose}
            className="p-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
          >
            <X className="w-6 h-6 text-slate-300" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-xl p-6 border border-slate-700/50">
            <h3 className="text-lg font-semibold text-cyan-400 mb-4 flex items-center space-x-2">
              <AlertCircle className="w-5 h-5" />
              <span>Basic Information</span>
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-slate-400 text-sm mb-1">Transaction ID</p>
                <p className="text-white font-mono font-semibold">{transaction.transaction_id}</p>
              </div>
              <div>
                <p className="text-slate-400 text-sm mb-1">Vendor ID</p>
                <p className="text-white font-mono font-semibold">{transaction.vendor_id}</p>
              </div>
              <div>
                <p className="text-slate-400 text-sm mb-1">Amount</p>
                <div className="flex items-center space-x-2">
                  <DollarSign className="w-4 h-4 text-emerald-400" />
                  <p className="text-emerald-400 font-bold text-lg">{transaction.amount.toFixed(2)}</p>
                </div>
              </div>
              <div>
                <p className="text-slate-400 text-sm mb-1">Risk Score</p>
                <div className="flex items-center space-x-2">
                  <TrendingUp className="w-4 h-4 text-red-400" />
                  <p className={`font-bold text-lg ${
                    transaction.risk_score >= 80 ? 'text-red-400' :
                    transaction.risk_score >= 60 ? 'text-orange-400' :
                    transaction.risk_score >= 40 ? 'text-amber-400' :
                    'text-emerald-400'
                  }`}>
                    {transaction.risk_score.toFixed(1)}
                  </p>
                </div>
              </div>
              <div>
                <p className="text-slate-400 text-sm mb-1">Decision</p>
                <span
                  className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                    transaction.decision === 'approve'
                      ? 'bg-emerald-500/20 text-emerald-400'
                      : transaction.decision === 'manual_review'
                      ? 'bg-amber-500/20 text-amber-400'
                      : 'bg-red-500/20 text-red-400'
                  }`}
                >
                  {transaction.decision.replace('_', ' ').toUpperCase()}
                </span>
              </div>
              <div>
                <p className="text-slate-400 text-sm mb-1">Signal Count</p>
                <p className="text-white font-bold text-lg">{transaction.signal_count}</p>
              </div>
            </div>

            {transaction.ml_anomaly && (
              <div className="mt-4 p-4 bg-gradient-to-r from-pink-900/30 to-red-900/30 border border-pink-500/50 rounded-lg">
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-5 h-5 text-pink-400" />
                  <span className="text-pink-400 font-semibold">ML Anomaly Detected</span>
                </div>
                <p className="text-pink-300 text-sm mt-2">
                  This transaction has been flagged by our machine learning model as anomalous.
                </p>
              </div>
            )}
          </div>

          <div className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-xl p-6 border border-slate-700/50">
            <h3 className="text-lg font-semibold text-cyan-400 mb-4">Decision Reason</h3>
            <p className="text-white bg-slate-800/50 p-4 rounded-lg border border-slate-700">
              {transaction.decision_reason}
            </p>
          </div>

          <div className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-xl p-6 border border-slate-700/50">
            <h3 className="text-lg font-semibold text-cyan-400 mb-4">Risk Breakdown</h3>
            <div className="space-y-3">
              {Object.entries(transaction.risk_breakdown).map(([key, value]) => (
                <div key={key}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-slate-300 capitalize">{key.replace('_', ' ')}</span>
                    <span className={`font-bold ${
                      value >= 80 ? 'text-red-400' :
                      value >= 60 ? 'text-orange-400' :
                      value >= 40 ? 'text-amber-400' :
                      'text-emerald-400'
                    }`}>
                      {value.toFixed(1)}
                    </span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        value >= 80 ? 'bg-red-500' :
                        value >= 60 ? 'bg-orange-500' :
                        value >= 40 ? 'bg-amber-500' :
                        'bg-emerald-500'
                      }`}
                      style={{ width: `${value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
