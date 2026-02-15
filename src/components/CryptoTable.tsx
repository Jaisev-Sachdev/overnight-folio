'use client';
import { CryptoAsset } from '@/lib/types';
import { Card, CardHeader, CardTitle } from './Card';
import { formatCurrency, formatPercent, formatNumber, getPnlColor } from '@/lib/utils';

const CRYPTO_ICONS: Record<string, string> = {
  BTC: '₿',
  ETH: 'Ξ',
  SOL: '◎',
};

interface Props {
  assets: CryptoAsset[];
}

export function CryptoTable({ assets }: Props) {
  const totalValue = assets.reduce((s, a) => s + a.value, 0);
  const totalCost = assets.reduce((s, a) => s + (a.costBasis ?? 0), 0);
  const totalPnl = totalValue - totalCost;

  return (
    <Card>
      <CardHeader>
        <CardTitle icon="🪙">Crypto Holdings</CardTitle>
        <span className={`text-sm font-medium ${getPnlColor(totalPnl)}`}>
          {formatCurrency(totalPnl)} total P&L
        </span>
      </CardHeader>

      <div className="space-y-3">
        {assets.map((asset) => {
          const pnl = asset.value - (asset.costBasis ?? 0);
          return (
            <div
              key={asset.symbol}
              className="flex items-center justify-between p-3 rounded-lg bg-[#12121a] border border-[#2a2a40] hover:border-[#3a3a55] transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#2a2a40] flex items-center justify-center text-lg font-bold">
                  {CRYPTO_ICONS[asset.symbol] ?? asset.symbol[0]}
                </div>
                <div>
                  <p className="font-semibold text-white">{asset.symbol}</p>
                  <p className="text-xs text-[#8888a0]">{asset.name} • {formatNumber(asset.holdings)} held</p>
                </div>
              </div>

              <div className="text-right">
                <p className="font-semibold text-white">{formatCurrency(asset.price)}</p>
                <div className="flex items-center gap-2 justify-end">
                  <span className={`text-xs font-medium ${getPnlColor(asset.changePercent24h)}`}>
                    {formatPercent(asset.changePercent24h)} 24h
                  </span>
                </div>
              </div>

              <div className="text-right min-w-[100px]">
                <p className="font-semibold text-white">{formatCurrency(asset.value)}</p>
                <p className={`text-xs font-medium ${getPnlColor(pnl)}`}>
                  {formatCurrency(pnl)} P&L
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
