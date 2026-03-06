import React from 'react';
import { Activity, Database, Cpu, Globe } from 'lucide-react';

export const DataBar: React.FC = () => {
  const stats = [
    { label: '延迟', value: '42ms', icon: Activity, color: 'text-emerald-500' },
    { label: 'Tokens', value: '1.2k', icon: Database, color: 'text-blue-500' },
    { label: '模型', value: 'Gemini 3.1', icon: Cpu, color: 'text-purple-500' },
    { label: '地区', value: 'US-East', icon: Globe, color: 'text-zinc-500' },
  ];

  return (
    <div className="h-10 border-b border-zinc-100 bg-zinc-50/50 flex items-center px-4 gap-6 overflow-x-auto no-scrollbar">
      {stats.map((stat, i) => (
        <div key={i} className="flex items-center gap-2 whitespace-nowrap">
          <stat.icon size={14} className={stat.color} />
          <span className="text-[11px] font-medium uppercase tracking-wider text-zinc-400">{stat.label}:</span>
          <span className="text-[11px] font-mono font-semibold text-zinc-600">{stat.value}</span>
        </div>
      ))}
    </div>
  );
};
