'use client';
import { useState, useEffect } from 'react';
import { Navbar } from '@/components/Navbar';
import { WatchlistTicker } from '@/components/WatchlistTicker';
import { PortfolioHeader } from '@/components/PortfolioHeader';
import { CryptoTable } from '@/components/CryptoTable';
import { EquityTable } from '@/components/EquityTable';
import { PolymarketCard } from '@/components/PolymarketCard';
import { PerformanceChart } from '@/components/PerformanceChart';
import { AllocationChart } from '@/components/AllocationChart';
import { CryptoAsset, EquityPosition, PolymarketPosition, PortfolioSummary, AllocationItem, PerformancePoint } from '@/lib/types';
import { fetchCryptoPrices, getEquityPositions, fetchPolymarketPositions, getPortfolioSummary, getAllocation, getPerformanceHistory } from '@/lib/api';

export default function Home() {
  const [activeTab, setActiveTab] = useState('overview');
  const [crypto, setCrypto] = useState<CryptoAsset[]>([]);
  const [equities, setEquities] = useState<EquityPosition[]>([]);
  const [polymarket, setPolymarket] = useState<PolymarketPosition[]>([]);
  const [summary, setSummary] = useState<PortfolioSummary | null>(null);
  const [allocation, setAllocation] = useState<AllocationItem[]>([]);
  const [performance, setPerformance] = useState<PerformancePoint[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const [c, e, p, s, a, perf] = await Promise.all([
          fetchCryptoPrices(),
          Promise.resolve(getEquityPositions()),
          fetchPolymarketPositions(),
          getPortfolioSummary(),
          Promise.resolve(getAllocation()),
          Promise.resolve(getPerformanceHistory(90)),
        ]);
        setCrypto(c);
        setEquities(e);
        setPolymarket(p);
        setSummary(s);
        setAllocation(a);
        setPerformance(perf);
      } catch (err) {
        console.error('Failed to load data:', err);
      } finally {
        setLoading(false);
      }
    }

    loadData();
    const interval = setInterval(loadData, 60000); // refresh every 60s
    return () => clearInterval(interval);
  }, []);

  if (loading || !summary) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#4d8eff] to-[#a855f7] flex items-center justify-center text-xl font-bold mx-auto mb-4 animate-pulse">
            P
          </div>
          <p className="text-[#8888a0] text-sm">Loading portfolio...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar activeTab={activeTab} onTabChange={setActiveTab} />
      <WatchlistTicker assets={crypto} />

      <main className="max-w-7xl mx-auto px-6 py-8">
        {activeTab === 'overview' && (
          <>
            <PortfolioHeader summary={summary} />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
              <div className="lg:col-span-2">
                <PerformanceChart data={performance} />
              </div>
              <AllocationChart
                data={allocation}
                cryptoValue={summary.cryptoValue}
                equityValue={summary.equityValue}
                polymarketValue={summary.polymarketValue}
              />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <CryptoTable assets={crypto} />
              <PolymarketCard positions={polymarket} />
            </div>
            <div className="mt-6">
              <EquityTable positions={equities} />
            </div>
          </>
        )}

        {activeTab === 'crypto' && (
          <>
            <PortfolioHeader summary={{ ...summary, totalValue: summary.cryptoValue, totalPnl: crypto.reduce((s, a) => s + a.value - (a.costBasis ?? 0), 0), totalPnlPercent: 0, equityValue: 0, polymarketValue: 0 }} />
            <CryptoTable assets={crypto} />
          </>
        )}

        {activeTab === 'equities' && (
          <>
            <PortfolioHeader summary={{ ...summary, totalValue: summary.equityValue, totalPnl: equities.reduce((s, e) => s + e.pnl, 0), totalPnlPercent: 0, cryptoValue: 0, polymarketValue: 0 }} />
            <EquityTable positions={equities} />
          </>
        )}

        {activeTab === 'polymarket' && (
          <>
            <PortfolioHeader summary={{ ...summary, totalValue: summary.polymarketValue, totalPnl: polymarket.reduce((s, p) => s + p.pnl, 0), totalPnlPercent: 0, cryptoValue: 0, equityValue: 0 }} />
            <PolymarketCard positions={polymarket} />
          </>
        )}
      </main>

      <footer className="text-center py-6 text-xs text-[#8888a0] border-t border-[#2a2a40]">
        Folio • Built with ⚡ by Jarvis • Data refreshes every 60s
      </footer>
    </div>
  );
}
