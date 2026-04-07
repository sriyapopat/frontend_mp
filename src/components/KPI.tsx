import { TrendingUp, AlertTriangle, CheckCircle, Activity } from 'lucide-react';

interface KPIProps {
  totalTransactions: number;
  manualReview: number;
  escalated: number;
  avgRiskScore: number;
}

export default function KPI({ totalTransactions, manualReview, escalated, avgRiskScore }: KPIProps) {
  const cards = [
    {
      title: 'Total Transactions',
      value: totalTransactions.toLocaleString(),
      icon: Activity,
      gradient: 'from-blue-500 to-cyan-500',
      bgGlow: 'shadow-blue-500/20',
    },
    {
      title: 'Manual Review',
      value: manualReview.toLocaleString(),
      icon: AlertTriangle,
      gradient: 'from-amber-500 to-orange-500',
      bgGlow: 'shadow-amber-500/20',
    },
    {
      title: 'Escalated',
      value: escalated.toLocaleString(),
      icon: TrendingUp,
      gradient: 'from-red-500 to-pink-500',
      bgGlow: 'shadow-red-500/20',
    },
    {
      title: 'Avg Risk Score',
      value: avgRiskScore.toFixed(2),
      icon: CheckCircle,
      gradient: 'from-emerald-500 to-teal-500',
      bgGlow: 'shadow-emerald-500/20',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, index) => {
        const Icon = card.icon;
        return (
          <div
            key={index}
            className={`bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 border border-slate-700/50 shadow-lg ${card.bgGlow} hover:scale-105 transition-transform duration-200`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`p-3 rounded-lg bg-gradient-to-br ${card.gradient} shadow-lg`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
            </div>
            <div>
              <p className="text-slate-400 text-sm font-medium mb-1">{card.title}</p>
              <p className="text-3xl font-bold text-white">{card.value}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
