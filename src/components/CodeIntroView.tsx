import React from 'react';
import { motion } from 'motion/react';
import { Code, Terminal, FileCode, Folder, Info, ShieldCheck } from 'lucide-react';

export const CodeIntroView: React.FC = () => {
  const codeStructure = [
    {
      name: 'src/App.tsx',
      description: '应用主入口，负责整体布局、视图切换（聊天/设置）及侧边栏状态管理。',
      icon: FileCode,
    },
    {
      name: 'src/components/',
      description: '包含所有 UI 组件，如 Header（顶部栏）、Sidebar（侧边栏）、ChatInterface（聊天界面）等。',
      icon: Folder,
    },
    {
      name: 'src/services/api/',
      description: '专门存放 API 通信逻辑的文件夹。所有与外部模型交互的代码都在这里，方便本地部署时查找和配置。',
      icon: Folder,
    },
    {
      name: 'src/types.ts',
      description: '定义全局 TypeScript 类型、接口和枚举，确保代码的强类型安全。',
      icon: FileCode,
    },
    {
      name: 'src/index.css',
      description: '全局样式文件，使用 Tailwind CSS 进行原子化样式管理，支持响应式和深色模式。',
      icon: FileCode,
    },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex-1 overflow-y-auto p-8 bg-zinc-50"
    >
      <div className="max-w-4xl mx-auto space-y-12 pb-20">
        {/* Header Section */}
        <header className="space-y-4">
          <div className="flex items-center gap-3 text-zinc-900">
            <Code size={32} strokeWidth={2.5} />
            <h1 className="text-4xl font-black tracking-tight uppercase">底层代码开源介绍</h1>
          </div>
          <p className="text-zinc-500 text-lg leading-relaxed">
            NEXUS AI 是一个基于 React + TypeScript 构建的高性能、模块化 AI 交互平台。
            本页面旨在向开发者展示应用的底层架构与代码逻辑，帮助您更好地理解、定制及本地部署。
          </p>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold uppercase tracking-wider">
            <ShieldCheck size={14} />
            非商业用途 (Non-commercial Use Only)
          </div>
        </header>

        {/* File Structure Section */}
        <section className="space-y-6">
          <h2 className="text-xl font-bold text-zinc-900 flex items-center gap-2">
            <Terminal size={20} />
            核心文件结构
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {codeStructure.map((item) => (
              <div key={item.name} className="p-5 bg-white border border-zinc-200 rounded-xl shadow-sm hover:shadow-md hover:border-zinc-300 transition-all group">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-zinc-100 rounded-lg group-hover:bg-zinc-900 group-hover:text-white transition-colors">
                    <item.icon size={18} />
                  </div>
                  <span className="font-mono text-sm font-bold text-zinc-800">{item.name}</span>
                </div>
                <p className="text-sm text-zinc-500 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* API Focus Section */}
        <section className="p-6 bg-zinc-900 text-white rounded-2xl space-y-4">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Info size={20} className="text-zinc-400" />
            API 模块化说明
          </h2>
          <p className="text-zinc-400 text-sm leading-relaxed">
            为了方便用户在本地部署时能够快速找到并修改 API 相关的配置，我们特意将所有 API 逻辑封装在 
            <code className="mx-1 px-1.5 py-0.5 bg-zinc-800 rounded font-mono text-white">src/services/api/</code> 
            目录下。
          </p>
          <div className="p-4 bg-zinc-800 rounded-xl font-mono text-xs text-zinc-300 overflow-x-auto">
            <pre>{`// 核心 API 配置文件：src/services/api/client.ts
export interface ApiConfig {
  type: 'chat' | 'text' | 'horde';
  source: string;
  endpoint: string;
  apiKey: string;
  model: string;
}

// 所有的 API 调用、连接测试及消息发送逻辑均在此处实现。`}</pre>
          </div>
        </section>

        {/* Footer Note */}
        <footer className="pt-8 border-t border-zinc-200 text-center">
          <p className="text-xs text-zinc-400 italic">
            &copy; 2024 NEXUS AI Project. 遵循开源精神，仅供学习与研究使用。
          </p>
        </footer>
      </div>
    </motion.div>
  );
};
