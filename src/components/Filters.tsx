import { Filter } from 'lucide-react';

interface FiltersProps {
  decision: string;
  setDecision: (decision: string) => void;
  minRisk: number;
  setMinRisk: (minRisk: number) => void;
  maxRisk: number;
  setMaxRisk: (maxRisk: number) => void;
  vendorId: string;
  setVendorId: (vendorId: string) => void;
  page: number;
  setPage: (page: number) => void;
  totalPages: number;
}

export default function Filters({
  decision,
  setDecision,
  minRisk,
  setMinRisk,
  maxRisk,
  setMaxRisk,
  vendorId,
  setVendorId,
  page,
  setPage,
  totalPages,
}: FiltersProps) {
  return (
    <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 border border-slate-700/50 shadow-lg">
      <div className="flex items-center space-x-2 mb-4">
        <Filter className="w-5 h-5 text-cyan-400" />
        <h2 className="text-xl font-bold text-white">Filters</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Decision</label>
          <select
            value={decision}
            onChange={(e) => setDecision(e.target.value)}
            className="w-full bg-slate-700 border border-slate-600 text-white rounded-lg px-4 py-2 focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all"
          >
            <option value="">All</option>
            <option value="approve">Approve</option>
            <option value="manual_review">Manual Review</option>
            <option value="escalate">Escalate</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Min Risk</label>
          <input
            type="number"
            value={minRisk}
            onChange={(e) => setMinRisk(Number(e.target.value))}
            min="0"
            max="100"
            className="w-full bg-slate-700 border border-slate-600 text-white rounded-lg px-4 py-2 focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Max Risk</label>
          <input
            type="number"
            value={maxRisk}
            onChange={(e) => setMaxRisk(Number(e.target.value))}
            min="0"
            max="100"
            className="w-full bg-slate-700 border border-slate-600 text-white rounded-lg px-4 py-2 focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Vendor ID</label>
          <input
            type="text"
            value={vendorId}
            onChange={(e) => setVendorId(e.target.value)}
            placeholder="e.g., vendor_123"
            className="w-full bg-slate-700 border border-slate-600 text-white rounded-lg px-4 py-2 focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all placeholder-slate-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Page</label>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setPage(Math.max(1, page - 1))}
              disabled={page === 1}
              className="bg-slate-700 hover:bg-slate-600 disabled:bg-slate-800 text-white px-4 py-2 rounded-lg font-medium transition-colors disabled:cursor-not-allowed disabled:text-slate-600"
            >
              ←
            </button>
            <span className="text-white font-medium px-3">
              {page} / {totalPages || 1}
            </span>
            <button
              onClick={() => setPage(page + 1)}
              disabled={page >= totalPages}
              className="bg-slate-700 hover:bg-slate-600 disabled:bg-slate-800 text-white px-4 py-2 rounded-lg font-medium transition-colors disabled:cursor-not-allowed disabled:text-slate-600"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
