import React from 'react';
import { 
  PanelLeft, 
  PanelRight, 
  RefreshCw, 
  Download, 
  Upload, 
  Plus,
  Zap,
  CheckCircle2,
  AlertCircle,
  Loader2
} from 'lucide-react';
import { ViewType } from '../types';
import { useApi } from '../contexts/ApiContext';

interface HeaderProps {
  leftOpen: boolean;
  setLeftOpen: (open: boolean) => void;
  rightOpen: boolean;
  setRightOpen: (open: boolean) => void;
  onNewChat: () => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  leftOpen, setLeftOpen, 
  rightOpen, setRightOpen,
  onNewChat 
}) => {
  const { status, config } = useApi();

  return (
    <header className="h-12 border-b border-zinc-200 bg-white flex items-center justify-between px-3 sticky top-0 z-50 select-none">
      <div className="flex items-center gap-3">
        <button 
          onClick={() => setLeftOpen(!leftOpen)}
          className={`p-1.5 rounded-md transition-colors ${leftOpen ? 'bg-zinc-100 text-zinc-900' : 'text-zinc-500 hover:bg-zinc-100'}`}
          title="切换左侧边栏"
        >
          <PanelLeft size={18} />
        </button>
        
        <div className="flex items-center gap-2 ml-1">
          <Zap size={16} className="text-zinc-900" fill="currentColor" />
          <span className="font-bold text-sm tracking-tight text-zinc-900">NEXUS AI</span>
        </div>

        {/* API Status Indicator */}
        <div className="hidden sm:flex items-center gap-2 ml-4 px-2.5 py-1 bg-zinc-50 rounded-full border border-zinc-100">
          <div className={`w-1.5 h-1.5 rounded-full ${
            status === 'connected' ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]' : 
            status === 'error' ? 'bg-rose-500' : 
            status === 'connecting' ? 'bg-amber-500 animate-pulse' : 
            'bg-zinc-300'
          }`} />
          <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest truncate max-w-[120px]">
            {status === 'connected' ? (config.model || '已连接') : 
             status === 'error' ? '连接失败' : 
             status === 'connecting' ? '正在连接' : 
             '未连接'}
          </span>
        </div>
      </div>
      
      <div className="flex items-center gap-1">
        <button className="p-1.5 text-zinc-500 hover:bg-zinc-100 rounded-md transition-colors" title="格式化 (恢复默认)">
          <RefreshCw size={18} />
        </button>
        <button className="p-1.5 text-zinc-500 hover:bg-zinc-100 rounded-md transition-colors" title="导出全部数据">
          <Download size={18} />
        </button>
        <button className="p-1.5 text-zinc-500 hover:bg-zinc-100 rounded-md transition-colors" title="导入数据">
          <Upload size={18} />
        </button>
        <div className="w-px h-4 bg-zinc-200 mx-1" />
        <button 
          onClick={onNewChat}
          className="p-1.5 text-zinc-500 hover:bg-zinc-100 rounded-md transition-colors" 
          title="新建聊天"
        >
          <Plus size={18} />
        </button>
        <button 
          onClick={() => setRightOpen(!rightOpen)}
          className={`p-1.5 rounded-md transition-colors ${rightOpen ? 'bg-zinc-100 text-zinc-900' : 'text-zinc-500 hover:bg-zinc-100'}`}
          title="切换右侧边栏"
        >
          <PanelRight size={18} />
        </button>
      </div>
    </header>
  );
};
