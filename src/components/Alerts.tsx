import { AlertTriangle, TrendingUp, Sparkles } from 'lucide-react';
import { Alert } from '../services/api';

interface AlertsProps {
  alerts: Alert[];
}

export default function Alerts({ alerts }: AlertsProps) {
  return (
    <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 border border-slate-700/50 shadow-lg">
      <div className="flex items-center space-x-2 mb-4">
        <AlertTriangle className="w-6 h-6 text-red-400" />
        <h2 className="text-xl font-bold text-white">High Risk Alerts</h2>
      </div>

      <div className="space-y-3 max-h-96 overflow-y-auto">
        {alerts.length === 0 ? (
          <p className="text-slate-400 text-center py-8">No alerts to display</p>
        ) : (
          alerts.map((alert, index) => (
            <div
              key={index}
              className={`p-4 rounded-lg border transition-all hover:scale-[1.02] ${
                alert.ml_anomaly
                  ? 'bg-gradient-to-r from-pink-900/20 to-red-900/20 border-pink-500/50'
                  : 'bg-slate-700/30 border-slate-600/50'
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <span className="text-slate-300 font-mono text-sm">
                    {alert.transaction_id}
                  </span>
                  {alert.ml_anomaly && (
                    <div className="flex items-center space-x-1 bg-pink-500/20 px-2 py-1 rounded-full">
                      <Sparkles className="w-3 h-3 text-pink-400" />
                      <span className="text-xs text-pink-400 font-semibold">ML Anomaly</span>
                    </div>
                  )}
                </div>
                <div className="flex items-center space-x-1">
                  <TrendingUp className="w-4 h-4 text-red-400" />
                  <span className="text-red-400 font-bold">{alert.risk_score.toFixed(1)}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <span className="text-slate-400">Vendor:</span>
                  <span className="text-white ml-2 font-medium">{alert.vendor_id}</span>
                </div>
                <div>
                  <span className="text-slate-400">Amount:</span>
                  <span className="text-emerald-400 ml-2 font-semibold">
                    ${alert.amount.toFixed(2)}
                  </span>
                </div>
                <div className="col-span-2">
                  <span className="text-slate-400">Decision:</span>
                  <span
                    className={`ml-2 px-2 py-1 rounded text-xs font-semibold ${
                      alert.decision === 'approve'
                        ? 'bg-emerald-500/20 text-emerald-400'
                        : alert.decision === 'manual_review'
                        ? 'bg-amber-500/20 text-amber-400'
                        : 'bg-red-500/20 text-red-400'
                    }`}
                  >
                    {alert.decision.replace('_', ' ').toUpperCase()}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
