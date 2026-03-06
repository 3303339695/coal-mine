import React from 'react';
import { ViewType } from '../types';
import { Sliders, UserPlus, BookOpen, Globe, Cpu, Key, ChevronLeft, ChevronRight, FileJson, Regex, BarChart3 } from 'lucide-react';
import { ApiConfigPanel } from './ApiConfigPanel';
import { AiParamsPanel } from './AiParamsPanel';
import { PresetsPanel } from './PresetsPanel';
import { RegexPanel } from './RegexPanel';
import { LogitPanel } from './LogitPanel';
import { motion, AnimatePresence } from 'motion/react';

interface SidebarRightProps {
  activeView: ViewType;
  expandedModule: string | null;
  setExpandedModule: (module: string | null) => void;
}

export const SidebarRight: React.FC<SidebarRightProps> = ({ 
  activeView, 
  expandedModule,
  setExpandedModule
}) => {

  const toggleModule = (moduleId: string) => {
    if (expandedModule === moduleId) {
      setExpandedModule(null);
    } else {
      setExpandedModule(moduleId);
    }
  };

  return (
    <div className="flex h-full relative">
      <aside className="w-72 border-l border-zinc-200 bg-zinc-50 flex flex-col h-full select-none relative z-20">
        <div className="p-4 border-b border-zinc-200 flex items-center gap-2">
          <Sliders size={18} className="text-zinc-500" />
          <span className="font-bold text-xs uppercase tracking-widest text-zinc-500">配置选项</span>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {activeView === 'chat' ? (
            <>
              <section>
                <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                  <UserPlus size={14} />
                  角色卡
                </h3>
                <div className="space-y-2">
                  <div className="p-3 bg-white border border-zinc-200 rounded-lg text-sm text-zinc-600 hover:border-zinc-400 cursor-pointer transition-all">
                    默认助手
                  </div>
                  <button className="w-full py-2 border border-dashed border-zinc-300 rounded-lg text-xs text-zinc-400 hover:border-zinc-400 hover:text-zinc-500 transition-all">
                    + 添加角色卡
                  </button>
                </div>
              </section>

              <section>
                <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                  <BookOpen size={14} />
                  世界书
                </h3>
                <div className="space-y-2">
                  <div className="p-3 bg-white border border-zinc-200 rounded-lg text-sm text-zinc-600 italic">
                    暂无启用的世界书
                  </div>
                </div>
              </section>
            </>
          ) : activeView === 'settings' ? (
            <>
              {/* API Config Module */}
              <section>
                <button 
                  onClick={() => toggleModule('api')}
                  className={`w-full text-left group transition-all ${expandedModule === 'api' ? 'scale-[1.02]' : ''}`}
                >
                  <h3 className={`text-xs font-bold uppercase tracking-wider mb-3 flex items-center justify-between p-2 rounded-lg transition-colors ${
                    expandedModule === 'api' ? 'bg-zinc-900 text-white' : 'text-zinc-400 hover:bg-zinc-200'
                  }`}>
                    <div className="flex items-center gap-2">
                      <Key size={14} />
                      API 配置
                    </div>
                    {expandedModule === 'api' ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
                  </h3>
                </button>
                <div className="px-2 space-y-1">
                  <p className="text-[10px] text-zinc-400 leading-relaxed">
                    配置自定义端点、API 密钥及模型名称。支持自动保存。
                  </p>
                </div>
              </section>

              {/* AI Params Module */}
              <section className="pt-4 border-t border-zinc-200">
                <button 
                  onClick={() => toggleModule('params')}
                  className={`w-full text-left group transition-all ${expandedModule === 'params' ? 'scale-[1.02]' : ''}`}
                >
                  <h3 className={`text-xs font-bold uppercase tracking-wider mb-3 flex items-center justify-between p-2 rounded-lg transition-colors ${
                    expandedModule === 'params' ? 'bg-zinc-900 text-white' : 'text-zinc-400 hover:bg-zinc-200'
                  }`}>
                    <div className="flex items-center gap-2">
                      <Cpu size={14} />
                      AI 参数
                    </div>
                    {expandedModule === 'params' ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
                  </h3>
                </button>
                <div className="px-2 space-y-1">
                  <p className="text-[10px] text-zinc-400 leading-relaxed">
                    调整生成参数、导入/导出预设文件。
                  </p>
                </div>
              </section>
            </>
          ) : activeView === 'presets' ? (
            <>
              {/* Presets Module */}
              <section>
                <button 
                  onClick={() => toggleModule('presets')}
                  className={`w-full text-left group transition-all ${expandedModule === 'presets' ? 'scale-[1.02]' : ''}`}
                >
                  <h3 className={`text-xs font-bold uppercase tracking-wider mb-3 flex items-center justify-between p-2 rounded-lg transition-colors ${
                    expandedModule === 'presets' ? 'bg-zinc-900 text-white' : 'text-zinc-400 hover:bg-zinc-200'
                  }`}>
                    <div className="flex items-center gap-2">
                      <FileJson size={14} />
                      预设 (Presets)
                    </div>
                    {expandedModule === 'presets' ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
                  </h3>
                </button>
                <div className="px-2 space-y-1">
                  <p className="text-[10px] text-zinc-400 leading-relaxed">
                    管理预设配置与提示词片段。
                  </p>
                </div>
              </section>

              {/* Regex Module */}
              <section className="pt-4 border-t border-zinc-200">
                <button 
                  onClick={() => toggleModule('regex')}
                  className={`w-full text-left group transition-all ${expandedModule === 'regex' ? 'scale-[1.02]' : ''}`}
                >
                  <h3 className={`text-xs font-bold uppercase tracking-wider mb-3 flex items-center justify-between p-2 rounded-lg transition-colors ${
                    expandedModule === 'regex' ? 'bg-zinc-900 text-white' : 'text-zinc-400 hover:bg-zinc-200'
                  }`}>
                    <div className="flex items-center gap-2">
                      <Regex size={14} />
                      正则 (Regex)
                    </div>
                    {expandedModule === 'regex' ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
                  </h3>
                </button>
                <div className="px-2 space-y-1">
                  <p className="text-[10px] text-zinc-400 leading-relaxed">
                    编写正则脚本以处理 AI 输出。
                  </p>
                </div>
              </section>

              {/* Logit Module */}
              <section className="pt-4 border-t border-zinc-200">
                <button 
                  onClick={() => toggleModule('logit')}
                  className={`w-full text-left group transition-all ${expandedModule === 'logit' ? 'scale-[1.02]' : ''}`}
                >
                  <h3 className={`text-xs font-bold uppercase tracking-wider mb-3 flex items-center justify-between p-2 rounded-lg transition-colors ${
                    expandedModule === 'logit' ? 'bg-zinc-900 text-white' : 'text-zinc-400 hover:bg-zinc-200'
                  }`}>
                    <div className="flex items-center gap-2">
                      <BarChart3 size={14} />
                      Logit 偏置
                    </div>
                    {expandedModule === 'logit' ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
                  </h3>
                </button>
                <div className="px-2 space-y-1">
                  <p className="text-[10px] text-zinc-400 leading-relaxed">
                    调整特定 Token 的生成概率。
                  </p>
                </div>
              </section>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-zinc-400 space-y-2 opacity-50">
              <Globe size={32} strokeWidth={1} />
              <span className="text-xs font-medium">相关设置</span>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};
