'use client';
import { PolymarketPosition } from '@/lib/types';
import { Card, CardHeader, CardTitle } from './Card';
import { formatCurrency, formatPercent, getPnlColor, cn } from '@/lib/utils';

interface Props {
  positions: PolymarketPosition[];
}

const STATUS_STYLES: Record<string, { bg: string; text: string; label: string }> = {
  active: { bg: 'bg-[#4d8eff]/15', text: 'text-[#4d8eff]', label: 'Active' },
  resolved: { bg: 'bg-[#00d4aa]/15', text: 'text-[#00d4aa]', label: 'Resolved' },
  expired: { bg: 'bg-[#8888a0]/15', text: 'text-[#8888a0]', label: 'Expired' },
};

export function PolymarketCard({ positions }: Props) {
  const totalPnl = positions.reduce((s, p) => s + p.pnl, 0);
  const activeCount = positions.filter(p => p.status === 'active').length;

  return (
    <Card>
      <CardHeader>
        <CardTitle icon="🎯">Polymarket Positions</CardTitle>
        <div className="flex items-center gap-3">
          <span className="text-xs text-[#8888a0]">{activeCount} active</span>
          <span className={`text-sm font-medium ${getPnlColor(totalPnl)}`}>
            {formatCurrency(totalPnl)} P&L
          </span>
        </div>
      </CardHeader>

      <div className="space-y-3">
        {positions.map((pos, i) => {
          const style = STATUS_STYLES[pos.status] ?? STATUS_STYLES.active;
          return (
            <div
              key={i}
              className="p-4 rounded-lg bg-[#12121a] border border-[#2a2a40] hover:border-[#3a3a55] transition-colors"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1 mr-3">
                  <p className="font-medium text-white text-sm leading-tight">{pos.title}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={cn('text-xs px-2 py-0.5 rounded-full font-medium', style.bg, style.text)}>
                      {style.label}
                    </span>
                    <span className="text-xs text-[#8888a0]">
                      {pos.outcome} • {pos.shares} shares
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-semibold ${getPnlColor(pos.pnl)}`}>
                    {formatCurrency(pos.pnl)}
                  </p>
                  <p className={`text-xs ${getPnlColor(pos.pnlPercent)}`}>
                    {formatPercent(pos.pnlPercent)}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-[#8888a0]">
                <span>Entry: {formatCurrency(pos.avgPrice, 3)} → Current: {formatCurrency(pos.currentPrice, 3)}</span>
                {pos.endDate && (
                  <span>Ends {new Date(pos.endDate).toLocaleDateString('en-SG', { month: 'short', day: 'numeric' })}</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
