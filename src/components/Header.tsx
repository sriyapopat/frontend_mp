import { Shield, Zap } from 'lucide-react';

interface HeaderProps {
  onGenerateData: () => void;
  isGenerating: boolean;
}

export default function Header({ onGenerateData, isGenerating }: HeaderProps) {
  return (
    <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border-b border-cyan-500/20 shadow-lg">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-br from-cyan-400 to-blue-500 p-2 rounded-lg shadow-lg shadow-cyan-500/50">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white tracking-tight">
                Fraud Intelligence Dashboard
              </h1>
              <p className="text-cyan-300 text-sm">Real-time transaction monitoring</p>
            </div>
          </div>

          <button
            onClick={onGenerateData}
            disabled={isGenerating}
            className="flex items-center space-x-2 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 disabled:from-gray-600 disabled:to-gray-700 text-white px-6 py-3 rounded-lg font-semibold shadow-lg shadow-emerald-500/30 transition-all duration-200 hover:scale-105 disabled:scale-100 disabled:cursor-not-allowed"
          >
            <Zap className={`w-5 h-5 ${isGenerating ? 'animate-pulse' : ''}`} />
            <span>{isGenerating ? 'Generating...' : 'Generate Data'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
