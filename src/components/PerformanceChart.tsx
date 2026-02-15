'use client';
import { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { PerformancePoint } from '@/lib/types';
import { Card, CardHeader, CardTitle } from './Card';
import { formatCurrency, cn } from '@/lib/utils';

interface Props {
  data: PerformancePoint[];
}

const PERIODS = [
  { label: '7D', days: 7 },
  { label: '30D', days: 30 },
  { label: '90D', days: 90 },
];

export function PerformanceChart({ data }: Props) {
  const [period, setPeriod] = useState(30);
  const filtered = data.slice(-period);
  const startVal = filtered[0]?.value ?? 0;
  const endVal = filtered[filtered.length - 1]?.value ?? 0;
  const isPositive = endVal >= startVal;
  const color = isPositive ? '#00d4aa' : '#ff4d6a';

  return (
    <Card>
      <CardHeader>
        <CardTitle icon="📊">Performance</CardTitle>
        <div className="flex gap-1">
          {PERIODS.map((p) => (
            <button
              key={p.label}
              onClick={() => setPeriod(p.days)}
              className={cn(
                'px-3 py-1 rounded-md text-xs font-medium transition-colors',
                period === p.days
                  ? 'bg-[#4d8eff]/20 text-[#4d8eff]'
                  : 'text-[#8888a0] hover:text-white hover:bg-[#2a2a40]'
              )}
            >
              {p.label}
            </button>
          ))}
        </div>
      </CardHeader>

      <div className="h-[280px] -mx-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={filtered} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
            <defs>
              <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={color} stopOpacity={0.3} />
                <stop offset="100%" stopColor={color} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#2a2a40" vertical={false} />
            <XAxis
              dataKey="date"
              tick={{ fill: '#8888a0', fontSize: 11 }}
              tickFormatter={(v) => {
                const d = new Date(v);
                return `${d.getDate()}/${d.getMonth() + 1}`;
              }}
              axisLine={{ stroke: '#2a2a40' }}
              tickLine={false}
              interval="preserveStartEnd"
            />
            <YAxis
              tick={{ fill: '#8888a0', fontSize: 11 }}
              tickFormatter={(v) => `$${(v / 1000).toFixed(1)}k`}
              axisLine={false}
              tickLine={false}
              width={55}
            />
            <Tooltip
              contentStyle={{
                background: '#1a1a2e',
                border: '1px solid #2a2a40',
                borderRadius: '8px',
                fontSize: '12px',
                color: '#e4e4ef',
              }}
              formatter={(value: number | undefined) => [formatCurrency(value ?? 0), 'Value']}
              labelFormatter={(label) => new Date(String(label)).toLocaleDateString('en-SG', { month: 'short', day: 'numeric', year: 'numeric' })}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke={color}
              strokeWidth={2}
              fill="url(#gradient)"
              dot={false}
              activeDot={{ r: 4, fill: color, stroke: '#1a1a2e', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
