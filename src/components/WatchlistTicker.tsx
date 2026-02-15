'use client';
import { CryptoAsset } from '@/lib/types';
import { formatCurrency, formatPercent, getPnlColor } from '@/lib/utils';

interface Props {
  assets: CryptoAsset[];
}

export function WatchlistTicker({ assets }: Props) {
  return (
    <div className="flex items-center gap-6 px-6 py-2 bg-[#12121a] border-b border-[#2a2a40] overflow-x-auto">
      {assets.map((asset) => (
        <div key={asset.symbol} className="flex items-center gap-2 shrink-0">
          <span className="text-sm font-medium text-white">{asset.symbol}</span>
          <span className="text-sm text-[#8888a0]">{formatCurrency(asset.price)}</span>
          <span className={`text-xs font-medium ${getPnlColor(asset.changePercent24h)}`}>
            {formatPercent(asset.changePercent24h, 1)}
          </span>
        </div>
      ))}
    </div>
  );
}
