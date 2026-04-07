const API_URL = import.meta.env.VITE_API_URL;

export interface Transaction {
  transaction_id: string;
  vendor_id: string;
  amount: number;
  risk_score: number;
  decision: string;
  decision_reason: string;
  ml_anomaly: boolean;
  signal_count: number;
  risk_breakdown: {
    [key: string]: number;
  };
}

export interface Summary {
  total_transactions: number;
  manual_review: number;
  escalated: number;
  avg_risk_score: number;
}

export interface Alert {
  transaction_id: string;
  vendor_id: string;
  amount: number;
  risk_score: number;
  ml_anomaly: boolean;
  decision: string;
}

export interface TransactionsResponse {
  transactions: Transaction[];
  total: number;
  page: number;
  per_page: number;
}

export const api = {
  async getTransactions(params: {
    page?: number;
    per_page?: number;
    decision?: string;
    min_risk?: number;
    max_risk?: number;
    vendor_id?: string;
  }): Promise<TransactionsResponse> {
    const queryParams = new URLSearchParams();
    if (params.page) queryParams.append('page', params.page.toString());
    if (params.per_page) queryParams.append('per_page', params.per_page.toString());
    if (params.decision) queryParams.append('decision', params.decision);
    if (params.min_risk !== undefined) queryParams.append('min_risk', params.min_risk.toString());
    if (params.max_risk !== undefined) queryParams.append('max_risk', params.max_risk.toString());
    if (params.vendor_id) queryParams.append('vendor_id', params.vendor_id);

    const response = await fetch(`${API_URL}/transactions?${queryParams}`);
    if (!response.ok) throw new Error('Failed to fetch transactions');
    return response.json();
  },

  async getSummary(): Promise<Summary> {
    const response = await fetch(`${API_URL}/summary`);
    if (!response.ok) throw new Error('Failed to fetch summary');
    return response.json();
  },

  async getAlerts(): Promise<Alert[]> {
    const response = await fetch(`${API_URL}/alerts`);
    if (!response.ok) throw new Error('Failed to fetch alerts');
    return response.json();
  },

  async generateData(): Promise<{ message: string }> {
    const response = await fetch(`${API_URL}/generate`, {
      method: 'POST',
    });
    if (!response.ok) throw new Error('Failed to generate data');
    return response.json();
  },
};
