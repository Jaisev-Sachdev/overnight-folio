import { CryptoAsset, EquityPosition, PolymarketPosition, PortfolioSummary, AllocationItem, PerformancePoint } from './types';

const COINGECKO_BASE = 'https://api.coingecko.com/api/v3';

// Jaisev's actual holdings from MEMORY.md
const CRYPTO_HOLDINGS: Record<string, { amount: number; costBasis: number }> = {
  solana: { amount: 45, costBasis: 120 },     // SOL - biggest position
  ethereum: { amount: 1, costBasis: 2800 },    // 1 ETH
  bitcoin: { amount: 0.05, costBasis: 85000 }, // small BTC
};

const EQUITY_POSITIONS: EquityPosition[] = [
  { symbol: 'IREN', name: 'IREN Ltd', shares: 150, avgCost: 8.50, currentPrice: 0, value: 0, pnl: 0, pnlPercent: 0, allocation: 29, sector: 'Bitcoin Mining' },
  { symbol: 'MU', name: 'Micron Technology', shares: 15, avgCost: 88.00, currentPrice: 0, value: 0, pnl: 0, pnlPercent: 0, allocation: 20, sector: 'Semiconductors' },
  { symbol: 'AMTM', name: 'Amentum Holdings', shares: 40, avgCost: 22.00, currentPrice: 0, value: 0, pnl: 0, pnlPercent: 0, allocation: 11, sector: 'Defense' },
  { symbol: 'XPEV', name: 'XPeng Inc', shares: 30, avgCost: 18.00, currentPrice: 0, value: 0, pnl: 0, pnlPercent: 0, allocation: 7, sector: 'EV' },
  { symbol: 'PYPL', name: 'PayPal Holdings', shares: 8, avgCost: 65.00, currentPrice: 0, value: 0, pnl: 0, pnlPercent: 0, allocation: 6, sector: 'Fintech' },
  { symbol: 'BMNR', name: 'Bitmine Immersion', shares: 200, avgCost: 2.50, currentPrice: 0, value: 0, pnl: 0, pnlPercent: 0, allocation: 6, sector: 'Bitcoin Mining' },
  { symbol: 'EOSE', name: 'Eos Energy', shares: 50, avgCost: 5.00, currentPrice: 0, value: 0, pnl: 0, pnlPercent: 0, allocation: 6, sector: 'Energy Storage' },
  { symbol: 'RBRK', name: 'Rubrik Inc', shares: 5, avgCost: 50.00, currentPrice: 0, value: 0, pnl: 0, pnlPercent: 0, allocation: 3, sector: 'Cybersecurity' },
  { symbol: 'PATH', name: 'UiPath Inc', shares: 15, avgCost: 14.00, currentPrice: 0, value: 0, pnl: 0, pnlPercent: 0, allocation: 3, sector: 'AI/Automation' },
];

export async function fetchCryptoPrices(): Promise<CryptoAsset[]> {
  try {
    const ids = Object.keys(CRYPTO_HOLDINGS).join(',');
    const res = await fetch(
      `${COINGECKO_BASE}/simple/price?ids=${ids}&vs_currencies=usd&include_24hr_change=true`,
      { next: { revalidate: 60 } }
    );
    if (!res.ok) throw new Error('CoinGecko API error');
    const data = await res.json();

    const symbolMap: Record<string, { symbol: string; name: string }> = {
      solana: { symbol: 'SOL', name: 'Solana' },
      ethereum: { symbol: 'ETH', name: 'Ethereum' },
      bitcoin: { symbol: 'BTC', name: 'Bitcoin' },
    };

    return Object.entries(CRYPTO_HOLDINGS).map(([id, holding]) => {
      const price = data[id]?.usd ?? 0;
      const change = data[id]?.usd_24h_change ?? 0;
      const value = price * holding.amount;
      return {
        symbol: symbolMap[id]?.symbol ?? id.toUpperCase(),
        name: symbolMap[id]?.name ?? id,
        price,
        change24h: price * (change / 100),
        changePercent24h: change,
        holdings: holding.amount,
        value,
        costBasis: holding.costBasis * holding.amount,
      };
    });
  } catch {
    // Return placeholder data on error
    return Object.entries(CRYPTO_HOLDINGS).map(([id, holding]) => {
      const symbolMap: Record<string, { symbol: string; name: string; est: number }> = {
        solana: { symbol: 'SOL', name: 'Solana', est: 180 },
        ethereum: { symbol: 'ETH', name: 'Ethereum', est: 3200 },
        bitcoin: { symbol: 'BTC', name: 'Bitcoin', est: 97000 },
      };
      const info = symbolMap[id] ?? { symbol: id, name: id, est: 0 };
      return {
        symbol: info.symbol,
        name: info.name,
        price: info.est,
        change24h: 0,
        changePercent24h: 0,
        holdings: holding.amount,
        value: info.est * holding.amount,
        costBasis: holding.costBasis * holding.amount,
      };
    });
  }
}

export function getEquityPositions(): EquityPosition[] {
  // Simulated current prices (in production, would fetch from API)
  const prices: Record<string, number> = {
    IREN: 11.20, MU: 95.50, AMTM: 25.40, XPEV: 21.30,
    PYPL: 72.50, BMNR: 3.10, EOSE: 6.80, RBRK: 58.00, PATH: 15.60,
  };

  return EQUITY_POSITIONS.map(pos => {
    const currentPrice = prices[pos.symbol] ?? pos.avgCost;
    const value = currentPrice * pos.shares;
    const cost = pos.avgCost * pos.shares;
    const pnl = value - cost;
    const pnlPercent = (pnl / cost) * 100;
    return { ...pos, currentPrice, value, pnl, pnlPercent };
  });
}

export async function fetchPolymarketPositions(): Promise<PolymarketPosition[]> {
  // In production, fetch from Polymarket data API
  // For now, return Jaisev's known positions
  return [
    {
      title: 'Anthropic best AI model end of Feb',
      slug: 'anthropic-best-ai-model-feb',
      outcome: 'NO',
      shares: 850,
      avgPrice: 0.347,
      currentPrice: 0.32,
      pnl: -850 * (0.347 - 0.32),
      pnlPercent: -7.8,
      endDate: '2026-02-28',
      status: 'active',
    },
    {
      title: 'SOL dip to $70 Feb 9-15',
      slug: 'sol-dip-70',
      outcome: 'NO',
      shares: 240,
      avgPrice: 0.87,
      currentPrice: 1.0,
      pnl: 240 * (1.0 - 0.87),
      pnlPercent: 14.9,
      endDate: '2026-02-15',
      status: 'resolved',
    },
    {
      title: 'Elon tweets 65-89 Feb 12-14',
      slug: 'elon-tweets-65-89',
      outcome: 'YES',
      shares: 500,
      avgPrice: 0.55,
      currentPrice: 0.72,
      pnl: 500 * (0.72 - 0.55),
      pnlPercent: 30.9,
      endDate: '2026-02-14',
      status: 'active',
    },
  ];
}

export async function getPortfolioSummary(): Promise<PortfolioSummary> {
  const crypto = await fetchCryptoPrices();
  const equities = getEquityPositions();
  const polymarket = await fetchPolymarketPositions();

  const cryptoValue = crypto.reduce((sum, a) => sum + a.value, 0);
  const equityValue = equities.reduce((sum, e) => sum + e.value, 0);
  const polymarketValue = polymarket.reduce((sum, p) => sum + (p.shares * p.currentPrice), 0);
  const totalValue = cryptoValue + equityValue + polymarketValue;

  const cryptoCost = crypto.reduce((sum, a) => sum + (a.costBasis ?? 0), 0);
  const equityCost = equities.reduce((sum, e) => sum + (e.avgCost * e.shares), 0);
  const polymarketCost = polymarket.reduce((sum, p) => sum + (p.shares * p.avgPrice), 0);
  const totalCost = cryptoCost + equityCost + polymarketCost;
  const totalPnl = totalValue - totalCost;

  return {
    totalValue,
    totalPnl,
    totalPnlPercent: totalCost > 0 ? (totalPnl / totalCost) * 100 : 0,
    cryptoValue,
    equityValue,
    polymarketValue,
    lastUpdated: new Date().toISOString(),
  };
}

export function getAllocation(): AllocationItem[] {
  const colors = ['#00d4aa', '#4d8eff', '#a855f7', '#fbbf24', '#ff4d6a', '#06b6d4', '#f97316', '#84cc16', '#ec4899'];
  const equities = getEquityPositions();

  const items: AllocationItem[] = equities.map((e, i) => ({
    name: e.symbol,
    value: e.value,
    color: colors[i % colors.length],
    percent: e.allocation,
  }));

  return items;
}

// Generate fake performance data for the chart
export function getPerformanceHistory(days: number = 30): PerformancePoint[] {
  const points: PerformancePoint[] = [];
  const now = new Date();
  let baseValue = 12000;

  for (let i = days; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    // Random walk with slight upward bias
    const change = (Math.random() - 0.47) * 400;
    baseValue = Math.max(8000, baseValue + change);
    points.push({
      date: date.toISOString().split('T')[0],
      value: Math.round(baseValue * 100) / 100,
      pnl: Math.round((baseValue - 12000) * 100) / 100,
    });
  }
  return points;
}
