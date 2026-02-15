'use client';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { Card, CardHeader, CardTitle } from './Card';
import { formatCurrency } from '@/lib/utils';

interface AllocationItem {
  name: string;
  value: number;
  color: string;
  percent: number;
}

interface Props {
  data: AllocationItem[];
  cryptoValue: number;
  equityValue: number;
  polymarketValue: number;
}

export function AllocationChart({ data, cryptoValue, equityValue, polymarketValue }: Props) {
  const total = cryptoValue + equityValue + polymarketValue;
  const assetClasses = [
    { name: 'Crypto', value: cryptoValue, color: '#00d4aa', percent: total > 0 ? (cryptoValue / total) * 100 : 0 },
    { name: 'Equities', value: equityValue, color: '#4d8eff', percent: total > 0 ? (equityValue / total) * 100 : 0 },
    { name: 'Polymarket', value: polymarketValue, color: '#a855f7', percent: total > 0 ? (polymarketValue / total) * 100 : 0 },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle icon="🎨">Allocation</CardTitle>
      </CardHeader>

      <div className="flex items-center gap-6">
        <div className="w-[160px] h-[160px] flex-shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={assetClasses}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={75}
                paddingAngle={3}
                dataKey="value"
                strokeWidth={0}
              >
                {assetClasses.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: '#1a1a2e',
                  border: '1px solid #2a2a40',
                  borderRadius: '8px',
                  fontSize: '12px',
                  color: '#e4e4ef',
                }}
                formatter={(value: number | undefined) => [formatCurrency(value ?? 0), 'Value']}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="flex-1 space-y-3">
          {assetClasses.map((item) => (
            <div key={item.name} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: item.color }} />
                <span className="text-sm text-white">{item.name}</span>
              </div>
              <div className="text-right">
                <span className="text-sm font-medium text-white">{item.percent.toFixed(1)}%</span>
                <span className="text-xs text-[#8888a0] ml-2">{formatCurrency(item.value, 0)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Equity breakdown */}
      <div className="mt-6 pt-4 border-t border-[#2a2a40]">
        <p className="text-xs text-[#8888a0] uppercase tracking-wider mb-3">Equity Breakdown</p>
        <div className="grid grid-cols-3 gap-2">
          {data.slice(0, 6).map((item) => (
            <div key={item.name} className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
              <span className="text-xs text-[#8888a0]">{item.name}</span>
              <span className="text-xs text-white ml-auto">{item.percent}%</span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
