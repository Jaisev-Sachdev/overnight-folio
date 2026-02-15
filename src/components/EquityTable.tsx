'use client';
import { EquityPosition } from '@/lib/types';
import { Card, CardHeader, CardTitle } from './Card';
import { formatCurrency, formatPercent, getPnlColor } from '@/lib/utils';

const SECTOR_COLORS: Record<string, string> = {
  'Bitcoin Mining': '#f97316',
  'Semiconductors': '#4d8eff',
  'Defense': '#6366f1',
  'EV': '#06b6d4',
  'Fintech': '#fbbf24',
  'Energy Storage': '#84cc16',
  'Cybersecurity': '#ec4899',
  'AI/Automation': '#a855f7',
};

interface Props {
  positions: EquityPosition[];
}

export function EquityTable({ positions }: Props) {
  const sorted = [...positions].sort((a, b) => b.value - a.value);

  return (
    <Card>
      <CardHeader>
        <CardTitle icon="📈">Equity Positions</CardTitle>
        <span className="text-xs text-[#8888a0]">{positions.length} positions</span>
      </CardHeader>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-[#8888a0] text-xs uppercase tracking-wider border-b border-[#2a2a40]">
              <th className="text-left pb-3 font-medium">Asset</th>
              <th className="text-right pb-3 font-medium">Price</th>
              <th className="text-right pb-3 font-medium">Value</th>
              <th className="text-right pb-3 font-medium">P&L</th>
              <th className="text-right pb-3 font-medium">Alloc</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#2a2a40]/50">
            {sorted.map((pos) => (
              <tr key={pos.symbol} className="hover:bg-[#22223a]/30 transition-colors">
                <td className="py-3">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: SECTOR_COLORS[pos.sector] ?? '#8888a0' }}
                    />
                    <div>
                      <span className="font-semibold text-white">{pos.symbol}</span>
                      <span className="text-[#8888a0] ml-2 text-xs">{pos.shares} shares</span>
                    </div>
                  </div>
                </td>
                <td className="text-right py-3 text-white">{formatCurrency(pos.currentPrice)}</td>
                <td className="text-right py-3 font-medium text-white">{formatCurrency(pos.value)}</td>
                <td className={`text-right py-3 font-medium ${getPnlColor(pos.pnl)}`}>
                  <div>{formatCurrency(pos.pnl)}</div>
                  <div className="text-xs">{formatPercent(pos.pnlPercent)}</div>
                </td>
                <td className="text-right py-3">
                  <div className="flex items-center justify-end gap-2">
                    <div className="w-16 h-1.5 bg-[#2a2a40] rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${pos.allocation}%`,
                          backgroundColor: SECTOR_COLORS[pos.sector] ?? '#8888a0',
                        }}
                      />
                    </div>
                    <span className="text-xs text-[#8888a0] w-8 text-right">{pos.allocation}%</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
