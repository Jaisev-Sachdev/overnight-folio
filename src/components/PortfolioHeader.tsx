'use client';
import { PortfolioSummary } from '@/lib/types';
import { formatCurrency, formatPercent, getPnlColor } from '@/lib/utils';

interface Props {
  summary: PortfolioSummary;
}

export function PortfolioHeader({ summary }: Props) {
  const pnlColor = getPnlColor(summary.totalPnl);

  return (
    <div className="mb-8 animate-fade-in">
      <div className="flex items-baseline gap-3 mb-1">
        <h1 className="text-4xl font-bold tracking-tight text-white">
          {formatCurrency(summary.totalValue, 0)}
        </h1>
        <span className={`text-lg font-semibold ${pnlColor}`}>
          {formatCurrency(summary.totalPnl, 0)} ({formatPercent(summary.totalPnlPercent)})
        </span>
      </div>
      <p className="text-[#8888a0] text-sm">
        Total Portfolio Value • Last updated {new Date(summary.lastUpdated).toLocaleTimeString('en-SG', { timeZone: 'Asia/Singapore' })} SGT
      </p>

      <div className="grid grid-cols-3 gap-4 mt-6">
        <MiniStat label="Crypto" value={summary.cryptoValue} />
        <MiniStat label="Equities" value={summary.equityValue} />
        <MiniStat label="Polymarket" value={summary.polymarketValue} />
      </div>
    </div>
  );
}

function MiniStat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg bg-[#12121a] border border-[#2a2a40] px-4 py-3">
      <p className="text-xs text-[#8888a0] uppercase tracking-wider mb-1">{label}</p>
      <p className="text-xl font-semibold text-white">{formatCurrency(value, 0)}</p>
    </div>
  );
}
