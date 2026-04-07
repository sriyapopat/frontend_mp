import { useEffect, useState } from 'react';
import { api, Transaction, Summary, Alert } from '../services/api';
import Header from '../components/Header';
import KPI from '../components/KPI';
import Filters from '../components/Filters';
import Charts from '../components/Charts';
import Alerts from '../components/Alerts';
import Table from '../components/Table';
import Drawer from '../components/Drawer';

export default function Dashboard() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [summary, setSummary] = useState<Summary>({
    total_transactions: 0,
    manual_review: 0,
    escalated: 0,
    avg_risk_score: 0,
  });
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const [decision, setDecision] = useState('');
  const [minRisk, setMinRisk] = useState(0);
  const [maxRisk, setMaxRisk] = useState(100);
  const [vendorId, setVendorId] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [transactionsData, summaryData, alertsData] = await Promise.all([
        api.getTransactions({
          page,
          per_page: 10,
          decision: decision || undefined,
          min_risk: minRisk,
          max_risk: maxRisk,
          vendor_id: vendorId || undefined,
        }),
        api.getSummary(),
        api.getAlerts(),
      ]);

      setTransactions(transactionsData.transactions);
      setTotalPages(Math.ceil(transactionsData.total / transactionsData.per_page));
      setSummary(summaryData);
      setAlerts(alertsData);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [page, decision, minRisk, maxRisk, vendorId]);

  const handleGenerateData = async () => {
    setIsGenerating(true);
    try {
      await api.generateData();
      await fetchData();
    } catch (error) {
      console.error('Error generating data:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <Header onGenerateData={handleGenerateData} isGenerating={isGenerating} />

      <div className="max-w-[1920px] mx-auto px-6 py-8 space-y-6">
        <KPI
          totalTransactions={summary.total_transactions}
          manualReview={summary.manual_review}
          escalated={summary.escalated}
          avgRiskScore={summary.avg_risk_score}
        />

        <Filters
          decision={decision}
          setDecision={setDecision}
          minRisk={minRisk}
          setMinRisk={setMinRisk}
          maxRisk={maxRisk}
          setMaxRisk={setMaxRisk}
          vendorId={vendorId}
          setVendorId={setVendorId}
          page={page}
          setPage={setPage}
          totalPages={totalPages}
        />

        <Charts transactions={transactions} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            {loading ? (
              <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-12 border border-slate-700/50 shadow-lg">
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-500"></div>
                </div>
              </div>
            ) : (
              <Table transactions={transactions} onRowClick={setSelectedTransaction} />
            )}
          </div>

          <div className="lg:col-span-1">
            <Alerts alerts={alerts} />
          </div>
        </div>
      </div>

      <Drawer transaction={selectedTransaction} onClose={() => setSelectedTransaction(null)} />
    </div>
  );
}
