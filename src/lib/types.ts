export interface CryptoAsset {
  symbol: string;
  name: string;
  price: number;
  change24h: number;
  changePercent24h: number;
  holdings: number;
  value: number;
  costBasis?: number;
  icon?: string;
}

export interface EquityPosition {
  symbol: string;
  name: string;
  shares: number;
  avgCost: number;
  currentPrice: number;
  value: number;
  pnl: number;
  pnlPercent: number;
  allocation: number;
  sector: string;
}

export interface PolymarketPosition {
  title: string;
  slug: string;
  outcome: string;
  shares: number;
  avgPrice: number;
  currentPrice: number;
  pnl: number;
  pnlPercent: number;
  endDate?: string;
  status: 'active' | 'resolved' | 'expired';
}

export interface PortfolioSummary {
  totalValue: number;
  totalPnl: number;
  totalPnlPercent: number;
  cryptoValue: number;
  equityValue: number;
  polymarketValue: number;
  lastUpdated: string;
}

export interface PriceHistory {
  timestamp: number;
  price: number;
}

export interface AllocationItem {
  name: string;
  value: number;
  color: string;
  percent: number;
}

export interface PerformancePoint {
  date: string;
  value: number;
  pnl: number;
}
