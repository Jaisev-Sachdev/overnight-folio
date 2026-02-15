'use client';
import { cn } from '@/lib/utils';

interface Props {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const TABS = [
  { id: 'overview', label: 'Overview', icon: '📊' },
  { id: 'crypto', label: 'Crypto', icon: '🪙' },
  { id: 'equities', label: 'Equities', icon: '📈' },
  { id: 'polymarket', label: 'Polymarket', icon: '🎯' },
];

export function Navbar({ activeTab, onTabChange }: Props) {
  return (
    <nav className="flex items-center justify-between border-b border-[#2a2a40] px-6 py-3 bg-[#12121a]/80 backdrop-blur-md sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#4d8eff] to-[#a855f7] flex items-center justify-center text-sm font-bold">
          P
        </div>
        <span className="font-semibold text-white text-lg">Folio</span>
      </div>

      <div className="flex items-center gap-1 bg-[#0a0a0f] rounded-lg p-1">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={cn(
              'px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 flex items-center gap-1.5',
              activeTab === tab.id
                ? 'bg-[#1a1a2e] text-white shadow-sm'
                : 'text-[#8888a0] hover:text-white'
            )}
          >
            <span className="text-xs">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#00d4aa]/10 text-[#00d4aa] text-xs font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00d4aa] animate-pulse-subtle" />
          Live
        </div>
      </div>
    </nav>
  );
}
