import React from 'react';
import { 
  Settings, 
  Terminal, 
  Users, 
  Book, 
  LayoutGrid, 
  MessageSquare,
  Zap,
  FileJson
} from 'lucide-react';
import { ViewType } from '../types';

interface SidebarLeftProps {
  activeView: ViewType;
  setView: (view: ViewType) => void;
  setExpandedModule: (module: string | null) => void;
}

export const SidebarLeft: React.FC<SidebarLeftProps> = ({ activeView, setView, setExpandedModule }) => {
  const menuItems = [
    { id: 'settings', label: '全局设置', icon: Settings },
    { id: 'console', label: '控制台', icon: Terminal },
    { id: 'characters', label: '角色卡列表', icon: Users },
    { id: 'worldbooks', label: '世界书列表', icon: Book },
    { id: 'presets', label: '预设与正则', icon: FileJson },
    { id: 'features', label: '其他功能', icon: LayoutGrid },
  ];

  const chatHistory = [
    { id: '1', title: '量子物理讨论' },
    { id: '2', title: '创意写作提示' },
    { id: '3', title: '代码重构帮助' },
  ];

  return (
    <aside className="w-64 border-r border-zinc-200 bg-zinc-50 flex flex-col h-full select-none">
      <nav className="flex-1 overflow-y-auto p-2 space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => {
              setView(item.id as ViewType);
              setExpandedModule(null);
            }}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeView === item.id 
                ? 'bg-zinc-900 text-white' 
                : 'text-zinc-600 hover:bg-zinc-200'
            }`}
          >
            <item.icon size={18} />
            {item.label}
          </button>
        ))}

        <div className="my-4 border-t border-zinc-200 pt-4 px-3">
          <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">聊天记录</span>
        </div>

        {chatHistory.map((chat) => (
          <button
            key={chat.id}
            onClick={() => {
              setView('chat');
              setExpandedModule(null);
            }}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
              activeView === 'chat' && chat.id === '1' // Mock active state
                ? 'bg-zinc-200 text-zinc-900' 
                : 'text-zinc-600 hover:bg-zinc-200'
            }`}
          >
            <MessageSquare size={16} className="text-zinc-400" />
            <span className="truncate">{chat.title}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
};
