'use client';
import { cn } from '@/lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className, hover = false }: CardProps) {
  return (
    <div className={cn(
      'rounded-xl border border-[#2a2a40] bg-[#1a1a2e] p-5',
      hover && 'transition-all duration-200 hover:border-[#3a3a55] hover:bg-[#22223a]',
      'animate-fade-in',
      className
    )}>
      {children}
    </div>
  );
}

export function CardHeader({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn('flex items-center justify-between mb-4', className)}>
      {children}
    </div>
  );
}

export function CardTitle({ children, icon }: { children: React.ReactNode; icon?: string }) {
  return (
    <h3 className="text-sm font-medium text-[#8888a0] uppercase tracking-wider flex items-center gap-2">
      {icon && <span>{icon}</span>}
      {children}
    </h3>
  );
}

export function Shimmer({ className }: { className?: string }) {
  return <div className={cn('shimmer rounded-lg', className)} />;
}
