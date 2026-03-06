import React from 'react';
import { useApi } from '../contexts/ApiContext';
import { Plus, Trash2, Edit2, AlertCircle } from 'lucide-react';

export const RegexPanel: React.FC = () => {
  return (
    <div className="w-full h-full bg-white flex flex-col overflow-hidden">
      <div className="p-6 border-b border-zinc-100 bg-white flex items-center justify-between">
        <h2 className="text-xl font-bold text-zinc-900 tracking-tight">正则脚本</h2>
        <div className="flex items-center gap-2">
          <button 
            className="p-2 text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 rounded-lg transition-all" 
            title="添加正则脚本"
          >
            <Plus size={20} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-8 max-w-3xl mx-auto w-full space-y-8">
        <div className="bg-zinc-50 border border-zinc-100 rounded-xl p-4 flex items-start gap-3">
          <AlertCircle size={18} className="text-zinc-400 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-zinc-500 leading-relaxed">
            正则脚本允许您对 AI 的输出进行后处理。支持 JavaScript 风格的正则表达式。
            您可以编写复杂的替换逻辑，甚至通过脚本实现动态的文本处理。
          </p>
        </div>

        <div className="space-y-4">
          <div className="p-12 text-center border-2 border-dashed border-zinc-100 rounded-2xl">
            <p className="text-sm text-zinc-400">暂无正则脚本</p>
            <button 
              className="mt-4 px-4 py-2 bg-zinc-900 text-white text-xs font-bold rounded-lg hover:bg-zinc-800 transition-colors"
            >
              添加脚本
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
